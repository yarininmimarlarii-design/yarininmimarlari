/**
 * Ses motoru — MP3 Oynatıcı + Web Audio Tonları + Web Speech API (TTS) Yedek Sentezleyici.
 *
 * Sorumlulukları:
 *  - MP3'leri sırayla, kesilebilir biçimde çalmak
 *  - MP3 bulunamadığında veya henüz kaydedilmediğinde metni tarayıcının Türkçe
 *    sesiyle (Web Speech API) otomatik seslendirmek (tamamen ücretsiz)
 *  - Tarayıcının autoplay kilidini ilk kullanıcı etkileşiminde açmak
 *  - Kısa arayüz seslerini (onay, geri, odak vb.) dosyasız Web Audio ile üretmek
 *  - Eksik/bozuk ses dosyasında oyunu kilitlememek
 *
 * Global: `window.AudioPlayer`
 */
(function (global) {
  'use strict';

  function AudioPlayer(basePath) {
    this.basePath = basePath || 'audio/';
    this.el = new Audio();
    this.el.preload = 'auto';

    /**
     * Her çalma isteğine artan bir token verilir. `stop()` ya da yeni bir istek
     * token'ı ilerletir; eski isteğin olayları geldiğinde token eşleşmediği için
     * yoksayılır. Hızlı etkileşimlerde seslerin üst üste binmesini önler.
     */
    this._token = 0;

    this._ctx = null;
    this._unlocked = false;
    this._cache = [];
    this.onError = null; // function(file, error)
    this.ttsEnabled = true; // MP3 yoksa metni seslendir
  }

  /**
   * Tarayıcılar kullanıcı etkileşimi olmadan ses çalmaz. İlk dokunuş/tuş
   * bastırmasında çağrılmalı — sessiz bir çalma denemesiyle kilidi açar.
   */
  AudioPlayer.prototype.unlock = function () {
    if (this._unlocked) return Promise.resolve();
    this._unlocked = true;

    var Ctx = global.AudioContext || global.webkitAudioContext;
    if (Ctx) {
      try {
        if (!this._ctx) this._ctx = new Ctx();
        if (this._ctx.state === 'suspended') this._ctx.resume();
      } catch (e) {
        this._ctx = null;
      }
    }

    // Web Speech API'yi de uyandır
    if ('speechSynthesis' in global) {
      try {
        global.speechSynthesis.cancel();
        global.speechSynthesis.resume();
      } catch (e) { /* yoksay */ }
    }

    try {
      this.tone('focus');
    } catch (e) {}

    return Promise.resolve();
  };

  AudioPlayer.prototype.resolve = function (file) {
    if (!file) return null;
    if (/^(https?:)?\/\//.test(file) || file.charAt(0) === '/') return file;
    return this.basePath + file;
  };

  /**
   * Önden indirilen en fazla dosya sayısı. Tarayıcılar sayfa başına medya
   * oynatıcı sayısını sınırlar (Chrome: mobilde ~40); uzun hikayede eskileri
   * bırakmazsak yeni sesler bir noktadan sonra çalınamaz.
   */
  var MAX_PRELOADED = 8;

  /** Bir dosyayı önden indirmeye başlar; sonucu beklemez. */
  AudioPlayer.prototype.preload = function (file) {
    var url = this.resolve(file);
    if (!url || this._cache.some(function (c) { return c.url === url; })) return;
    var a = new Audio();
    a.preload = 'auto';
    a.src = url;
    this._cache.push({ url: url, el: a });

    while (this._cache.length > MAX_PRELOADED) {
      var old = this._cache.shift().el;
      old.removeAttribute('src');
      old.load(); // indirmeyi keser ve oynatıcıyı serbest bırakır
    }
  };

  /**
   * Web Speech API ile metin seslendirir (Türkçe).
   * @param {string} text
   * @returns {Promise<'ended'|'cancelled'|'error'>}
   */
  AudioPlayer.prototype.speak = function (text) {
    var self = this;
    if (!text || !('speechSynthesis' in global)) return Promise.resolve('error');

    var token = ++this._token;

    return new Promise(function (resolve) {
      try {
        global.speechSynthesis.cancel();

        var utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'tr-TR';
        utterance.rate = 0.95; // Çocuklar için sakin ve anlaşılır hız
        utterance.pitch = 1.0;

        self._activeUtterance = utterance; // Çöp toplayıcıdan koru

        var voices = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
        var trVoice = voices.find(function (v) { return v.lang && v.lang.indexOf('tr') === 0; });
        if (trVoice) utterance.voice = trVoice;

        var finished = false;
        function finish(status) {
          if (finished) return;
          finished = true;
          if (timeoutId) clearTimeout(timeoutId);
          if (token === self._token) {
            resolve(status);
          }
        }

        utterance.onend = function () {
          finish('ended');
        };

        utterance.onerror = function (e) {
          if (e && e.error === 'canceled') finish('cancelled');
          else finish('error');
        };

        // Güvenlik süresi: Tarayıcının onend olayını kaçırması durumunda akışı tıkamaz
        var estimatedDuration = Math.max(3000, (text.length / 10) * 1000 + 2000);
        var timeoutId = setTimeout(function () {
          finish('ended');
        }, estimatedDuration);

        self._pending = {
          token: token,
          cancel: function () {
            try { global.speechSynthesis.cancel(); } catch (err) {}
            finish('cancelled');
          }
        };

        if (global.speechSynthesis.paused) {
          global.speechSynthesis.resume();
        }
        global.speechSynthesis.speak(utterance);
      } catch (e) {
        resolve('error');
      }
    });
  };

  /**
   * Tek bir ses dosyasını çalar; dosya yoksa veya çalınamazsa fallbackText'i konuşur.
   * @param {string|object} item Dosya adı veya { file: string, text: string } nesnesi
   * @param {string} [fallbackText]
   * @returns {Promise<'ended'|'cancelled'|'error'>}
   */
  AudioPlayer.prototype.play = function (item, fallbackText) {
    var self = this;
    var file = typeof item === 'object' && item ? item.file : item;
    var text = (typeof item === 'object' && item ? item.text : fallbackText) || '';

    var url = this.resolve(file);

    // Eğer MP3 dosyası belirtilmemişse doğrudan metni seslendir
    if (!url) {
      if (text && this.ttsEnabled) {
        return this.speak(text);
      }
      return Promise.resolve('error');
    }

    var token = ++this._token;

    return new Promise(function (resolve) {
      var el = self.el;

      function cleanup() {
        el.onended = null;
        el.onerror = null;
        if (self._pending && self._pending.token === token) self._pending = null;
      }

      function handleFallback(err) {
        cleanup();
        if (self.onError) self.onError(file, err);

        // Dosya bulunamadığında veya çalınamadığında metin okuma motoru devreye girer
        if (text && self.ttsEnabled && token === self._token) {
          self.speak(text).then(resolve);
        } else {
          resolve('error');
        }
      }

      el.onended = function () {
        if (token !== self._token) return;
        cleanup();
        resolve('ended');
      };

      el.onerror = function () {
        if (token !== self._token) return;
        handleFallback(el.error);
      };

      try {
        el.pause();
        el.src = url;
        el.currentTime = 0;
        var attempt = el.play();
        if (attempt && typeof attempt.catch === 'function') {
          attempt.catch(function (e) {
            if (token !== self._token) return;
            // Dosya mevcut ama tarayıcı oynatmayı engelledi: seslendirme yerine
            // tarayıcı sesi okumasın, sessizce devam et.
            if (e && e.name === 'NotAllowedError') {
              cleanup();
              if (self.onError) self.onError(file, e);
              resolve('error');
              return;
            }
            handleFallback(e);
          });
        }
      } catch (e) {
        handleFallback(e);
      }

      self._pending = {
        token: token,
        cancel: function () {
          cleanup();
          try { el.pause(); } catch (err) {}
          if ('speechSynthesis' in global) {
            try { global.speechSynthesis.cancel(); } catch (err) {}
          }
          resolve('cancelled');
        }
      };
    });
  };

  /**
   * Dosyaları sırayla çalar. Araya `stop()` girerse kalanlar çalınmaz.
   * @param {Array<string|{file: string, text: string}>} items
   * @returns {Promise<'ended'|'cancelled'|'error'>}
   */
  AudioPlayer.prototype.playSequence = function (items) {
    var self = this;
    var list = (items || []).filter(Boolean);
    var i = 0;
    var lastResult = 'ended';

    function next() {
      if (i >= list.length) return Promise.resolve(lastResult);
      return self.play(list[i++]).then(function (result) {
        if (result === 'cancelled') return 'cancelled';
        if (result === 'error') lastResult = 'error';
        return next();
      });
    }

    return next();
  };

  /** Çalmayı ve konuşmayı keser; bekleyen promise 'cancelled' ile kapanır. */
  AudioPlayer.prototype.stop = function () {
    this._token++;
    if (this._pending) {
      var pending = this._pending;
      this._pending = null;
      pending.cancel();
    }
    try {
      this.el.pause();
    } catch (e) { /* yoksay */ }
    if ('speechSynthesis' in global) {
      try {
        global.speechSynthesis.cancel();
      } catch (e) { /* yoksay */ }
    }
  };

  AudioPlayer.prototype.isPlaying = function () {
    var audioPlaying = !this.el.paused && !this.el.ended && this.el.currentTime > 0;
    var speechSpeaking = ('speechSynthesis' in global) && global.speechSynthesis.speaking;
    return audioPlaying || speechSpeaking;
  };

  /**
   * Kısa arayüz geri bildirimleri (onay, hata, seçim) — dosya gerektirmesin diye
   * Web Audio API ile üretilir (%100 ücretsiz ve anlık).
   */
  AudioPlayer.prototype.tone = function (kind) {
    if (!this._ctx) return;
    var ctx = this._ctx;
    if (ctx.state === 'suspended') ctx.resume();

    var presets = {
      focus:   { freq: 660,  duration: 0.08, gain: 0.15 },
      confirm: { freq: 880,  duration: 0.14, gain: 0.18 },
      back:    { freq: 380,  duration: 0.15, gain: 0.15 },
      blocked: { freq: 220,  duration: 0.12, gain: 0.12 },
      repeat:  { freq: 520,  duration: 0.10, gain: 0.14 }
    };
    var p = presets[kind] || presets.focus;

    try {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = p.freq;

      var now = ctx.currentTime;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(p.gain, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.duration);

      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + p.duration + 0.02);
    } catch (e) { /* ses olmasa da oyun sürer */ }
  };

  global.AudioPlayer = AudioPlayer;
})(window);

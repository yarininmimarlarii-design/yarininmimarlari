/**
 * Giriş katmanı.
 *
 * Dokunma, fare ve klavyeyi tek bir soyut olay akışına çevirir:
 *   'left' | 'right' | 'confirm' | 'back'
 *
 * Oyun mantığı hangi cihazdan geldiğini bilmez — böylece ekran okuyucu ve
 * klavye kullanıcısı, dokunmatik kullanıcıyla birebir aynı yoldan ilerler.
 *
 * Global: `window.GameInput`
 */
(function (global) {
  'use strict';

  /**
   * @param {object} opts
   * @param {HTMLElement} opts.leftButton
   * @param {HTMLElement} opts.rightButton
   * @param {HTMLElement} opts.backZone   ekranın alt şeridi
   * @param {function(string, string): void} opts.onAction (action, source)
   */
  function GameInput(opts) {
    this.onAction = opts.onAction;
    this.enabled = true;

    var self = this;

    function emit(action, source) {
      if (!self.enabled) return;
      self.onAction(action, source || 'pointer');
    }

    // --- Dokunma / tıklama ---------------------------------------------------
    // `click` kullanıyoruz: ekran okuyucular (NVDA/VoiceOver/TalkBack) bir öğeyi
    // etkinleştirdiğinde `pointerdown` değil `click` üretir. Böylece tek kod yolu
    // hem parmağa hem ekran okuyucuya hizmet eder.
    bindActivate(opts.leftButton, function () { emit('left'); });
    bindActivate(opts.rightButton, function () { emit('right'); });
    bindActivate(opts.backZone, function () { emit('back'); });

    function bindActivate(el, handler) {
      if (!el) return;
      el.addEventListener('click', function (e) {
        e.preventDefault();
        handler();
      });
      // Dokunmatikte 300ms gecikmeyi ve kaydırma/zoom'u önler.
      el.addEventListener('touchend', function (e) {
        e.preventDefault();
        handler();
      }, { passive: false });
    }

    // --- Klavye --------------------------------------------------------------
    // ARIA uyumunun zorunlu parçası; ayrı bir özellik değil.
    document.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      var action = null;
      switch (e.key) {
        case 'ArrowLeft':  action = 'left'; break;
        case 'ArrowRight': action = 'right'; break;
        case 'Backspace':  action = 'back'; break;
        case 'r':
        case 'R':
          action = 'repeat'; break;
        case 'Enter':
        case ' ':
          // Butonun kendi `click` olayı zaten tetiklenir; iki kez saymayalım.
          if (isGameButton(e.target, opts)) return;
          action = 'confirm';
          break;
        default:
          return;
      }

      e.preventDefault();
      emit(action, 'keyboard');
    });

    function isGameButton(target, o) {
      return target === o.leftButton || target === o.rightButton || target === o.backZone;
    }
  }

  /** Giriş kabulünü açıp kapatır (ör. sahne anlatılırken). */
  GameInput.prototype.setEnabled = function (value) {
    this.enabled = !!value;
  };

  global.GameInput = GameInput;
})(window);

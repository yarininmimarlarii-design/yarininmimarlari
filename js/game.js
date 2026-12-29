/**
 * Oyun mantığı — durum makinesi, ilerleme kaydı, ekran okuyucu duyuruları.
 *
 * Akış:
 *   NARRATING  sahne sesi çalıyor (dokunmak atlar)
 *   PROMPTING  seçenek sesleri sırayla çalıyor
 *   AWAITING   seçim bekleniyor
 *   CONFIRMING bir seçenek işaretlendi, aynı tarafa ikinci dokunuş onaylıyor
 *   ENDING     hikaye bitti, dokunmak baştan başlatır
 *
 * Gerçek bir seçim sunmayan (tek yollu) sahneler, sesi bitince kendiliğinden
 * sonraki sahneye geçer; dokunmak sahneyi atlar.
 *
 * "İki dokunuş" kuralı bilerek böyle: görme engelli kullanıcı ekrana bakmadan
 * dokunur; ilk dokunuş "burada ne var?" sorusudur, ikincisi karardır.
 */
(function (global) {
  'use strict';

  var S = global.StorySchema;

  var STORY_URL = 'data/story.json';
  // Aynı hikayenin betik hali: index.html çift tıklanıp açıldığında (file://)
  // tarayıcı JSON okumayı engeller, betiği engellemez.
  var STORY_SCRIPT_URL = 'data/story.js';
  var PROGRESS_KEY = 'yarinin-mimarlari:progress:v1';

  // Kaydedilmiş ilerleme sorusundaki sanal seçeneklerin hedefleri.
  var RESUME = '__devam__';
  var RESTART = '__bastan__';

  var dom = {
    announcer: document.getElementById('announcer'),
    welcome: document.getElementById('welcome'),
    welcomeButton: document.getElementById('welcome-button'),
    game: document.getElementById('game'),
    stage: document.getElementById('stage'),
    place: document.getElementById('place'),
    speaker: document.getElementById('speaker'),
    progressBar: document.getElementById('progress-bar'),
    sceneText: document.getElementById('scene-text'),
    left: document.getElementById('choice-left'),
    right: document.getElementById('choice-right'),
    leftText: document.getElementById('choice-left-text'),
    rightText: document.getElementById('choice-right-text'),
    backZone: document.getElementById('back-zone'),
    fatal: document.getElementById('fatal')
  };

  var story = null;
  var audio = null;
  var input = null;
  var stage = null;
  var textScrolledByUser = false;

  var state = 'IDLE';
  var currentNode = null;   // gerçek düğüm ya da sanal soru düğümü
  var currentNodeId = null; // sanal düğümlerde null
  var pendingSide = null;   // 'left' | 'right'
  var history = [];         // ziyaret edilen gerçek düğüm id'leri

  // --- Yardımcılar ---------------------------------------------------------

  function announce(text) {
    if (!text) return;
    // Aynı metin arka arkaya gelirse ekran okuyucu tekrar okumaz; boşaltıp yazıyoruz.
    dom.announcer.textContent = '';
    global.setTimeout(function () { dom.announcer.textContent = text; }, 50);
  }

  function fatal(message) {
    dom.welcome.hidden = true;
    dom.fatal.hidden = false;
    dom.fatal.textContent = message;
    announce(message);
  }

  function isVirtual() {
    return currentNodeId === null;
  }

  // --- İlerleme kaydı ------------------------------------------------------

  function saveProgress() {
    if (!currentNodeId) return;
    try {
      global.localStorage.setItem(PROGRESS_KEY, JSON.stringify({
        nodeId: currentNodeId,
        history: history
      }));
    } catch (e) { /* gizli sekme vb. — kayıt olmasa da oyun sürer */ }
  }

  function loadProgress() {
    try {
      var raw = global.localStorage.getItem(PROGRESS_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || !data.nodeId || !story.nodes[data.nodeId]) return null;
      if (data.nodeId === story.startNode) return null; // baştaysa sormaya gerek yok
      data.history = (data.history || []).filter(function (id) { return !!story.nodes[id]; });
      return data;
    } catch (e) {
      return null;
    }
  }

  function clearProgress() {
    try { global.localStorage.removeItem(PROGRESS_KEY); } catch (e) { /* yoksay */ }
  }

  // --- Görsel durum --------------------------------------------------------

  function render() {
    var choices = currentNode.choices || [];
    var ending = S.isEnding(currentNode);

    var text = (currentNode.text || '').trim();
    dom.sceneText.textContent = text;
    dom.sceneText.scrollTop = 0;
    textScrolledByUser = false;
    setProgress(0);

    dom.game.classList.toggle('is-ending', ending);
    dom.game.classList.toggle('is-linear', S.isLinear(currentNode));
    dom.game.classList.toggle('is-title', isTitle(text));
    dom.game.classList.toggle('is-short', text.length <= 110);
    renderStage();

    if (S.isLinear(currentNode)) {
      setChoiceButton(dom.left, dom.leftText, 'Atla');
      setChoiceButton(dom.right, dom.rightText, 'Atla');
    } else if (ending) {
      setChoiceButton(dom.left, dom.leftText, 'Baştan başla');
      setChoiceButton(dom.right, dom.rightText, 'Baştan başla');
    } else {
      setChoiceButton(dom.left, dom.leftText, choices[0] ? choices[0].text : '');
      setChoiceButton(dom.right, dom.rightText, choices[1] ? choices[1].text : '');
    }

    dom.backZone.disabled = history.length === 0 || isVirtual();
    updateSelection();
  }

  /** "Bölüm 2" gibi yalnızca başlık okuyan sahneler. */
  function isTitle(text) {
    return text.length <= 16 && (/bölüm/i.test(text) || currentNodeId === story.startNode);
  }

  function renderStage() {
    var V = global.StoryScenes;
    if (!V) return;
    if (stage) stage.show(currentNode);
    dom.speaker.textContent = V.speakerName(currentNode);
    dom.place.textContent = [
      currentNode.chapter ? 'Bölüm ' + currentNode.chapter : '',
      V.placeName(currentNode)
    ].filter(Boolean).join(', ');
  }

  function setProgress(ratio) {
    dom.progressBar.style.transform = 'scaleX(' + ratio + ')';
  }

  /** Anlatım ilerledikçe çubuğu doldurur ve uzun metni sesle birlikte kaydırır. */
  function followNarration() {
    var el = audio.el;
    if (state !== 'NARRATING' || !currentNode || !el.duration || !isFinite(el.duration)) return;
    var ratio = Math.min(1, el.currentTime / el.duration);
    setProgress(ratio);
    if (textScrolledByUser) return;
    var box = dom.sceneText;
    if (box.scrollHeight > box.clientHeight) {
      box.scrollTop = Math.max(0, ratio * box.scrollHeight - box.clientHeight * 0.45);
    }
  }

  function setChoiceButton(button, textEl, text) {
    textEl.textContent = text;
    button.setAttribute('aria-label', text);
  }

  function updateSelection() {
    dom.game.setAttribute('data-state', state);
    [['left', dom.left], ['right', dom.right]].forEach(function (pair) {
      var side = pair[0], el = pair[1];
      var selected = pendingSide === side;
      el.classList.toggle('is-selected', selected);
      el.setAttribute('aria-pressed', selected ? 'true' : 'false');
      el.classList.toggle('is-waiting', state === 'NARRATING' || state === 'PROMPTING');
    });
  }

  // --- Durum makinesi ------------------------------------------------------

  function enterNode(node, nodeId) {
    audio.stop();

    currentNode = node;
    currentNodeId = nodeId || null;
    pendingSide = null;

    if (currentNodeId) saveProgress();

    state = 'NARRATING';
    render();
    announce(node.text);

    preloadNext(node);

    audio.playSequence([{ file: node.audio, text: node.text }]).then(function (result) {
      if (result === 'cancelled') return;
      promptChoices(result);
    });
  }

  /** Sonraki iki sahnenin sesini önden indir — geçiş sessiz kalmasın. */
  function preloadNext(node) {
    var linear = S.isLinear(node);
    (node.choices || []).forEach(function (choice) {
      if (!choice) return;
      if (!linear) {
        audio.preload(choice.introAudio);
        audio.preload(choice.audio);
      }
      var next = story.nodes && story.nodes[choice.next];
      if (next) audio.preload(next.audio);
    });
  }

  /** @param {string} [result] anlatımın sonucu; 'error' ise hiçbir şey duyulmadı */
  function promptChoices(result) {
    if (S.isEnding(currentNode)) {
      state = 'ENDING';
      updateSelection();
      clearProgress();
      announce(S.UI_AUDIO.ending.text);
      audio.playSequence([{ file: S.UI_AUDIO.ending.file, text: S.UI_AUDIO.ending.text }]);
      return;
    }

    if (S.isLinear(currentNode)) {
      if (result === 'error') {
        // Ses hiç çalınamadı: sahneleri sessizce art arda geçme, dokunuş bekle.
        state = 'AWAITING';
        updateSelection();
        return;
      }
      advanceLinear();
      return;
    }

    state = 'PROMPTING';
    updateSelection();

    var items = [];
    (currentNode.choices || []).forEach(function (c) {
      if (!c) return;
      // Anlatıcının "Seçim A" duyurusu; yalnızca seçenekler sıralanırken çalar.
      if (c.introAudio) items.push({ file: c.introAudio, text: '' });
      items.push({ file: c.audio, text: c.text });
    });

    audio.playSequence(items).then(function (result) {
      if (result === 'cancelled') return;
      state = 'AWAITING';
      updateSelection();
    });
  }

  /** Tek yollu sahneden sonrakine geçer. */
  function advanceLinear() {
    if (currentNodeId) history.push(currentNodeId);
    goTo(currentNode.choices[0].next);
  }

  function focusChoice(side) {
    var index = side === 'left' ? 0 : 1;
    var choice = (currentNode.choices || [])[index];
    if (!choice) return;

    pendingSide = side;
    state = 'CONFIRMING';
    updateSelection();

    audio.stop();
    audio.tone('focus');
    var promptMsg = choice.text + '. Onaylamak için aynı tarafa tekrar dokun.';
    announce(promptMsg);
    audio.playSequence([{ file: choice.audio, text: promptMsg }]);
  }

  function confirmChoice() {
    var index = pendingSide === 'left' ? 0 : 1;
    var choice = (currentNode.choices || [])[index];
    if (!choice) return;

    audio.stop();
    audio.tone('confirm');

    // Sanal düğümler (devam sorusu) hikayenin parçası değil, geçmişe girmez.
    if (!isVirtual() && currentNodeId) history.push(currentNodeId);

    pendingSide = null;
    goTo(choice.next);
  }

  function goTo(target) {
    if (target === RESUME) {
      var saved = loadProgress();
      if (saved) {
        history = saved.history || [];
        enterNode(story.nodes[saved.nodeId], saved.nodeId);
        return;
      }
      target = story.startNode;
    }

    if (target === RESTART) {
      clearProgress();
      history = [];
      enterNode(story.nodes[story.startNode], story.startNode);
      return;
    }

    var node = story.nodes[target];
    if (!node) {
      // Doğrulamadan geçmiş bir hikayede olmamalı; yine de sessizce çökmesin.
      announce('Bu seçenek henüz bir sahneye bağlı değil.');
      audio.tone('blocked');
      state = 'AWAITING';
      updateSelection();
      return;
    }

    enterNode(node, target);
  }

  function goBack() {
    if (isVirtual() || history.length === 0) {
      audio.tone('blocked');
      return;
    }

    var previousId = history.pop();
    audio.stop();
    audio.tone('back');

    var node = story.nodes[previousId];
    currentNode = node;
    currentNodeId = previousId;
    pendingSide = null;
    saveProgress();

    state = 'NARRATING';
    render();
    announce(S.UI_AUDIO.back.text + ' ' + (node.text || ''));

    audio.playSequence([
      { file: S.UI_AUDIO.back.file, text: S.UI_AUDIO.back.text },
      { file: node.audio, text: node.text }
    ]).then(function (result) {
      if (result === 'cancelled') return;
      promptChoices(result);
    });
  }

  function restart() {
    clearProgress();
    history = [];
    enterNode(story.nodes[story.startNode], story.startNode);
  }

  function replayCurrent() {
    if (!currentNode) return;
    audio.stop();
    audio.tone('repeat');
    pendingSide = null;
    updateSelection();

    if (S.isEnding(currentNode)) {
      announce(currentNode.text || S.UI_AUDIO.ending.text);
      audio.playSequence([
        { file: currentNode.audio, text: currentNode.text },
        { file: S.UI_AUDIO.ending.file, text: S.UI_AUDIO.ending.text }
      ]);
    } else {
      state = 'NARRATING';
      announce(currentNode.text);
      audio.playSequence([{ file: currentNode.audio, text: currentNode.text }]).then(function (result) {
        if (result === 'cancelled') return;
        promptChoices(result);
      });
    }
  }

  // --- Giriş olayları ------------------------------------------------------

  function handleAction(action) {
    if (!currentNode) return;

    if (action === 'back') {
      goBack();
      return;
    }

    if (action === 'repeat') {
      replayCurrent();
      return;
    }

    if (state === 'ENDING') {
      restart();
      return;
    }

    // Tek yollu sahnede her dokunuş "sonrakine geç" demektir.
    if (S.isLinear(currentNode)) {
      skipNarration();
      return;
    }

    if (action === 'confirm') {
      if (pendingSide) confirmChoice();
      else if (state === 'NARRATING') skipNarration();
      else audio.tone('blocked');
      return;
    }

    // 'left' | 'right'
    if (state === 'NARRATING') {
      // Anlatımı atla; seçenekleri duyurmaya geç. Dokunulan taraf henüz seçilmiş
      // sayılmaz — çocuk hikayeyi hızlandırmak için dokunmuş olabilir.
      skipNarration();
      return;
    }

    if (pendingSide === action) confirmChoice();
    else focusChoice(action);
  }

  function skipNarration() {
    audio.stop();
    promptChoices();
  }

  // --- Başlatma ------------------------------------------------------------

  function loadStoryScript() {
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = STORY_SCRIPT_URL;
      script.onload = function () {
        if (global.STORY_DATA) resolve(global.STORY_DATA);
        else reject(new Error('data/story.js boş.'));
      };
      script.onerror = function () { reject(new Error('data/story.js bulunamadı.')); };
      document.head.appendChild(script);
    });
  }

  function loadStory() {
    if (global.location.protocol === 'file:') return loadStoryScript();

    return fetch(STORY_URL, { cache: 'no-cache' })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .catch(loadStoryScript);
  }

  function start() {
    dom.welcome.hidden = true;
    dom.game.hidden = false;
    dom.stage.classList.add('is-docked');

    var saved = loadProgress();
    if (saved) {
      askResume();
    } else {
      history = [];
      enterNode(story.nodes[story.startNode], story.startNode);
    }
  }

  /** Kaldığı yerden devam sorusu — normal bir düğüm gibi davranan sanal sahne. */
  function askResume() {
    enterNode({
      text: S.UI_AUDIO.resumeQuestion.text,
      audio: S.UI_AUDIO.resumeQuestion.file,
      choices: [
        { text: S.UI_AUDIO.resumeYes.text, audio: S.UI_AUDIO.resumeYes.file, next: RESUME },
        { text: S.UI_AUDIO.resumeNo.text, audio: S.UI_AUDIO.resumeNo.file, next: RESTART }
      ]
    }, null);
  }

  function init() {
    audio = new global.AudioPlayer('audio/');
    audio.onError = function (file, err) {
      console.warn('Ses dosyası çalınamadı: ' + audio.resolve(file) +
        ' — dosya audio/ klasöründe yoksa metin tarayıcı sesiyle okunur.', err);
    };

    if (global.StoryScenes) {
      stage = new global.StoryScenes.Stage(dom.stage);
      stage.show({ scene: 'kapak' });
    }
    audio.el.addEventListener('timeupdate', followNarration);
    ['wheel', 'touchmove', 'pointerdown'].forEach(function (type) {
      dom.sceneText.addEventListener(type, function () { textScrolledByUser = true; }, { passive: true });
    });

    input = new global.GameInput({
      leftButton: dom.left,
      rightButton: dom.right,
      backZone: dom.backZone,
      onAction: handleAction
    });

    function onWelcomeTouch(e) {
      if (e) e.preventDefault();
      dom.welcomeButton.removeEventListener('click', onWelcomeTouch);
      dom.welcomeButton.removeEventListener('touchend', onWelcomeTouch);
      audio.unlock().then(start).catch(start);
    }

    dom.welcomeButton.addEventListener('click', onWelcomeTouch);
    dom.welcomeButton.addEventListener('touchend', onWelcomeTouch, { passive: false });

    loadStory().then(function (data) {
      story = data;

      var issues = S.validateStory(story);
      var errors = issues.filter(function (i) { return i.level === 'error'; });
      if (errors.length) {
        fatal('Hikaye dosyasında ' + errors.length + ' hata var, oyun başlatılamadı.');
        console.error('Hikaye doğrulama hataları:', errors);
        return;
      }

      document.title = (story.title || 'Sesli Hikaye') + ' — Sesli Hikaye';
      if (story.audioBasePath) audio.basePath = story.audioBasePath;

      dom.welcomeButton.setAttribute(
        'aria-label',
        (story.title || 'Sesli hikaye') + '. Başlamak için ekrana dokun.'
      );

      announce(S.UI_AUDIO.welcome.text);
    }).catch(function (error) {
      fatal('Hikaye yüklenemedi: ' + error.message);
      console.error(error);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);

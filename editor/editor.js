/**
 * Hikaye Editörü — Sade, Türkçe ve Kolay Kullanımlı Sürüm.
 *
 * Özellikler:
 *  - 📋 Kolay Liste Görünümü & 🗺️ Görsel Harita Görünümü
 *  - 🔊 Web Speech API ile anında Türkçe sesli önizleme (TTS)
 *  - ✨ Otomatik sahne kimliği ve ses dosyası adı tamamlama
 *  - 💾 story.json İndirme / Yükleme / Tarayıcıda otomatik taslak kaydı
 *  - 🎤 Seslendirmene verilecek Excel/CSV tablosunu tek tıkla indirme
 *  - 🔍 Eksik / Hatalı bağlantıları insan diliyle raporlama
 */
(function (global) {
  'use strict';

  var S = global.StorySchema;

  var DRAFT_KEY = 'yarinin-mimarlari:editor-draft:v1';
  var PREVIEW_KEY = 'yarinin-mimarlari:preview';
  var STORY_URL = '../data/story.json';
  var CREATE_NEW = '__yeni__';

  var story = null;
  var selectedId = null;
  var dirty = false;
  var currentView = 'list'; // 'list' | 'graph'
  var audioFilesOnDisk = null; // Set<string> | null
  var graph = null;

  var el = {
    // Toolbar & Kaydet
    btnViewList: document.getElementById('btn-view-list'),
    btnViewGraph: document.getElementById('btn-view-graph'),
    btnCreateNewStory: document.getElementById('btn-create-new-story'),
    btnSaveProject: document.getElementById('btn-save-project'),
    btnDownload: document.getElementById('btn-download'),
    btnAudioList: document.getElementById('btn-audio-list'),
    btnPreview: document.getElementById('btn-preview'),
    btnHelp: document.getElementById('btn-help'),
    btnSample: document.getElementById('btn-sample'),
    btnNew: document.getElementById('btn-new'),
    saveStatus: document.getElementById('save-status'),

    // Aktif Hikaye & Dropzone
    activeStoryBadge: document.getElementById('active-story-badge'),
    activeStoryDropzone: document.getElementById('active-story-dropzone'),
    serverStatusTag: document.getElementById('server-status-tag'),
    serverStatusText: document.getElementById('server-status-text'),
    btnReloadProject: document.getElementById('btn-reload-project'),
    fileInput: document.getElementById('file-input'),
    toastContainer: document.getElementById('toast-container'),

    // Sol panel
    btnAddNode: document.getElementById('btn-add-node'),
    nodeSearch: document.getElementById('node-search'),
    graphTools: document.getElementById('graph-tools'),
    btnAutoLayout: document.getElementById('btn-auto-layout'),
    btnFit: document.getElementById('btn-fit'),
    listView: document.getElementById('list-view'),
    sceneCards: document.getElementById('scene-cards'),
    graphContainer: document.getElementById('graph'),

    // Sağ panel (Form)
    selectedIndicator: document.getElementById('selected-node-indicator'),
    btnSetStart: document.getElementById('btn-set-start'),
    btnDeleteNode: document.getElementById('btn-delete-node'),
    formEmpty: document.getElementById('form-empty'),
    form: document.getElementById('node-form'),
    nodeId: document.getElementById('node-id'),
    nodeText: document.getElementById('node-text'),
    btnTtsScene: document.getElementById('btn-tts-scene'),
    nodeAudio: document.getElementById('node-audio'),
    sceneAudioFile: document.getElementById('scene-audio-file'),
    btnPlaySceneAudio: document.getElementById('btn-play-scene-audio'),
    btnAutoAudioName: document.getElementById('btn-auto-audio-name'),
    nodeEnding: document.getElementById('node-ending'),
    choices: document.getElementById('choices'),

    // Raporlar
    issueList: document.getElementById('issue-list'),
    issueCount: document.getElementById('issue-count'),
    audioReport: document.getElementById('audio-report'),
    audioFolder: document.getElementById('audio-folder'),

    // Modallar
    helpModal: document.getElementById('help-modal'),
    modalBackdrop: document.getElementById('modal-backdrop'),
    btnCloseHelp: document.getElementById('btn-close-help'),
    btnModalGotIt: document.getElementById('btn-modal-got-it'),

    saveModal: document.getElementById('save-modal'),
    saveModalBackdrop: document.getElementById('save-modal-backdrop'),
    btnCloseSave: document.getElementById('btn-close-save'),
    btnSaveGotIt: document.getElementById('btn-save-got-it')
  };

  // --- Yerel Seçilen MP3 Dosyaları ve Ses Önizleme --------------------------

  var localAudioBlobs = Object.create(null);
  var currentPreviewAudio = null;
  var currentPreviewBtn = null;

  function stopAudioPreview() {
    if (currentPreviewAudio) {
      try {
        currentPreviewAudio.pause();
        currentPreviewAudio.currentTime = 0;
      } catch (e) {}
      currentPreviewAudio = null;
    }
    if (currentPreviewBtn) {
      currentPreviewBtn.textContent = '▶️ Çal';
      currentPreviewBtn = null;
    }
  }

  function playAudioPreview(filename, btnEl) {
    if (!filename) return;

    if (currentPreviewBtn === btnEl && currentPreviewAudio && !currentPreviewAudio.paused) {
      stopAudioPreview();
      return;
    }

    stopAudioPreview();

    var url = localAudioBlobs[filename] || ('../audio/' + filename);
    var audio = new Audio(url);
    currentPreviewAudio = audio;
    currentPreviewBtn = btnEl;

    if (btnEl) btnEl.textContent = '⏹️ Durdur';

    audio.onended = function () {
      stopAudioPreview();
    };

    audio.onerror = function () {
      stopAudioPreview();
      global.alert('"' + filename + '" dosyası henüz audio/ klasöründe bulunamadı. Lütfen "📁 MP3 Seç" ile dosyayı seçin veya audio/ klasörüne kopyalayın.');
    };

    audio.play().catch(function () {
      stopAudioPreview();
    });
  }

  // --- TTS (Tarayıcı Sesli Metin Okuma) ------------------------------------

  function speakText(text) {
    if (!text || !('speechSynthesis' in global)) return;
    try {
      global.speechSynthesis.cancel();
      var utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'tr-TR';
      utterance.rate = 0.95;

      var voices = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
      var trVoice = voices.find(function (v) { return v.lang && v.lang.indexOf('tr') === 0; });
      if (trVoice) utterance.voice = trVoice;

      global.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('TTS hatası:', e);
    }
  }

  // --- Genel Yardımcılar ---------------------------------------------------

  function markDirty() {
    dirty = true;
    saveDraft();
    if (el.saveStatus) el.saveStatus.textContent = '● Değişiklikler tarayıcıda güvende.';
  }

  function markClean(message) {
    dirty = false;
    if (el.saveStatus) el.saveStatus.textContent = message || '';
  }

  function saveDraft() {
    try {
      global.localStorage.setItem(DRAFT_KEY, JSON.stringify(story));
    } catch (e) { /* yoksay */ }
  }

  // --- Toast Bildirimleri & Sunucu Durumu ----------------------------------

  function showToast(message, type) {
    var container = el.toastContainer || document.getElementById('toast-container');
    if (!container) return;

    var toast = document.createElement('div');
    toast.className = 'toast toast--' + (type || 'info');
    var icon = type === 'success' ? '✅' : (type === 'error' ? '❌' : 'ℹ️');
    toast.innerHTML = '<span style="font-size:1.15rem; line-height:1">' + icon + '</span><span>' + message + '</span>';
    container.appendChild(toast);

    setTimeout(function () {
      toast.classList.add('is-hiding');
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }, 4500);
  }

  var isServerConnected = false;
  function checkServerStatus() {
    fetch('/api/status')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && data.ok) {
          isServerConnected = true;
          if (el.serverStatusTag) {
            el.serverStatusTag.classList.remove('is-offline');
            el.serverStatusTag.classList.add('is-connected');
          }
          if (el.serverStatusText) el.serverStatusText.textContent = 'Doğrudan Kayıt Aktif';
          refreshAudioListFromServer();
        }
      })
      .catch(function () {
        isServerConnected = false;
        if (el.serverStatusTag) {
          el.serverStatusTag.classList.add('is-offline');
          el.serverStatusTag.classList.remove('is-connected');
        }
        if (el.serverStatusText) el.serverStatusText.textContent = 'Çevrimdışı (İndirme Modu)';
      });
  }

  function setActiveStoryBadge(name) {
    if (el.activeStoryBadge) {
      el.activeStoryBadge.textContent = name || 'data/story.json';
    }
  }

  function saveDirectToProject() {
    var issues = S.validateStory(story);
    var errors = issues.filter(function (i) { return i.level === 'error'; });
    if (errors.length && !global.confirm(
      'Hikayede ' + errors.length + ' eksik veya hata var. Yine de kaydedilsin mi?')) return;

    var originalText = el.btnSaveProject ? el.btnSaveProject.innerHTML : '💾 Projeye Kaydet';
    if (el.btnSaveProject) {
      el.btnSaveProject.innerHTML = '⏳ Kaydediliyor...';
      el.btnSaveProject.disabled = true;
    }

    fetch('/api/save-story', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json;charset=utf-8' },
      body: JSON.stringify(story, null, 2)
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function () {
        if (el.btnSaveProject) {
          el.btnSaveProject.innerHTML = originalText;
          el.btnSaveProject.disabled = false;
        }
        markClean('data/story.json kaydedildi.');
        setActiveStoryBadge('data/story.json');
        showToast('Hikaye doğrudan <strong>data/story.json</strong> dosyasına kaydedildi! Şimdi tek yapmanız gereken Git Push atmak.', 'success');
        if (el.saveModal) el.saveModal.hidden = false;
      })
      .catch(function (err) {
        if (el.btnSaveProject) {
          el.btnSaveProject.innerHTML = originalText;
          el.btnSaveProject.disabled = false;
        }
        console.warn('Sunucuya kaydedilemedi, dosya indirmeye geçiliyor:', err);
        downloadFile('story.json', JSON.stringify(story, null, 2), 'application/json;charset=utf-8');
        markClean('story.json indirildi.');
        showToast('Yerel sunucuya ulaşılamadı, story.json indirildi. Dosyayı data/ klasörüne kopyalayın.', 'info');
        if (el.saveModal) el.saveModal.hidden = false;
      });
  }

  /** Sunucudaki audio/ klasörünün içeriğini okuyup ses raporunu günceller. */
  function refreshAudioListFromServer() {
    fetch('/api/audio-list')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data || !data.ok) return;
        audioFilesOnDisk = new Set(data.files.map(function (f) { return f.toLowerCase(); }));
        renderAudioReport();
      })
      .catch(function () { /* yoksay */ });
  }

  /**
   * Seçilen seslendirme dosyasını projedeki audio/ klasörüne kaydeder.
   * Dosya, sahnenin/seçeneğin ses adıyla (ör. giris.mp3) kaydedilir; uzantı
   * seçilen dosyanınki olur. Oyun yalnızca audio/ klasöründeki dosyaları
   * çalabildiği için bu adım olmadan oyun metni tarayıcı sesiyle okur.
   *
   * @param {File} file
   * @param {string} slotName Hikayedeki mevcut/beklenen ses adı
   * @returns {Promise<string>} audio/ içindeki kayıtlı dosya adı
   */
  function uploadAudioFile(file, slotName) {
    var extMatch = /\.(mp3|ogg|wav|m4a)$/i.exec(file.name);
    var ext = extMatch ? extMatch[0].toLowerCase() : '.mp3';
    var base = slugify((slotName || file.name).replace(/\.[^.]+$/, '')) || slugify(file.name.replace(/\.[^.]+$/, '')) || 'ses';
    var name = base + ext;

    if (!isServerConnected) {
      showToast('Yerel sunucu kapalı: <strong>' + escapeHtml(file.name) + '</strong> oyuna kaydedilemedi. ' +
        'Dosyayı elle <strong>audio/</strong> klasörüne kopyalayın (baslat.bat ile açarsanız otomatik kaydedilir).', 'error');
      return Promise.resolve(file.name);
    }

    return fetch('/api/upload-audio?name=' + encodeURIComponent(name), {
      method: 'POST',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: file
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (!data || !data.ok) throw new Error((data && data.error) || 'Bilinmeyen hata');
        if (audioFilesOnDisk) audioFilesOnDisk.add(data.file.toLowerCase());
        showToast('Seslendirme <strong>audio/' + escapeHtml(data.file) + '</strong> olarak kaydedildi. Oyun artık bu sesi çalacak.', 'success');
        return data.file;
      })
      .catch(function (err) {
        showToast('Ses dosyası kaydedilemedi: ' + escapeHtml(err.message), 'error');
        throw err;
      });
  }

  function downloadFile(filename, content, mime) {
    var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function slugify(text) {
    var map = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'İ': 'i' };
    return (text || '')
      .toLowerCase()
      .replace(/[çğıöşüİ]/g, function (c) { return map[c] || c; })
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 35);
  }

  function uniqueId(base) {
    var candidate = base || 'sahne';
    var n = 2;
    while (story && story.nodes && story.nodes[candidate]) {
      candidate = base + '-' + n++;
    }
    return candidate;
  }

  // --- Görünüm Yönetimi (Liste vs Harita) -----------------------------------

  function setView(mode) {
    currentView = mode;
    var isList = mode === 'list';

    el.btnViewList.classList.toggle('is-active', isList);
    el.btnViewGraph.classList.toggle('is-active', !isList);

    el.listView.hidden = !isList;
    el.graphContainer.hidden = isList;
    el.graphTools.hidden = isList;

    if (!isList && graph) {
      graph.render();
      graph.fit();
    }
  }

  // --- Hikaye Yükleme & Başlatma -------------------------------------------

  function setStory(data, statusMessage) {
    story = data;
    selectedId = (story.nodes && story.nodes[story.startNode])
      ? story.startNode
      : Object.keys(story.nodes || {})[0] || null;

    if (graph) {
      graph.setStory(story);
      graph.setSelected(selectedId);
    }

    markClean(statusMessage || '');
    renderAll();

    if (graph && currentView === 'graph') {
      graph.fit();
    }
  }

  function loadStoryFromData(data, sourceName) {
    var name = sourceName || 'data/story.json';
    setActiveStoryBadge(name);
    setStory(data, name + ' yüklendi.');
    showToast('<strong>' + name + '</strong> başarıyla editöre yüklendi.', 'info');
  }

  function loadInitial() {
    checkServerStatus();

    var draft = null;
    try {
      var raw = global.localStorage.getItem(DRAFT_KEY);
      if (raw) draft = JSON.parse(raw);
    } catch (e) { draft = null; }

    if (draft && draft.nodes && Object.keys(draft.nodes).length) {
      setActiveStoryBadge('Önceki Taslak');
      setStory(draft, 'Önceki taslak yüklendi.');
      dirty = true;
      return;
    }

    fetch(STORY_URL, { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        setActiveStoryBadge('data/story.json');
        setStory(data, 'data/story.json yüklendi.');
      })
      .catch(function () {
        setActiveStoryBadge('Yeni Boş Hikaye');
        setStory(S.createEmptyStory(), 'Yeni boş hikaye açıldı.');
      });
  }

  // --- Çizim & Güncelleme --------------------------------------------------

  function renderAll() {
    renderListView();
    if (graph) graph.render();
    renderForm();
    renderIssues();
    renderAudioReport();
  }

  function selectNode(id) {
    selectedId = id;
    if (graph) graph.setSelected(id);
    renderListView();
    renderForm();
  }

  // --- 1. Liste Görünümü Render --------------------------------------------

  function renderListView() {
    el.sceneCards.textContent = '';
    if (!story || !story.nodes) return;

    var query = (el.nodeSearch.value || '').trim().toLowerCase();
    var ids = Object.keys(story.nodes);
    var reachable = S.reachableNodes(story);
    var issues = S.validateStory(story);
    var errorNodes = new Set(
      issues.filter(function (i) { return i.level === 'error' && i.nodeId; })
            .map(function (i) { return i.nodeId; })
    );

    ids.forEach(function (id) {
      var node = story.nodes[id];
      if (!node) return;

      var textContent = (id + ' ' + (node.text || '')).toLowerCase();
      if (query && textContent.indexOf(query) === -1) return;

      var card = document.createElement('div');
      card.className = 'scene-card';
      card.classList.toggle('is-selected', id === selectedId);
      card.classList.toggle('is-start', id === story.startNode);
      card.classList.toggle('is-ending', S.isEnding(node));
      card.classList.toggle('has-error', errorNodes.has(id));

      // Kart Başlığı ve Rozetler
      var head = document.createElement('div');
      head.className = 'scene-card__head';

      var title = document.createElement('span');
      title.className = 'scene-card__title';
      title.textContent = id;
      head.appendChild(title);

      var badges = document.createElement('div');
      badges.className = 'scene-card__badges';

      if (id === story.startNode) {
        badges.appendChild(createBadge('⭐ BAŞLANGIÇ', 'tag--start'));
      }
      if (S.isEnding(node)) {
        badges.appendChild(createBadge('🏁 SON', 'tag--ending'));
      }
      if (!reachable.has(id)) {
        badges.appendChild(createBadge('⚠️ BAĞLANTISIZ', ''));
      }
      head.appendChild(badges);
      card.appendChild(head);

      // Sahne Metni Önizlemesi
      var body = document.createElement('div');
      body.className = 'scene-card__text';
      body.textContent = node.text ? node.text : '(Hikaye metni henüz yazılmadı)';
      body.classList.toggle('is-empty', !node.text);
      card.appendChild(body);

      // Alt Bilgi: Ses ve Seçenekler
      var foot = document.createElement('div');
      foot.className = 'scene-card__foot';

      var audioSpan = document.createElement('span');
      audioSpan.textContent = node.audio ? '🎵 ' + node.audio : '⚠️ Ses adı yok';
      foot.appendChild(audioSpan);

      if (!S.isEnding(node)) {
        var choicesSpan = document.createElement('div');
        choicesSpan.className = 'scene-card__choices';

        var choices = node.choices || [];
        // Sol
        var cLeft = choices[0];
        var tagLeft = document.createElement('span');
        tagLeft.className = 'choice-tag choice-tag--left';
        tagLeft.textContent = '⬅️ ' + ((cLeft && cLeft.next) ? cLeft.next : 'Eksik');
        if (!cLeft || !cLeft.next) tagLeft.classList.add('is-unlinked');
        choicesSpan.appendChild(tagLeft);

        // Sağ
        var cRight = choices[1];
        var tagRight = document.createElement('span');
        tagRight.className = 'choice-tag choice-tag--right';
        tagRight.textContent = '➡️ ' + ((cRight && cRight.next) ? cRight.next : 'Eksik');
        if (!cRight || !cRight.next) tagRight.classList.add('is-unlinked');
        choicesSpan.appendChild(tagRight);

        foot.appendChild(choicesSpan);
      }

      card.appendChild(foot);

      card.addEventListener('click', function () {
        selectNode(id);
      });

      el.sceneCards.appendChild(card);
    });
  }

  function createBadge(text, className) {
    var span = document.createElement('span');
    span.className = 'tag ' + (className || '');
    span.textContent = text;
    return span;
  }

  // --- 2. Sağ Form Paneli Render -------------------------------------------

  function renderForm() {
    var node = selectedId ? story.nodes[selectedId] : null;

    stopAudioPreview();

    el.form.hidden = !node;
    el.formEmpty.hidden = !!node;
    el.btnDeleteNode.disabled = !node;
    el.btnSetStart.disabled = !node || selectedId === story.startNode;

    if (!node) {
      el.selectedIndicator.textContent = '';
      return;
    }

    el.selectedIndicator.textContent = '«' + selectedId + '»';
    el.nodeId.value = selectedId;
    el.nodeText.value = node.text || '';
    el.nodeAudio.value = node.audio || '';
    el.nodeEnding.checked = S.isEnding(node);

    el.btnPlaySceneAudio.hidden = !node.audio;

    renderChoices(node);
  }

  function renderChoices(node) {
    el.choices.textContent = '';
    if (S.isEnding(node)) return;

    node.choices = node.choices || [];
    while (node.choices.length < S.CHOICE_COUNT) node.choices.push(S.createEmptyChoice());

    node.choices.slice(0, S.CHOICE_COUNT).forEach(function (choice, index) {
      el.choices.appendChild(buildChoiceCard(node, choice, index));
    });
  }

  function buildChoiceCard(node, choice, index) {
    var isLeft = index === 0;
    var sideLabel = isLeft ? 'Sol Seçenek (⬅️)' : 'Sağ Seçenek (➡️)';

    var card = document.createElement('div');
    card.className = 'choice-card ' + (isLeft ? 'choice-card--left' : 'choice-card--right');

    // Başlık ve TTS butonu
    var head = document.createElement('div');
    head.className = 'choice-card__head';

    var title = document.createElement('h3');
    title.className = 'choice-card__title';
    title.textContent = sideLabel;
    head.appendChild(title);

    var btnTts = document.createElement('button');
    btnTts.type = 'button';
    btnTts.className = 'btn-tts';
    btnTts.textContent = '🔊 Dinle';
    btnTts.addEventListener('click', function () {
      speakText(choice.text || (isLeft ? 'Solda: Seçenek' : 'Sağda: Seçenek'));
    });
    head.appendChild(btnTts);
    card.appendChild(head);

    // Seçenek Metni
    var textField = document.createElement('div');
    textField.className = 'field';
    var textLabel = document.createElement('label');
    textLabel.className = 'field__label';
    textLabel.textContent = 'Seçenek Metni';
    var textInput = document.createElement('input');
    textInput.type = 'text';
    textInput.className = 'field__input';
    textInput.value = choice.text || '';
    textInput.placeholder = isLeft ? 'Solda: Ağaca kuş evi yap' : 'Sağda: Duvara resim çiz';
    textInput.addEventListener('input', function () {
      choice.text = textInput.value;
      if (!choice.audio || choice.audio.indexOf('secim') !== -1) {
        var slug = slugify(choice.text);
        if (slug) choice.audio = (selectedId || 'sahne') + '-' + (isLeft ? 'sol' : 'sag') + '.mp3';
      }
      markDirty();
      renderListView();
      if (graph) graph.render();
      renderIssues();
    });
    textField.appendChild(textLabel);
    textField.appendChild(textInput);
    card.appendChild(textField);

    // Seçenek Ses Dosyası (.mp3) ve Dosya Seçici
    var audioField = document.createElement('div');
    audioField.className = 'field';
    var audioLabel = document.createElement('label');
    audioLabel.className = 'field__label';
    audioLabel.textContent = 'Seçenek Ses Dosyası (.mp3)';

    var audioAction = document.createElement('div');
    audioAction.className = 'input-with-action';

    var audioInput = document.createElement('input');
    audioInput.type = 'text';
    audioInput.className = 'field__input';
    audioInput.value = choice.audio || '';
    audioInput.placeholder = (selectedId || 'sahne') + '-' + (isLeft ? 'sol' : 'sag') + '.mp3';
    audioInput.addEventListener('input', function () {
      choice.audio = audioInput.value.trim();
      btnPlayChoiceAudio.hidden = !choice.audio;
      markDirty();
      renderIssues();
      renderAudioReport();
    });

    var filePickerLabel = document.createElement('label');
    filePickerLabel.className = 'button button--small';
    filePickerLabel.title = 'Bilgisayarınızdan bu seçeneğin MP3 dosyasını seçin';
    filePickerLabel.textContent = '📁 MP3 Seç';

    var filePickerInput = document.createElement('input');
    filePickerInput.type = 'file';
    filePickerInput.accept = 'audio/*,.mp3,.wav,.ogg,.m4a';
    filePickerInput.hidden = true;
    filePickerInput.addEventListener('change', function () {
      var file = filePickerInput.files && filePickerInput.files[0];
      filePickerInput.value = '';
      if (!file) return;
      var slotName = choice.audio || audioInput.placeholder;
      uploadAudioFile(file, slotName).then(function (savedName) {
        localAudioBlobs[savedName] = URL.createObjectURL(file);
        choice.audio = savedName;
        audioInput.value = savedName;
        btnPlayChoiceAudio.hidden = false;
        markDirty();
        renderIssues();
        renderAudioReport();
      }).catch(function () { /* uyarı uploadAudioFile içinde gösterildi */ });
    });
    filePickerLabel.appendChild(filePickerInput);

    var btnPlayChoiceAudio = document.createElement('button');
    btnPlayChoiceAudio.type = 'button';
    btnPlayChoiceAudio.className = 'btn-play-audio';
    btnPlayChoiceAudio.textContent = '▶️ Çal';
    btnPlayChoiceAudio.hidden = !choice.audio;
    btnPlayChoiceAudio.addEventListener('click', function () {
      playAudioPreview(choice.audio, btnPlayChoiceAudio);
    });

    audioAction.appendChild(audioInput);
    audioAction.appendChild(filePickerLabel);
    audioAction.appendChild(btnPlayChoiceAudio);

    audioField.appendChild(audioLabel);
    audioField.appendChild(audioAction);
    card.appendChild(audioField);

    // Hedef Sahne Seçimi
    var targetField = document.createElement('div');
    targetField.className = 'field';
    var targetLabel = document.createElement('label');
    targetLabel.className = 'field__label';
    targetLabel.textContent = 'Bu seçim nereye gitsin? (Hedef Sahne)';

    var select = document.createElement('select');
    select.className = 'field__input';
    select.appendChild(new Option('— Bir sahne seçin —', ''));

    Object.keys(story.nodes).sort().forEach(function (id) {
      if (id !== selectedId) {
        select.appendChild(new Option(id, id));
      }
    });

    if (choice.next && !story.nodes[choice.next]) {
      select.appendChild(new Option('⚠️ ' + choice.next + ' (Yok)', choice.next));
      select.classList.add('is-invalid');
    }

    select.appendChild(new Option('➕ Yeni Sahne Oluştur ve Bağla...', CREATE_NEW));
    select.value = choice.next || '';

    select.addEventListener('change', function () {
      if (select.value === CREATE_NEW) {
        var baseSlug = slugify(choice.text) || (selectedId + '-' + (isLeft ? 'sol' : 'sag'));
        var newId = uniqueId(baseSlug);
        story.nodes[newId] = S.createEmptyNode();
        story.nodes[newId].audio = newId + '.mp3';
        choice.next = newId;
        markDirty();
        selectNode(newId);
        renderAll();
        return;
      }
      choice.next = select.value;
      markDirty();
      renderAll();
    });

    targetField.appendChild(targetLabel);
    targetField.appendChild(select);
    card.appendChild(targetField);

    return card;
  }

  // --- Canlı Hata & İyileştirme Paneli ---------------------------------------

  function renderIssues() {
    var issues = S.validateStory(story);
    var errors = issues.filter(function (i) { return i.level === 'error'; });

    el.issueCount.textContent = String(issues.length);
    el.issueCount.classList.toggle('is-bad', errors.length > 0);

    el.issueList.textContent = '';

    if (issues.length === 0) {
      var ok = document.createElement('li');
      ok.className = 'all-clear';
      ok.textContent = '✅ Harika! Hikaye eksiksiz ve oynamaya hazır.';
      el.issueList.appendChild(ok);
      return;
    }

    issues.forEach(function (issue) {
      var li = document.createElement('li');
      li.className = issue.level === 'error' ? 'is-error' : 'is-warning';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = (issue.level === 'error' ? '❌ ' : '⚠️ ') + issue.message;

      if (issue.nodeId) {
        btn.addEventListener('click', function () {
          selectNode(issue.nodeId);
          if (graph && currentView === 'graph') graph.centerOn(issue.nodeId);
        });
      } else {
        btn.disabled = true;
      }

      li.appendChild(btn);
      el.issueList.appendChild(li);
    });
  }

  // --- Ses Dosyaları Raporu -------------------------------------------------

  function renderAudioReport() {
    var entries = S.collectAudioEntries(story);
    var needed = entries.map(function (e) { return e.file; });

    var lines = [];
    lines.push('<p>Toplam <strong>' + needed.length + '</strong> ses dosyası tanımlı (' +
               S.collectAudioEntries(story, false).length + ' hikaye + ' +
               Object.keys(S.UI_AUDIO).length + ' arayüz).</p>');

    if (!audioFilesOnDisk) {
      lines.push('<p>💡 <em>audio/ klasörünüzdeki MP3\'leri kontrol etmek için yukarıdaki "Klasörü Tara" butonunu kullanabilirsiniz.</em></p>');
      el.audioReport.innerHTML = lines.join('');
      return;
    }

    var missing = needed.filter(function (f) { return !audioFilesOnDisk.has(f.toLowerCase()); });
    var neededSet = new Set(needed.map(function (f) { return f.toLowerCase(); }));
    var extra = [];
    audioFilesOnDisk.forEach(function (f) { if (!neededSet.has(f)) extra.push(f); });

    if (missing.length === 0) {
      lines.push('<p class="ok">✅ Tüm MP3 dosyaları audio/ klasöründe mevcut!</p>');
    } else {
      lines.push('<p class="missing">⚠️ Klasörde eksik ' + missing.length + ' dosya var:</p><ul>' +
        missing.map(function (f) { return '<li class="missing"><code>' + escapeHtml(f) + '</code></li>'; }).join('') +
        '</ul>');
    }

    if (extra.length) {
      lines.push('<p class="extra">ℹ️ Klasörde olup hikayede kullanılmayan ' + extra.length + ' dosya:</p><ul>' +
        extra.map(function (f) { return '<li class="extra"><code>' + escapeHtml(f) + '</code></li>'; }).join('') +
        '</ul>');
    }

    el.audioReport.innerHTML = lines.join('');
  }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // --- Form Olayları -------------------------------------------------------

  el.btnTtsScene.addEventListener('click', function () {
    speakText(el.nodeText.value || 'Sahne metni boş.');
  });

  el.nodeText.addEventListener('input', function () {
    if (!selectedId || !story.nodes[selectedId]) return;
    story.nodes[selectedId].text = el.nodeText.value;
    markDirty();
    renderListView();
    if (graph) graph.render();
    renderIssues();
  });

  el.nodeAudio.addEventListener('input', function () {
    if (!selectedId || !story.nodes[selectedId]) return;
    story.nodes[selectedId].audio = el.nodeAudio.value.trim();
    el.btnPlaySceneAudio.hidden = !story.nodes[selectedId].audio;
    markDirty();
    renderListView();
    if (graph) graph.render();
    renderIssues();
    renderAudioReport();
  });

  el.sceneAudioFile.addEventListener('change', function () {
    if (!selectedId || !story.nodes[selectedId]) return;
    var file = el.sceneAudioFile.files && el.sceneAudioFile.files[0];
    el.sceneAudioFile.value = '';
    if (!file) return;

    var nodeId = selectedId;
    var slotName = story.nodes[nodeId].audio || (nodeId + '.mp3');
    uploadAudioFile(file, slotName).then(function (savedName) {
      if (!story.nodes[nodeId]) return;
      localAudioBlobs[savedName] = URL.createObjectURL(file);
      story.nodes[nodeId].audio = savedName;
      if (selectedId === nodeId) {
        el.nodeAudio.value = savedName;
        el.btnPlaySceneAudio.hidden = false;
      }
      markDirty();
      renderAll();
    }).catch(function () { /* uyarı uploadAudioFile içinde gösterildi */ });
  });

  el.btnPlaySceneAudio.addEventListener('click', function () {
    if (!selectedId || !story.nodes[selectedId]) return;
    playAudioPreview(story.nodes[selectedId].audio, el.btnPlaySceneAudio);
  });

  el.btnAutoAudioName.addEventListener('click', function () {
    if (!selectedId || !story.nodes[selectedId]) return;
    var autoName = slugify(selectedId) + '.mp3';
    el.nodeAudio.value = autoName;
    story.nodes[selectedId].audio = autoName;
    el.btnPlaySceneAudio.hidden = false;
    markDirty();
    renderAll();
  });

  el.nodeEnding.addEventListener('change', function () {
    if (!selectedId || !story.nodes[selectedId]) return;
    var node = story.nodes[selectedId];
    if (el.nodeEnding.checked) {
      node.ending = true;
      node.choices = [];
    } else {
      delete node.ending;
      node.choices = [S.createEmptyChoice(), S.createEmptyChoice()];
    }
    markDirty();
    renderAll();
  });

  el.nodeId.addEventListener('change', function () {
    var newId = slugify(el.nodeId.value.trim()) || el.nodeId.value.trim();
    var oldId = selectedId;

    if (!newId || newId === oldId) {
      el.nodeId.value = oldId;
      return;
    }
    if (story.nodes[newId]) {
      global.alert('«' + newId + '» adında bir sahne zaten var.');
      el.nodeId.value = oldId;
      return;
    }

    var rebuilt = {};
    Object.keys(story.nodes).forEach(function (id) {
      rebuilt[id === oldId ? newId : id] = story.nodes[id];
    });
    story.nodes = rebuilt;

    Object.keys(story.nodes).forEach(function (id) {
      (story.nodes[id].choices || []).forEach(function (choice) {
        if (choice && choice.next === oldId) choice.next = newId;
      });
    });

    if (story.startNode === oldId) story.startNode = newId;

    if (story.layout && story.layout[oldId]) {
      story.layout[newId] = story.layout[oldId];
      delete story.layout[oldId];
    }

    markDirty();
    selectNode(newId);
    renderAll();
  });

  // --- Toolbar & Eylem Düğmeleri -------------------------------------------

  el.btnViewList.addEventListener('click', function () { setView('list'); });
  el.btnViewGraph.addEventListener('click', function () { setView('graph'); });

  el.btnAddNode.addEventListener('click', function () {
    var id = uniqueId('yeni-sahne');
    story.nodes[id] = S.createEmptyNode();
    story.nodes[id].audio = id + '.mp3';
    markDirty();
    selectNode(id);
    renderAll();
    if (graph && currentView === 'graph') graph.centerOn(id);
  });

  el.nodeSearch.addEventListener('input', function () {
    renderListView();
    if (graph) {
      var query = el.nodeSearch.value.trim().toLowerCase();
      graph.setFilter(query);
      if (query) {
        var match = Object.keys(story.nodes).sort().find(function (id) {
          return (id + ' ' + (story.nodes[id].text || '')).toLowerCase().indexOf(query) !== -1;
        });
        if (match) graph.centerOn(match);
      }
    }
  });

  el.btnSetStart.addEventListener('click', function () {
    if (!selectedId) return;
    story.startNode = selectedId;
    markDirty();
    renderAll();
  });

  el.btnDeleteNode.addEventListener('click', function () {
    if (!selectedId) return;
    if (selectedId === story.startNode) {
      global.alert('Başlangıç sahnesi silinemez. Önce başka bir sahneyi başlangıç yapın.');
      return;
    }
    if (!global.confirm('«' + selectedId + '» sahnesini silmek istediğinize emin misiniz?')) return;

    delete story.nodes[selectedId];
    if (story.layout) delete story.layout[selectedId];

    Object.keys(story.nodes).forEach(function (id) {
      (story.nodes[id].choices || []).forEach(function (choice) {
        if (choice && choice.next === selectedId) choice.next = '';
      });
    });

    markDirty();
    selectNode(story.startNode);
    renderAll();
  });

  // --- Doğrudan Kaydetme, Aktif Hikaye ve Dosya İşlemleri -----------------

  if (el.btnSaveProject) {
    el.btnSaveProject.addEventListener('click', saveDirectToProject);
  }

  function handleDroppedFile(file) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') {
      showToast('Lütfen geçerli bir .json hikaye dosyası seçin veya bırakın.', 'error');
      return;
    }

    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        if (!data || !data.nodes) throw new Error('Dosya geçerli bir hikaye şeması içermiyor.');
        loadStoryFromData(data, file.name);
        dirty = true;
        saveDraft();
      } catch (e) {
        showToast('Dosya okunamadı: ' + e.message, 'error');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  // Dropzone tıklama ve sürükle-bırak
  if (el.activeStoryDropzone) {
    el.activeStoryDropzone.addEventListener('click', function (e) {
      if (e.target !== el.fileInput) {
        el.fileInput.click();
      }
    });

    el.activeStoryDropzone.addEventListener('dragover', function (e) {
      e.preventDefault();
      el.activeStoryDropzone.classList.add('is-dragover');
    });

    el.activeStoryDropzone.addEventListener('dragleave', function () {
      el.activeStoryDropzone.classList.remove('is-dragover');
    });

    el.activeStoryDropzone.addEventListener('drop', function (e) {
      e.preventDefault();
      el.activeStoryDropzone.classList.remove('is-dragover');
      var files = e.dataTransfer && e.dataTransfer.files;
      if (files && files.length > 0) {
        handleDroppedFile(files[0]);
      }
    });
  }

  // Projeden yeniden oku butonu
  if (el.btnReloadProject) {
    el.btnReloadProject.addEventListener('click', function () {
      if (dirty && !global.confirm('Kaydedilmemiş değişiklikler var. Projedeki data/story.json dosyasını sıfırdan yeniden yüklemek istediğinize emin misiniz?')) return;
      fetch(STORY_URL + '?t=' + Date.now(), { cache: 'no-cache' })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        })
        .then(function (data) {
          loadStoryFromData(data, 'data/story.json');
          dirty = false;
        })
        .catch(function (err) {
          showToast('data/story.json yüklenemedi: ' + err.message, 'error');
        });
    });
  }

  // Standart dosya seçimi
  if (el.fileInput) {
    el.fileInput.addEventListener('change', function () {
      var file = el.fileInput.files && el.fileInput.files[0];
      if (!file) return;
      handleDroppedFile(file);
      el.fileInput.value = '';
    });
  }

  // story.json olarak indirme (Yedek Alma)
  el.btnDownload.addEventListener('click', function () {
    var issues = S.validateStory(story);
    var errors = issues.filter(function (i) { return i.level === 'error'; });
    if (errors.length && !global.confirm(
      errors.length + ' eksik veya hata var. Yine de indirilsin mi?')) return;

    downloadFile('story.json', JSON.stringify(story, null, 2), 'application/json;charset=utf-8');
    markClean('story.json indirildi.');
    showToast('Yedek <strong>story.json</strong> dosyası bilgisayarınıza indirildi.', 'info');
  });

  el.btnAudioList.addEventListener('click', function () {
    var entries = S.collectAudioEntries(story);
    var rows = [['dosya_adi', 'tur', 'sahne_adi', 'okunacak_metin']];

    entries.forEach(function (e) {
      rows.push([e.file, e.kind, e.nodeId || '', e.text]);
    });

    var csv = rows.map(function (row) {
      return row.map(function (cell) {
        return '"' + String(cell).replace(/"/g, '""') + '"';
      }).join(';');
    }).join('\r\n');

    // Excel UTF-8 BOM
    downloadFile('ses-listesi.csv', '\uFEFF' + csv, 'text/csv;charset=utf-8');
    showToast('Seslendirme listesi (<strong>ses-listesi.csv</strong>) indirildi.', 'info');
  });

  el.audioFolder.addEventListener('change', function () {
    var files = Array.prototype.slice.call(el.audioFolder.files || []);
    audioFilesOnDisk = new Set(
      files
        .map(function (f) { return f.name.toLowerCase(); })
        .filter(function (name) { return /\.(mp3|ogg|wav|m4a)$/.test(name); })
    );
    renderAudioReport();
    el.audioFolder.value = '';
  });

  el.btnPreview.addEventListener('click', function () {
    try {
      global.sessionStorage.setItem(PREVIEW_KEY, JSON.stringify(story));
    } catch (e) {
      global.alert('Önizleme verisi kaydedilemedi: ' + e.message);
      return;
    }
    global.open('../index.html?preview=1', '_blank');
  });

  el.btnSample.addEventListener('click', function () {
    if (dirty && !global.confirm('Mevcut değişikliklerin üzerine örnek test hikayesi yüklensin mi?')) return;
    fetch(STORY_URL, { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        loadStoryFromData(data, 'Örnek Test Hikayesi');
        dirty = true;
        saveDraft();
      })
      .catch(function (err) {
        showToast('Örnek hikaye yüklenemedi: ' + err.message, 'error');
      });
  });

  function createNewStory() {
    if (dirty && !global.confirm('Kaydedilmemiş değişiklikler var. Sıfırdan yeni bir hikaye oluşturmak istediğinize emin misiniz?')) {
      return;
    }

    var newStory = {
      schemaVersion: 1,
      id: 'yeni-hikaye',
      title: 'Yeni Sesli Hikaye',
      startNode: 'giris',
      audioBasePath: 'audio/',
      nodes: {
        giris: {
          text: '',
          audio: 'giris.mp3',
          choices: [
            { text: '', audio: 'giris-sol.mp3', next: '' },
            { text: '', audio: 'giris-sag.mp3', next: '' }
          ]
        }
      }
    };

    loadStoryFromData(newStory, 'Yeni Hikaye (Kaydedilmedi)');
    dirty = true;
    saveDraft();
    selectNode('giris');
    showToast('✨ Sıfırdan yeni bir hikaye oluşturuldu! Sahneleri düzenledikten sonra <b>"💾 Projeye Kaydet"</b> butonuna basarak kaydedebilirsiniz.', 'success');
  }

  if (el.btnCreateNewStory) {
    el.btnCreateNewStory.addEventListener('click', createNewStory);
  }

  if (el.btnNew) {
    el.btnNew.addEventListener('click', createNewStory);
  }

  // --- Modallar ------------------------------------------------------------

  el.btnHelp.addEventListener('click', function () { el.helpModal.hidden = false; });
  el.btnCloseHelp.addEventListener('click', function () { el.helpModal.hidden = true; });
  el.modalBackdrop.addEventListener('click', function () { el.helpModal.hidden = true; });
  el.btnModalGotIt.addEventListener('click', function () { el.helpModal.hidden = true; });

  el.btnCloseSave.addEventListener('click', function () { el.saveModal.hidden = true; });
  el.saveModalBackdrop.addEventListener('click', function () { el.saveModal.hidden = true; });
  el.btnSaveGotIt.addEventListener('click', function () { el.saveModal.hidden = true; });

  // Harita düğmeleri
  el.btnAutoLayout.addEventListener('click', function () {
    if (graph) {
      graph.autoLayout();
      markDirty();
      graph.render();
      graph.fit();
    }
  });

  el.btnFit.addEventListener('click', function () {
    if (graph) graph.fit();
  });

  // --- Graph Başlatma ------------------------------------------------------

  graph = new global.StoryGraph({
    container: document.getElementById('graph'),
    viewport: document.getElementById('graph-viewport'),
    edgeLayer: document.getElementById('edge-layer'),
    dragEdge: document.getElementById('drag-edge'),
    nodeLayer: document.getElementById('graph-nodes'),
    callbacks: {
      onSelect: function (id) {
        selectNode(id);
      },
      onMove: function () {
        markDirty();
      },
      onConnect: function (fromId, index, toId) {
        var node = story.nodes[fromId];
        node.choices = node.choices || [];
        while (node.choices.length < S.CHOICE_COUNT) node.choices.push(S.createEmptyChoice());
        node.choices[index].next = toId;
        markDirty();
        renderAll();
      },
      onCreateFrom: function (fromId, index, x, y) {
        var node = story.nodes[fromId];
        node.choices = node.choices || [];
        while (node.choices.length < S.CHOICE_COUNT) node.choices.push(S.createEmptyChoice());
        var newId = uniqueId('sahne');
        story.nodes[newId] = S.createEmptyNode();
        story.nodes[newId].audio = newId + '.mp3';
        node.choices[index].next = newId;
        if (typeof x === 'number') graph.setPosition(newId, x, y);
        markDirty();
        selectNode(newId);
        renderAll();
      },
      onCreateAt: function (x, y) {
        var id = uniqueId('sahne');
        story.nodes[id] = S.createEmptyNode();
        story.nodes[id].audio = id + '.mp3';
        graph.setPosition(id, x, y);
        markDirty();
        selectNode(id);
        renderAll();
      }
    }
  });

  loadInitial();
})(window);

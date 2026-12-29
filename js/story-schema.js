/**
 * Hikaye veri modeli, sabitler ve doğrulama.
 *
 * Global olarak `window.StorySchema` altına yazılır (build adımı yok, modül yok).
 */
(function (global) {
  'use strict';

  /** Her düğümde ya 0 (son) ya da tam olarak bu kadar seçenek olur. */
  var CHOICE_COUNT = 2;

  /** Seçeneklerin ekrandaki karşılığı — sıra önemlidir. */
  var SIDES = ['left', 'right'];
  var SIDE_LABELS = { left: 'Sol', right: 'Sağ' };

  /**
   * Hikaye içeriğinden bağımsız, arayüzün kendi anlatım sesleri.
   * Bunlar da `audioBasePath` altında durur ve seslendirilmesi gerekir.
   */
  var UI_AUDIO = {
    welcome: {
      file: 'ui-hosgeldin.mp3',
      text: 'Yarının Mimarları. Başlamak için ekrana dokun.'
    },
    resumeQuestion: {
      file: 'ui-devam-sorusu.mp3',
      text: 'Yarım kalmış bir hikayen var. Ne yapmak istersin?'
    },
    resumeYes: {
      file: 'ui-devam-et.mp3',
      text: 'Solda: Kaldığım yerden devam et'
    },
    resumeNo: {
      file: 'ui-bastan-basla.mp3',
      text: 'Sağda: Baştan başla'
    },
    back: {
      file: 'ui-geri.mp3',
      text: 'Bir önceki sahneye dönüldü.'
    },
    ending: {
      file: 'ui-son.mp3',
      text: 'Hikaye burada bitti. Baştan başlamak için ekrana dokun.'
    }
  };

  function isEnding(node) {
    return !!node && (node.ending === true || !node.choices || node.choices.length === 0);
  }

  /**
   * İki seçeneği de aynı yere giden ve aynı şeyi söyleyen ("Devam et" / "Devam et")
   * sahne. Ortada gerçek bir karar yoktur; oyun sormadan sonraki sahneye geçer.
   */
  function isLinear(node) {
    if (isEnding(node) || node.choices.length !== CHOICE_COUNT) return false;
    var a = node.choices[0], b = node.choices[1];
    if (!a || !b || !a.next || a.next !== b.next) return false;
    return (a.text || '').trim().toLowerCase() === (b.text || '').trim().toLowerCase();
  }

  /**
   * `startNode`'dan yürüyerek erişilebilen düğüm id'lerini döndürür.
   * @returns {Set<string>}
   */
  function reachableNodes(story) {
    var seen = new Set();
    if (!story || !story.nodes || !story.nodes[story.startNode]) return seen;

    var queue = [story.startNode];
    while (queue.length) {
      var id = queue.shift();
      if (seen.has(id)) continue;
      seen.add(id);

      var node = story.nodes[id];
      if (!node || !Array.isArray(node.choices)) continue;
      node.choices.forEach(function (choice) {
        if (choice && choice.next && story.nodes[choice.next]) queue.push(choice.next);
      });
    }
    return seen;
  }

  /**
   * Hikayeyi doğrular.
   *
   * @returns {Array<{level: 'error'|'warning', nodeId: string|null, message: string}>}
   *   Boş dizi = sorun yok. `error` varsa hikaye oynanamaz; `warning` oynanır ama
   *   büyük ihtimalle bir hata vardır (ör. yetim düğüm).
   */
  function validateStory(story) {
    var issues = [];

    function err(nodeId, message) { issues.push({ level: 'error', nodeId: nodeId, message: message }); }
    function warn(nodeId, message) { issues.push({ level: 'warning', nodeId: nodeId, message: message }); }

    if (!story || typeof story !== 'object') {
      err(null, 'Hikaye dosyası okunamadı ya da bir nesne değil.');
      return issues;
    }
    if (!story.nodes || typeof story.nodes !== 'object') {
      err(null, 'Hikayede "nodes" (düğümler) bölümü yok.');
      return issues;
    }

    var ids = Object.keys(story.nodes);
    if (ids.length === 0) err(null, 'Hikayede hiç düğüm yok.');
    if (!story.title) warn(null, 'Hikayenin başlığı boş.');

    if (!story.startNode) {
      err(null, 'Başlangıç düğümü (startNode) belirtilmemiş.');
    } else if (!story.nodes[story.startNode]) {
      err(null, 'Başlangıç düğümü «' + story.startNode + '» hikayede yok.');
    }

    ids.forEach(function (id) {
      var node = story.nodes[id];

      if (!node || typeof node !== 'object') {
        err(id, '«' + id + '» düğümü bozuk.');
        return;
      }
      if (!node.text || !node.text.trim()) {
        warn(id, '«' + id + '» düğümünün metni boş. Ekran okuyucu bu sahneyi okuyamaz.');
      }
      if (!node.audio || !node.audio.trim()) {
        err(id, '«' + id + '» düğümü için ses dosyası adı girilmemiş.');
      }

      var choices = Array.isArray(node.choices) ? node.choices : [];

      if (isEnding(node)) {
        if (choices.length > 0) {
          warn(id, '«' + id + '» bir son olarak işaretli ama seçenekleri var; seçenekler yoksayılacak.');
        }
        return;
      }

      if (choices.length !== CHOICE_COUNT) {
        err(id, '«' + id + '» düğümünde ' + choices.length + ' seçenek var. Ya tam ' +
          CHOICE_COUNT + ' seçenek olmalı ya da düğüm "son" olarak işaretlenmeli.');
        return;
      }

      choices.forEach(function (choice, i) {
        var where = '«' + id + '» düğümünün ' + (i + 1) + '. seçeneği (' + SIDE_LABELS[SIDES[i]] + ')';

        if (!choice || typeof choice !== 'object') {
          err(id, where + ' bozuk.');
          return;
        }
        if (!choice.text || !choice.text.trim()) {
          warn(id, where + ' için metin girilmemiş.');
        }
        // Tek yollu sahnede seçenekler seslendirilmez, dosya da gerekmez.
        if (!isLinear(node) && (!choice.audio || !choice.audio.trim())) {
          err(id, where + ' için ses dosyası adı girilmemiş.');
        }
        if (!choice.next || !choice.next.trim()) {
          err(id, where + ' hiçbir düğüme bağlı değil.');
        } else if (!story.nodes[choice.next]) {
          err(id, where + ' var olmayan «' + choice.next + '» düğümüne gidiyor.');
        }
      });
    });

    // Yetim düğümler: yazarken sık olur, hikayeyi bozmaz ama fark edilmeli.
    var reachable = reachableNodes(story);
    ids.forEach(function (id) {
      if (!reachable.has(id)) {
        warn(id, '«' + id + '» düğümüne hikayenin başından ulaşılamıyor.');
      }
    });

    return issues;
  }

  /**
   * Hikayede geçen tüm ses dosyalarını, seslendirilecek metinleriyle listeler.
   * Eksik ses dosyalarını bulmak için kullanılır.
   *
   * @param {object} story
   * @param {boolean} [includeUi] arayüz seslerini de ekle (varsayılan: true)
   * @returns {Array<{file: string, text: string, nodeId: string|null, kind: string}>}
   */
  function collectAudioEntries(story, includeUi) {
    var entries = [];
    var seen = new Set();

    function add(file, text, nodeId, kind) {
      if (!file || !file.trim()) return;
      var key = file.trim().toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      entries.push({ file: file.trim(), text: (text || '').trim(), nodeId: nodeId, kind: kind });
    }

    if (includeUi !== false) {
      Object.keys(UI_AUDIO).forEach(function (key) {
        add(UI_AUDIO[key].file, UI_AUDIO[key].text, null, 'arayüz');
      });
    }

    if (story && story.nodes) {
      Object.keys(story.nodes).forEach(function (id) {
        var node = story.nodes[id];
        if (!node) return;
        add(node.audio, node.text, id, 'sahne');
        if (isLinear(node)) return;
        (node.choices || []).forEach(function (choice, i) {
          if (!choice) return;
          add(choice.introAudio, 'Seçim ' + (i === 0 ? 'A' : 'B'), id, 'duyuru');
          add(choice.audio, choice.text, id, 'seçenek');
        });
      });
    }

    return entries;
  }

  global.StorySchema = {
    CHOICE_COUNT: CHOICE_COUNT,
    SIDES: SIDES,
    SIDE_LABELS: SIDE_LABELS,
    UI_AUDIO: UI_AUDIO,
    isEnding: isEnding,
    isLinear: isLinear,
    reachableNodes: reachableNodes,
    validateStory: validateStory,
    collectAudioEntries: collectAudioEntries
  };
})(window);

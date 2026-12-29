/**
 * Hikaye veri modeli, sabitler ve doğrulama.
 *
 * Bu dosyayı hem oyun (index.html) hem de editör (editor/index.html) yükler.
 * Doğrulama mantığı tek yerde dursun diye ayrıldı — kopyalamayın, buradan kullanın.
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

  /** Varsayılan gömülü hikaye (file:// protokolünde veya çevrimdışı fallback). */
  var DEFAULT_STORY = {
    schemaVersion: 1,
    id: "yildiz-isigi-ormani",
    title: "Yıldız Işığı Ormanı Macerası",
    startNode: "giris",
    audioBasePath: "audio/",
    nodes: {
      "giris": {
        text: "Hoş geldin cesur kaşif! Ben Ela. Bu gece gökyüzünden Yıldız Işığı Ormanı'na parlak bir yıldız tozu düştü. Ağaçların yaprakları hafif rüzgarla fısıldaşıyor, havada tatlı çam ve vanilya kokusu var. Önümüzde iki farklı patika uzanıyor. Şimdi karar senin.",
        audio: "giris.mp3",
        choices: [
          { text: "Solda: Cırcır böceklerinin şarkı söylediği Işıltılı Dere patikasına gir", audio: "giris-sol.mp3", next: "isiltili-dere" },
          { text: "Sağda: Çıtırdayan yaprakların arasından Kadim Meşe yoluna ilerle", audio: "giris-sag.mp3", next: "kadim-mese" }
        ]
      },
      "isiltili-dere": {
        text: "Suyun şırıltısı giderek yaklaştı. Parmaklarını serin dere suyuna daldırıyorsun; suyun içinde minicik parlayan pürüzsüz çakıl taşları var, eline dokunduğunda gıdıklayıcı bir ılıklık veriyor. İleride iki seçenek bizi bekliyor.",
        audio: "isiltili-dere.mp3",
        choices: [
          { text: "Solda: Sazlıkların arasındaki minik ahşap sandala bin", audio: "isiltili-dere-sol.mp3", next: "ahsap-sandal" },
          { text: "Sağda: Suyun üzerindeki köpüklü Şelale Mağarası'na doğru yürü", audio: "isiltili-dere-sag.mp3", next: "selale-magarasi" }
        ]
      },
      "ahsap-sandal": {
        text: "Sandala bindik ve kürekleri hafifçe çektik. 'Şıp şıp' su sesleriyle sandalımız gölün ortasındaki Nilüfer Adası'na ulaştı. Gökyüzündeki tüm yıldızlar adanın etrafında dans etmeye başladı. Minik bir su samuru yanımıza gelip elini omzumuza dostça koydu. Harika bir keşif yaptın!",
        audio: "ahsap-sandal.mp3",
        choices: [],
        ending: true
      },
      "selale-magarasi": {
        text: "Şelalenin arkasındaki gizli mağaraya girdik. Mağaranın tavanından sarkan doğal kristaller, damlayan su damlacıklarıyla 'çın çın' tınlıyor. Sanki ormanın en güzel orkestrası çalıyor! Rüzgar yüzümüze serin damlacıklar savurdu ve mağara sıcacık altın sarısı bir ışıkla parıldadı.",
        audio: "selale-magarasi.mp3",
        choices: [],
        ending: true
      },
      "kadim-mese": {
        text: "Yüzyıllık dev Meşe Ağacı'nın yanına geldik. Elini uzatıp ağacın kalın, pürüzlü gövdesine dokunuyorsun. Ağacın dallarında tatlı bir baykuş 'huuu huuu' diye ötüyor. Önümüzde iki özel seçenek belirdi.",
        audio: "kadim-mese.mp3",
        choices: [
          { text: "Solda: Baykuşun koruduğu gümüş feneri yak", audio: "kadim-mese-sol.mp3", next: "sihirli-fener" },
          { text: "Sağda: Ağacın altındaki sarmaşıklı Gizli Bahçe kapısını aç", audio: "kadim-mese-sag.mp3", next: "gizli-bahce" }
        ]
      },
      "sihirli-fener": {
        text: "Gümüş fenerin kapağını açtın. Fenerden gökyüzüne doğru binlerce parıltılı kelebek havalandı! Tüm orman rengarenk ışıklarla bir masala dönüştü. Baykuş kanatlarını çırparak omzumuza kondu ve teşekkür etti. Artık sen de ormanın koruyucususun!",
        audio: "sihirli-fener.mp3",
        choices: [],
        ending: true
      },
      "gizli-bahce": {
        text: "Sarmaşıklarla kaplı kapıyı hafifçe ittirdik. İçeride dokundukça rüzgar çanı gibi tatlı sesler çıkaran kadife çiçekler vardı. Yumuşacık çimlere oturduk. Ormanın ninni gibi gelen melodisiyle yıldızların altında huzur dolu bir yolculuğu tamamladık.",
        audio: "gizli-bahce.mp3",
        choices: [],
        ending: true
      }
    }
  };

  /** Yeni bir hikayenin iskeleti — editörde "sıfırdan başla" için. */
  function createEmptyStory() {
    return {
      schemaVersion: 1,
      id: 'yeni-hikaye',
      title: 'Yeni Hikaye',
      startNode: 'giris',
      audioBasePath: 'audio/',
      nodes: {
        giris: createEmptyNode()
      }
    };
  }

  function createEmptyNode() {
    return {
      text: '',
      audio: '',
      choices: [createEmptyChoice(), createEmptyChoice()]
    };
  }

  function createEmptyChoice() {
    return { text: '', audio: '', next: '' };
  }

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
   * Editördeki "Ses Listesi İndir" ve eksik dosya raporu bunu kullanır.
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
    DEFAULT_STORY: DEFAULT_STORY,
    createEmptyStory: createEmptyStory,
    createEmptyNode: createEmptyNode,
    createEmptyChoice: createEmptyChoice,
    isEnding: isEnding,
    isLinear: isLinear,
    reachableNodes: reachableNodes,
    validateStory: validateStory,
    collectAudioEntries: collectAudioEntries
  };
})(window);

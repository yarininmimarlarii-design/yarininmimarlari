/**
 * Hikaye haritası — grid üzerinde sürüklenebilir sahne kutuları ve bağlantı okları.
 *
 * Konumlar hikayenin `layout` bölümünde tutulur: { "dugum-id": {x, y} }.
 * Oyun bu bölümü okumaz; sadece editörün görsel hafızasıdır.
 *
 * Global: `window.StoryGraph`
 */
(function (global) {
  'use strict';

  var S = global.StorySchema;

  var GRID = 20;
  var NODE_W = 240;
  var NODE_H = 132;
  var MIN_SCALE = 0.25;
  var MAX_SCALE = 2;

  /**
   * @param {object} opts
   * @param {HTMLElement} opts.container   .graph
   * @param {HTMLElement} opts.viewport    .graph__viewport
   * @param {SVGElement}  opts.edgeLayer   <g>
   * @param {SVGElement}  opts.dragEdge    <path>
   * @param {HTMLElement} opts.nodeLayer   .graph__nodes
   * @param {object} opts.callbacks
   *   onSelect(id) · onMove() · onConnect(fromId, index, toId) ·
   *   onCreateFrom(fromId, index, x, y) → yeni id döndürmeli · onOpen(id)
   */
  function StoryGraph(opts) {
    this.container = opts.container;
    this.viewport = opts.viewport;
    this.edgeLayer = opts.edgeLayer;
    this.dragEdge = opts.dragEdge;
    this.nodeLayer = opts.nodeLayer;
    this.cb = opts.callbacks || {};

    this.story = null;
    this.selectedId = null;
    this.filter = '';

    this.pan = { x: 40, y: 40 };
    this.scale = 1;

    this._nodeEls = Object.create(null);
    this._drag = null;

    this._bindViewportEvents();
  }

  // --- Konum verisi --------------------------------------------------------

  StoryGraph.prototype.layout = function () {
    if (!this.story.layout || typeof this.story.layout !== 'object') this.story.layout = {};
    return this.story.layout;
  };

  StoryGraph.prototype.positionOf = function (id) {
    var pos = this.layout()[id];
    if (pos && typeof pos.x === 'number' && typeof pos.y === 'number') return pos;
    return null;
  };

  StoryGraph.prototype.setPosition = function (id, x, y) {
    this.layout()[id] = { x: Math.round(x), y: Math.round(y) };
  };

  /** Konumu olmayan düğümlere yer bulur — elle düzenlenmiş yerleşimi bozmaz. */
  StoryGraph.prototype.ensurePositions = function () {
    var self = this;
    var missing = Object.keys(this.story.nodes).filter(function (id) {
      return !self.positionOf(id);
    });
    if (missing.length === 0) return false;

    if (missing.length === Object.keys(this.story.nodes).length) {
      this.autoLayout();
      return true;
    }

    // Kısmi eksik: mevcut kutuların altına dizeriz.
    var maxY = 0;
    Object.keys(this.layout()).forEach(function (id) {
      var p = self.positionOf(id);
      if (p) maxY = Math.max(maxY, p.y);
    });

    missing.forEach(function (id, i) {
      self.setPosition(id, snap(i * (NODE_W + 60)), snap(maxY + NODE_H + 80));
    });
    return true;
  };

  /**
   * Ağaç yerleşimi: başlangıçtan itibaren derinlik = satır.
   * Bir düğüm birden çok yerden geliniyorsa en derin satıra konur; böylece
   * oklar hep aşağı doğru akar ve harita okunur kalır.
   */
  StoryGraph.prototype.autoLayout = function () {
    var nodes = this.story.nodes;
    var start = this.story.startNode;
    var depth = Object.create(null);

    if (nodes[start]) {
      var queue = [[start, 0]];
      var guard = 0;
      while (queue.length && guard++ < 10000) {
        var item = queue.shift();
        var id = item[0], d = item[1];
        if (depth[id] !== undefined && depth[id] >= d) continue;
        depth[id] = d;
        (nodes[id].choices || []).forEach(function (choice) {
          if (choice && choice.next && nodes[choice.next]) queue.push([choice.next, d + 1]);
        });
      }
    }

    // Ulaşılamayan düğümler en alta, ayrı bir sıraya.
    var maxDepth = 0;
    Object.keys(depth).forEach(function (id) { maxDepth = Math.max(maxDepth, depth[id]); });
    Object.keys(nodes).forEach(function (id) {
      if (depth[id] === undefined) depth[id] = maxDepth + 1;
    });

    var rows = Object.create(null);
    Object.keys(nodes).sort().forEach(function (id) {
      (rows[depth[id]] = rows[depth[id]] || []).push(id);
    });

    var self = this;
    var colGap = NODE_W + 70;
    var rowGap = NODE_H + 90;

    Object.keys(rows).forEach(function (d) {
      var ids = rows[d];
      var totalWidth = (ids.length - 1) * colGap;
      ids.forEach(function (id, i) {
        self.setPosition(id, snap(i * colGap - totalWidth / 2), snap(Number(d) * rowGap));
      });
    });
  };

  // --- Çizim ---------------------------------------------------------------

  StoryGraph.prototype.setStory = function (story) {
    this.story = story;
    this._nodeEls = Object.create(null);
    this.nodeLayer.textContent = '';
    this.ensurePositions();
  };

  StoryGraph.prototype.setSelected = function (id) {
    this.selectedId = id;
    this.render();
  };

  StoryGraph.prototype.setFilter = function (text) {
    this.filter = (text || '').trim().toLowerCase();
    this.render();
  };

  StoryGraph.prototype.render = function () {
    if (!this.story) return;
    this.ensurePositions();
    this._renderNodes();
    this._renderEdges();
    this._applyTransform();
  };

  StoryGraph.prototype._renderNodes = function () {
    var self = this;
    var story = this.story;
    var reachable = S.reachableNodes(story);

    var issues = S.validateStory(story);
    var errorNodes = new Set(
      issues.filter(function (i) { return i.level === 'error' && i.nodeId; })
            .map(function (i) { return i.nodeId; })
    );

    var ids = Object.keys(story.nodes);
    var live = Object.create(null);

    ids.forEach(function (id) {
      var node = story.nodes[id];
      var box = self._nodeEls[id];
      if (!box) {
        box = self._createNodeBox(id);
        self.nodeLayer.appendChild(box.root);
        self._nodeEls[id] = box;
      }
      live[id] = true;
      self._updateNodeBox(box, id, node, reachable.has(id), errorNodes.has(id));
    });

    // Silinen düğümlerin kutularını kaldır.
    Object.keys(this._nodeEls).forEach(function (id) {
      if (live[id]) return;
      self._nodeEls[id].root.remove();
      delete self._nodeEls[id];
    });
  };

  StoryGraph.prototype._createNodeBox = function (id) {
    var self = this;

    var root = document.createElement('div');
    root.className = 'gnode';
    root.dataset.nodeId = id;
    root.style.width = NODE_W + 'px';

    var head = document.createElement('div');
    head.className = 'gnode__head';

    var title = document.createElement('span');
    title.className = 'gnode__id';
    head.appendChild(title);

    var tags = document.createElement('span');
    tags.className = 'gnode__tags';
    head.appendChild(tags);

    var body = document.createElement('button');
    body.type = 'button';
    body.className = 'gnode__body';

    var text = document.createElement('span');
    text.className = 'gnode__text';
    body.appendChild(text);

    var audio = document.createElement('span');
    audio.className = 'gnode__audio';
    body.appendChild(audio);

    var ports = document.createElement('div');
    ports.className = 'gnode__ports';

    var portEls = S.SIDES.map(function (side, index) {
      var port = document.createElement('button');
      port.type = 'button';
      port.className = 'gport gport--' + side;
      port.dataset.portIndex = String(index);
      port.title = S.SIDE_LABELS[side] + ' seçenek — bağlamak için sürükleyin';
      ports.appendChild(port);
      return port;
    });

    root.appendChild(head);
    root.appendChild(body);
    root.appendChild(ports);

    // Kutuyu sürükle (başlıktan) — gövde tıklaması seçim yapar.
    head.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      e.stopPropagation();
      self._startNodeDrag(e, id);
    });

    // Gövdeden de sürüklenebilsin — yoksa gövdeye basınca tuval kayıyor.
    body.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      e.stopPropagation();
      self._startNodeDrag(e, id);
    });

    body.addEventListener('click', function (e) {
      e.stopPropagation();
      self._select(id);
    });

    portEls.forEach(function (port, index) {
      port.addEventListener('pointerdown', function (e) {
        if (e.button !== 0) return;
        e.stopPropagation();
        e.preventDefault();
        self._startConnectionDrag(e, id, index);
      });
    });

    return { root: root, title: title, tags: tags, body: body, text: text, audio: audio, ports: portEls, portsRow: ports };
  };

  StoryGraph.prototype._updateNodeBox = function (box, id, node, reachable, hasError) {
    var pos = this.positionOf(id);
    box.root.style.transform = 'translate(' + pos.x + 'px,' + pos.y + 'px)';
    box.root.dataset.nodeId = id;

    box.root.classList.toggle('is-selected', id === this.selectedId);
    box.root.classList.toggle('is-start', id === this.story.startNode);
    box.root.classList.toggle('is-ending', S.isEnding(node));
    box.root.classList.toggle('is-unreachable', !reachable);
    box.root.classList.toggle('has-error', hasError);
    box.root.classList.toggle('is-dimmed',
      !!this.filter && (id + ' ' + (node.text || '')).toLowerCase().indexOf(this.filter) === -1);

    box.title.textContent = id;

    box.tags.textContent = '';
    if (id === this.story.startNode) box.tags.appendChild(makeTag('BAŞLANGIÇ', 'tag--start'));
    if (S.isEnding(node)) box.tags.appendChild(makeTag('SON', 'tag--ending'));
    if (!reachable) box.tags.appendChild(makeTag('ULAŞILAMIYOR', ''));

    box.text.textContent = node.text ? node.text.slice(0, 110) : '(metin yok)';
    box.text.classList.toggle('is-empty', !node.text);

    box.audio.textContent = node.audio ? '♪ ' + node.audio : '♪ ses dosyası yok';
    box.audio.classList.toggle('is-empty', !node.audio);

    box.body.setAttribute('aria-label', id + ' sahnesini düzenle');

    var ending = S.isEnding(node);
    box.portsRow.hidden = ending;

    if (!ending) {
      var choices = node.choices || [];
      box.ports.forEach(function (port, index) {
        var choice = choices[index];
        var label = S.SIDE_LABELS[S.SIDES[index]];
        port.textContent = label + ': ' + ((choice && choice.text) ? choice.text.slice(0, 22) : '—');
        port.classList.toggle('is-unlinked', !choice || !choice.next);
      });
    }
  };

  function makeTag(text, className) {
    var span = document.createElement('span');
    span.className = 'tag ' + (className || '');
    span.textContent = text;
    return span;
  }

  StoryGraph.prototype._renderEdges = function () {
    var self = this;
    this.edgeLayer.textContent = '';

    Object.keys(this.story.nodes).forEach(function (id) {
      var node = self.story.nodes[id];
      if (S.isEnding(node)) return;

      (node.choices || []).forEach(function (choice, index) {
        if (!choice || !choice.next || !self.story.nodes[choice.next]) return;

        var from = self._portAnchor(id, index);
        var to = self._inletAnchor(choice.next);
        if (!from || !to) return;

        var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', edgePath(from, to));
        path.setAttribute('class', 'edge edge--' + S.SIDES[index] +
          (id === self.selectedId || choice.next === self.selectedId ? ' is-active' : ''));
        path.setAttribute('marker-end', 'url(#arrow)');
        self.edgeLayer.appendChild(path);
      });
    });
  };

  /** Çıkış portunun (kutunun altındaki sol/sağ yarı) orta noktası. */
  StoryGraph.prototype._portAnchor = function (id, index) {
    var pos = this.positionOf(id);
    if (!pos) return null;
    var quarter = NODE_W / 4;
    return { x: pos.x + (index === 0 ? quarter : NODE_W - quarter), y: pos.y + NODE_H };
  };

  /** Giriş noktası: kutunun üst kenarının ortası. */
  StoryGraph.prototype._inletAnchor = function (id) {
    var pos = this.positionOf(id);
    if (!pos) return null;
    return { x: pos.x + NODE_W / 2, y: pos.y };
  };

  function edgePath(from, to) {
    // Dikey kontrol noktaları: oklar hep aşağı çıkıp aşağı iner, geri dönen
    // bağlantılarda bile birbirine dolanmaz.
    var dy = Math.max(40, Math.abs(to.y - from.y) * 0.5);
    return 'M ' + from.x + ' ' + from.y +
           ' C ' + from.x + ' ' + (from.y + dy) +
           ', ' + to.x + ' ' + (to.y - dy) +
           ', ' + to.x + ' ' + to.y;
  }

  // --- Görünüm dönüşümü ----------------------------------------------------

  StoryGraph.prototype._applyTransform = function () {
    this.viewport.style.transform =
      'translate(' + this.pan.x + 'px,' + this.pan.y + 'px) scale(' + this.scale + ')';

    // Grid arka planı kaydırma/yakınlaştırma ile birlikte hareket etmeli.
    // Dört katman var (ince dikey, ince yatay, kalın dikey, kalın yatay), bu
    // yüzden dört ölçü veriyoruz — eksik verilirse liste başa sarıp karışıyor.
    var fine = GRID * this.scale;
    var coarse = fine * 5;
    this.container.style.backgroundSize =
      fine + 'px ' + fine + 'px, ' + fine + 'px ' + fine + 'px, ' +
      coarse + 'px ' + coarse + 'px, ' + coarse + 'px ' + coarse + 'px';
    this.container.style.backgroundPosition = this.pan.x + 'px ' + this.pan.y + 'px';
  };

  /** Ekran koordinatını grafik koordinatına çevirir. */
  StoryGraph.prototype._toGraph = function (clientX, clientY) {
    var rect = this.container.getBoundingClientRect();
    return {
      x: (clientX - rect.left - this.pan.x) / this.scale,
      y: (clientY - rect.top - this.pan.y) / this.scale
    };
  };

  StoryGraph.prototype.zoomBy = function (factor, clientX, clientY) {
    var before = this._toGraph(clientX, clientY);
    this.scale = clamp(this.scale * factor, MIN_SCALE, MAX_SCALE);
    var rect = this.container.getBoundingClientRect();
    this.pan.x = clientX - rect.left - before.x * this.scale;
    this.pan.y = clientY - rect.top - before.y * this.scale;
    this._applyTransform();
  };

  /** Tüm kutuları görünür kılacak şekilde kaydırma ve ölçeği ayarlar. */
  StoryGraph.prototype.fit = function () {
    var self = this;
    var ids = Object.keys(this.story.nodes);
    if (!ids.length) return;

    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    ids.forEach(function (id) {
      var p = self.positionOf(id);
      if (!p) return;
      minX = Math.min(minX, p.x);
      minY = Math.min(minY, p.y);
      maxX = Math.max(maxX, p.x + NODE_W);
      maxY = Math.max(maxY, p.y + NODE_H);
    });
    if (minX === Infinity) return;

    var rect = this.container.getBoundingClientRect();
    var pad = 60;
    var scale = Math.min(
      (rect.width - pad * 2) / Math.max(1, maxX - minX),
      (rect.height - pad * 2) / Math.max(1, maxY - minY)
    );
    this.scale = clamp(scale, MIN_SCALE, 1);
    this.pan.x = (rect.width - (maxX - minX) * this.scale) / 2 - minX * this.scale;
    this.pan.y = (rect.height - (maxY - minY) * this.scale) / 2 - minY * this.scale;
    this._applyTransform();
  };

  /** Bir kutuyu ekranın ortasına getirir (aramadan kullanılır). */
  StoryGraph.prototype.centerOn = function (id) {
    var pos = this.positionOf(id);
    if (!pos) return;
    var rect = this.container.getBoundingClientRect();
    this.pan.x = rect.width / 2 - (pos.x + NODE_W / 2) * this.scale;
    this.pan.y = rect.height / 2 - (pos.y + NODE_H / 2) * this.scale;
    this._applyTransform();
  };

  // --- Etkileşim -----------------------------------------------------------

  StoryGraph.prototype._bindViewportEvents = function () {
    var self = this;

    // Boşluğu sürükle → kaydır
    this.container.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.button !== 1) return;
      self._drag = {
        type: 'pan',
        startX: e.clientX,
        startY: e.clientY,
        panX: self.pan.x,
        panY: self.pan.y
      };
      self.container.classList.add('is-panning');
      self.container.setPointerCapture(e.pointerId);
    });

    this.container.addEventListener('pointermove', function (e) {
      if (!self._drag) return;

      if (self._drag.type === 'pan') {
        self.pan.x = self._drag.panX + (e.clientX - self._drag.startX);
        self.pan.y = self._drag.panY + (e.clientY - self._drag.startY);
        self._applyTransform();
        return;
      }

      if (self._drag.type === 'node') {
        var p = self._toGraph(e.clientX, e.clientY);
        self.setPosition(self._drag.id, p.x - self._drag.offsetX, p.y - self._drag.offsetY);
        var box = self._nodeEls[self._drag.id];
        var pos = self.positionOf(self._drag.id);
        box.root.style.transform = 'translate(' + pos.x + 'px,' + pos.y + 'px)';
        self._renderEdges();
        self._drag.moved = true;
        return;
      }

      if (self._drag.type === 'connect') {
        var to = self._toGraph(e.clientX, e.clientY);
        self.dragEdge.hidden = false;
        self.dragEdge.setAttribute('d', edgePath(self._drag.from, to));
        highlightDropTarget(self, e);
      }
    });

    this.container.addEventListener('pointerup', function (e) {
      if (!self._drag) return;
      var drag = self._drag;
      self._drag = null;
      self.container.classList.remove('is-panning');
      try { self.container.releasePointerCapture(e.pointerId); } catch (err) { /* yoksay */ }

      if (drag.type === 'node') {
        // Bırakınca gride otur — harita kendiliğinden hizalı kalsın.
        var pos = self.positionOf(drag.id);
        self.setPosition(drag.id, snap(pos.x), snap(pos.y));
        self.render();
        if (drag.moved && self.cb.onMove) self.cb.onMove();
        return;
      }

      if (drag.type === 'connect') {
        self.dragEdge.hidden = true;
        clearDropHighlight(self);
        self._finishConnection(drag, e);
      }
    });

    this.container.addEventListener('pointercancel', function () {
      self._drag = null;
      self.dragEdge.hidden = true;
      self.container.classList.remove('is-panning');
      clearDropHighlight(self);
    });

    this.container.addEventListener('wheel', function (e) {
      e.preventDefault();
      self.zoomBy(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX, e.clientY);
    }, { passive: false });

    // Boşluğa çift tıkla → o noktada yeni sahne
    this.container.addEventListener('dblclick', function (e) {
      if (e.target.closest('.gnode')) return;
      var p = self._toGraph(e.clientX, e.clientY);
      if (self.cb.onCreateAt) self.cb.onCreateAt(snap(p.x - NODE_W / 2), snap(p.y - NODE_H / 2));
    });
  };

  StoryGraph.prototype._startNodeDrag = function (e, id) {
    var p = this._toGraph(e.clientX, e.clientY);
    var pos = this.positionOf(id);
    this._drag = {
      type: 'node',
      id: id,
      offsetX: p.x - pos.x,
      offsetY: p.y - pos.y,
      moved: false
    };
    this.container.setPointerCapture(e.pointerId);
    this._select(id);
  };

  StoryGraph.prototype._startConnectionDrag = function (e, id, index) {
    this._drag = {
      type: 'connect',
      fromId: id,
      index: index,
      from: this._portAnchor(id, index)
    };
    this.container.setPointerCapture(e.pointerId);
    this.container.classList.add('is-connecting');
  };

  StoryGraph.prototype._finishConnection = function (drag, e) {
    this.container.classList.remove('is-connecting');

    var target = dropTargetAt(e.clientX, e.clientY);

    if (target && target !== drag.fromId) {
      if (this.cb.onConnect) this.cb.onConnect(drag.fromId, drag.index, target);
      return;
    }
    if (target === drag.fromId) return; // kendine bağlanma denemesi: yoksay

    // Boşluğa bırakıldı → oraya yeni sahne kur ve bağla.
    if (this.cb.onCreateFrom) {
      var p = this._toGraph(e.clientX, e.clientY);
      this.cb.onCreateFrom(drag.fromId, drag.index, snap(p.x - NODE_W / 2), snap(p.y));
    }
  };

  StoryGraph.prototype._select = function (id) {
    this.selectedId = id;
    if (this.cb.onSelect) this.cb.onSelect(id);
  };

  function dropTargetAt(clientX, clientY) {
    var el = document.elementFromPoint(clientX, clientY);
    var box = el && el.closest ? el.closest('.gnode') : null;
    return box ? box.dataset.nodeId : null;
  }

  function highlightDropTarget(graph, e) {
    clearDropHighlight(graph);
    var fromId = graph._drag ? graph._drag.fromId : null;
    var id = dropTargetAt(e.clientX, e.clientY);
    if (id && id !== fromId && graph._nodeEls[id]) {
      graph._nodeEls[id].root.classList.add('is-drop-target');
      graph._highlighted = id;
    }
  }

  function clearDropHighlight(graph) {
    if (graph._highlighted && graph._nodeEls[graph._highlighted]) {
      graph._nodeEls[graph._highlighted].root.classList.remove('is-drop-target');
    }
    graph._highlighted = null;
  }

  function snap(value) {
    return Math.round(value / GRID) * GRID;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  StoryGraph.GRID = GRID;
  StoryGraph.NODE_W = NODE_W;
  StoryGraph.NODE_H = NODE_H;

  global.StoryGraph = StoryGraph;
})(window);

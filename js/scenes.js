/**
 * Sahne çizimleri — hikayedeki mekanlar ve karakterler, kodla üretilen SVG.
 *
 * Hikaye düğümündeki iki isteğe bağlı alanı okur:
 *   scene    mekan   (ev, pazar, koy, ahir, ruya, agac, orman, mahzen, arazi, makine, gelecek, kapak)
 *   speaker  konuşan (anne, mira, zep, yabanci, lyra, kadin, adam)
 *
 * Tamamen süstür: ekran okuyucudan gizlidir, olmasa da oyun aynen çalışır.
 * Tuval 1600x900; telefonda yanlar kırpıldığı için önemli şeyler x=580..1020 arasında durur.
 *
 * Global: `window.StoryScenes`
 */
(function (global) {
  'use strict';

  // --- Çizim yardımcıları ----------------------------------------------------

  /** Aynı tohum hep aynı çizimi verir: sahne her açılışta aynı görünsün. */
  function random(seed) {
    var s = seed;
    return function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
  }

  function rect(x, y, w, h, fill, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" ' + (extra || '') + '/>';
  }
  function path(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '" ' + (extra || '') + '/>'; }
  function line(d, color, width, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round" ' + (extra || '') + '/>';
  }
  function circle(x, y, r, fill, extra) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" ' + (extra || '') + '/>';
  }
  function layer(name, content) { return '<g class="layer-' + name + '">' + content + '</g>'; }

  function sky(id, stops) {
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + stops.map(function (c, i) {
      return '<stop offset="' + (i / (stops.length - 1)) + '" stop-color="' + c + '"/>';
    }).join('') + '</linearGradient></defs>' + rect(-60, -60, 1720, 1020, 'url(#' + id + ')');
  }

  function glow(id, x, y, r, color, opacity, cls) {
    return '<defs><radialGradient id="' + id + '"><stop offset="0" stop-color="' + color + '" stop-opacity="' + opacity +
      '"/><stop offset="1" stop-color="' + color + '" stop-opacity="0"/></radialGradient></defs>' +
      circle(x, y, r, 'url(#' + id + ')', cls ? 'class="' + cls + '"' : '');
  }

  function hills(y, height, color, seed) {
    var r = random(seed), d = 'M-60 960L-60 ' + y, x = -60;
    while (x < 1660) {
      var w = 160 + r() * 200;
      d += 'q' + (w / 2) + ' ' + (-height * (0.5 + r())) + ' ' + w + ' 0';
      x += w;
    }
    return path(d + 'L' + x + ' 960Z', color);
  }

  function stars(count, seed, color) {
    var r = random(seed), out = '';
    for (var i = 0; i < count; i++) {
      out += circle((r() * 1600).toFixed(0), (r() * 480).toFixed(0), (1 + r() * 2.2).toFixed(1), color, 'opacity="' + (0.35 + r() * 0.6).toFixed(2) + '"');
    }
    return out;
  }

  /** Ekranın üstünden taşan orman gövdesi; kökte genişler, birkaç çıplak dalı vardır. */
  function trunk(x, w, color, r, base) {
    var b = base || 860, lean = (r() - 0.5) * 50, out;
    out = path('M' + (x - w) + ' ' + b + 'Q' + (x - w * 0.5) + ' ' + (b - 60) + ' ' + (x - w * 0.45) + ' ' + (b - 260) +
      'L' + (x - w * 0.3 + lean) + ' -30H' + (x + w * 0.3 + lean) + 'L' + (x + w * 0.45) + ' ' + (b - 260) +
      'Q' + (x + w * 0.5) + ' ' + (b - 60) + ' ' + (x + w * 1.1) + ' ' + b + 'Z', color);
    for (var i = 0; i < 3; i++) {
      var y = 90 + r() * 330, dir = r() > 0.5 ? 1 : -1, len = 60 + r() * 90;
      out += line('M' + (x + lean * 0.5) + ' ' + y + 'q' + (dir * len * 0.5) + ' ' + (-len * 0.2) + ' ' + (dir * len) + ' ' + (-len * 0.8) +
        'M' + (x + lean * 0.5 + dir * len * 0.55) + ' ' + (y - len * 0.3) + 'q' + (dir * 30) + ' 4 ' + (dir * 52) + ' -14', color, Math.max(3, w * 0.12));
    }
    return out;
  }

  function trunks(xs, w, color, seed, base) {
    var r = random(seed);
    return xs.map(function (x) { return trunk(x, w * (0.8 + r() * 0.5), color, r, base); }).join('');
  }

  function grass(y, color, seed) {
    var r = random(seed), d = 'M-60 960V' + y;
    for (var x = -60; x < 1660; x += 13) d += 'l5 ' + (-10 - r() * 26).toFixed(0) + 'l8 ' + (8 + r() * 14).toFixed(0) + 'L' + (x + 13) + ' ' + y;
    return path(d + 'V960Z', color);
  }

  function crow(x, y, size, color) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + size + ')">' +
      path('M0 0C6-26 24-40 44-40C50-52 66-54 73-44L90-38L73-34C72-14 52 2 26 4L-34 22Z', color) +
      line('M22 3V18M34 1V18', color, 3) + circle(66, -44, 2.6, '#ffd400') + '</g>';
  }

  /** Köyün dışındaki taş kemer. (x, y) = açıklığın alt ortası. */
  function arch(x, y, light, dark) {
    var out = '', i, a, r = random(41);
    for (i = 0; i < 6; i++) {
      var h = 46;
      [-1, 1].forEach(function (side) {
        var w = 62 + r() * 10;
        out += rect(side < 0 ? x - 122 - w : x + 122, y - (i + 1) * h, w, h - 4, r() > 0.45 ? light : dark, 'rx="5"');
      });
    }
    for (i = 0; i < 11; i++) {
      a = 180 + i * (180 / 11) + 1.2;
      var b = a + 180 / 11 - 2.4, top = y - 276, inR = 122, outR = 190 + r() * 9;
      var p = function (deg, rad) {
        return (x + Math.cos(deg * Math.PI / 180) * rad).toFixed(1) + ' ' + (top + Math.sin(deg * Math.PI / 180) * rad).toFixed(1);
      };
      out += path('M' + p(a, inR) + 'L' + p(a, outR) + 'L' + p(b, outR) + 'L' + p(b, inR) + 'Z', i === 5 ? light : (r() > 0.45 ? light : dark));
    }
    return out;
  }

  /** Zep'in zaman makinesi: metal küre, açık kapaktan sızan ışık. */
  function sphere(id, x, y, r) {
    return '<defs><radialGradient id="' + id + '" cx=".34" cy=".26" r=".85"><stop offset="0" stop-color="#e9f1f2"/><stop offset=".3" stop-color="#8fa5ab"/>' +
      '<stop offset=".72" stop-color="#3c5058"/><stop offset="1" stop-color="#16232a"/></radialGradient></defs>' +
      '<ellipse cx="' + x + '" cy="' + (y + r * 0.97) + '" rx="' + r * 1.15 + '" ry="' + r * 0.16 + '" fill="#000" opacity=".45"/>' +
      '<g transform="translate(' + x + ' ' + y + ') scale(' + r / 100 + ')">' + circle(0, 0, 100, 'url(#' + id + ')') +
      line('M-97-22C-50-2 50-2 97-22M-92 40C-46 62 46 62 92 40M-34-94C-58-40-58 40-34 94', '#13212a', 2.2, 'opacity=".75"') +
      path('M-22-52C4-60 40-56 58-44C66-10 64 26 52 52C30 62 0 62-20 56C-32 22-32-20-22-52Z', '#ff8a3c') +
      path('M-12-42C8-49 36-46 50-37C56-8 54 20 45 43C27 51 4 51-12 46C-21 18-21-16-12-42Z', '#ffd08a') +
      path('M-6 48C-8 20 0 6 16 6C32 6 40 20 38 47C24 51 8 51-6 48Z', '#7a2e12') +
      path('M-22-52C-14-84 40-88 58-44C40-56 4-60-22-52Z', '#b9c8cc') +
      [[-78, -8], [-74, 22], [-60, 58], [82, 6], [76, 34], [-62, -52]].map(function (p) { return circle(p[0], p[1], 3, '#dfe9ea'); }).join('') + '</g>';
  }

  function house(x, y, w, h, wall, roof, lit) {
    return rect(x, y - h, w, h, wall) + path('M' + (x - 22) + ' ' + (y - h + 4) + 'L' + (x + w / 2) + ' ' + (y - h - w * 0.62) + 'L' + (x + w + 22) + ' ' + (y - h + 4) + 'Z', roof) +
      line('M' + (x + 4) + ' ' + (y - h * 0.55) + 'H' + (x + w - 4) + 'M' + (x + w / 2) + ' ' + (y - h) + 'V' + (y - h * 0.55), roof, 7, 'stroke-linecap="butt"') +
      rect(x + w * 0.16, y - h * 0.9, w * 0.2, h * 0.24, lit) + rect(x + w * 0.62, y - h * 0.42, w * 0.24, h * 0.42, roof);
  }

  function bricks(light, seed) {
    var r = random(seed), out = '';
    for (var row = 0; row < 14; row++) {
      for (var x = (row % 2 ? -90 : -30); x < 1640; x += 128) {
        if (r() > 0.42) out += rect(x + 3, row * 62 + 3, 122, 56, light, 'rx="7" opacity="' + (0.25 + r() * 0.6).toFixed(2) + '"');
      }
    }
    return out;
  }

  // --- Mekanlar --------------------------------------------------------------

  var SCENES = {
    kapak: function () {
      return sky('kp', ['#06151f', '#0d3440', '#2d6a62', '#d99a4e']) + stars(80, 7, '#fff3cf') +
        glow('kpg', 800, 470, 430, '#ffd98a', 0.75) + circle(800, 500, 108, '#ffe9b5') +
        layer('back', hills(745, 60, '#14444a', 3) + trunks([90, 250, 400, 1190, 1340, 1500], 38, '#0f363e', 5)) +
        path('M690 960C740 870 770 820 780 756H822C838 820 872 870 930 960Z', '#e0a65c', 'opacity=".55"') +
        arch(800, 790, '#5d8280', '#42686a') + hills(800, 26, '#0b2c33', 17) + crow(838, 318, 1.05, '#050d12') +
        glow('kps', 940, 722, 200, '#ff8a3c', 0.55, 'breathe') + sphere('kpk', 934, 728, 74) +
        layer('front', trunks([-10, 330, 1290, 1610], 76, '#071c24', 11, 930) + grass(850, '#04121a', 9));
    },

    ev: function () {
      var pot = rect(676, 560, 248, 250, '#5b3420') + rect(650, 540, 300, 34, '#7b4a2c', 'rx="6"') + path('M704 810V690Q704 618 800 618Q896 618 896 690V810Z', '#1c0d08') +
        glow('evf', 800, 770, 150, '#ff9a3c', 0.95, 'breathe') + path('M762 806C748 770 782 758 780 724C808 742 806 762 818 748C842 772 846 790 836 806Z', '#ffc34d') +
        path('M736 470H864V500Q864 545 800 545Q736 545 736 500Z', '#22272b') + rect(726, 458, 148, 16, '#39424a', 'rx="8"') + line('M738 460Q800 380 862 460', '#39424a', 6);
      return sky('ev', ['#4a2a1c', '#7d4a2a', '#5a331f']) +
        [0, 1, 2, 3, 4].map(function (i) { return rect(-40 + i * 400, -20, 46, 900, '#38200f'); }).join('') + rect(-60, 60, 1720, 44, '#2c180b') +
        rect(420, 150, 250, 290, '#2c180b', 'rx="6"') + rect(438, 168, 214, 254, '#ffe7a6') + path('M438 422V350Q500 300 560 344T652 330V422Z', '#8fb06a') +
        line('M545 168V422M438 290H652', '#2c180b', 13, 'stroke-linecap="butt"') + path('M438 168H652L1180 900H640Z', '#ffe7a6', 'opacity=".16"') +
        rect(960, 250, 290, 18, '#2c180b') + [980, 1040, 1100, 1165].map(function (x, i) { return rect(x, 250 - 52 - (i % 2) * 14, 40, 52 + (i % 2) * 14, ['#b8552c', '#d9a441', '#6f8a5a', '#b8552c'][i], 'rx="8"'); }).join('') +
        [1000, 1062, 1130, 1200].map(function (x, i) { return line('M' + x + ' 270V' + (310 + i % 2 * 16), '#2c180b', 3) + path('M' + (x - 14) + ' ' + (308 + i % 2 * 16) + 'h28l-6 46h-16Z', '#7f9358'); }).join('') +
        line('M786 440q-26-40 0-76t0-84M822 440q26-44 0-80t4-70', '#fff0d0', 9, 'opacity=".4" class="drift"') + pot +
        layer('front', rect(-60, 812, 1720, 150, '#2a160b') + rect(-60, 800, 1720, 22, '#8a5530') + path('M1050 800Q1050 752 1120 752T1190 800Z', '#c98a4b') + path('M470 772H590L574 800H486Z', '#d8c7a4'));
    },

    pazar: function () {
      function stall(x, w, a, b) {
        var n = 6, s = w / n, out = rect(x + 10, 470, 14, 330, '#3f2415') + rect(x + w - 24, 470, 14, 330, '#3f2415');
        for (var i = 0; i < n; i++) out += path('M' + (x + i * s) + ' 420H' + (x + (i + 1) * s) + 'L' + (x + (i + 1) * s) + ' 500a' + s / 2 + ' ' + s / 2.4 + ' 0 0 1-' + s + ' 0Z', i % 2 ? a : b);
        return out + rect(x - 8, 410, w + 16, 16, '#3f2415', 'rx="6"') + rect(x, 660, w, 150, '#6b3f22') + rect(x - 10, 646, w + 20, 22, '#8e5a34', 'rx="4"');
      }
      var goods = '', r = random(77), colors = ['#d9552b', '#e6a532', '#8fa04a', '#b03a2e', '#f0d28a'];
      [[190, 330], [640, 320], [1090, 330]].forEach(function (p) {
        for (var i = 0; i < 9; i++) goods += circle(p[0] + 18 + i * (p[1] - 36) / 8, 632 - (i % 2) * 15, 19, colors[Math.floor(r() * 5)]);
      });
      return sky('pz', ['#5f8d99', '#a9c0ae', '#ecd4a0']) + circle(1010, 170, 58, '#fff1c4') +
        layer('back', [[60, 210], [300, 170], [500, 220], [760, 180], [980, 230], [1240, 190], [1460, 200]].map(function (h, i) { return house(h[0], 640, h[1], 190 + (i % 3) * 36, ['#cbb189', '#bfa077', '#d8c39c'][i % 3], '#7c4530', '#4a3322'); }).join('')) +
        rect(-60, 640, 1720, 320, '#8b6a47') + stall(170, 370, '#efe0bd', '#b5432a') + stall(620, 360, '#efe0bd', '#1f6a70') + stall(1070, 370, '#efe0bd', '#c98a24') + goods +
        layer('front', path('M-60 830Q300 800 800 826T1660 818V960H-60Z', '#5e4329') + path('M520 868q90-20 180 0q-90 22-180 0M900 846q60-12 130 0q-70 16-130 0', '#8fa9a4', 'opacity=".7"'));
    },

    koy: function () {
      return sky('ky', ['#08131f', '#15303f', '#36586a']) + stars(110, 21, '#eaf3ff') + glow('kyg', 700, 210, 230, '#dfeeff', 0.5) + circle(700, 200, 66, '#eef5ff') + circle(728, 184, 58, '#1a3543') +
        layer('back', hills(610, 110, '#13303d', 14) + [[20, 170], [230, 200], [470, 170], [1010, 190], [1240, 180], [1450, 210]].map(function (h, i) { return house(h[0], 700, h[1], 160 + (i % 3) * 30, '#1d3b48', '#0d212c', i % 2 ? '#ffc766' : '#0b1a22'); }).join('')) +
        rect(-60, 696, 1720, 260, '#102631') + path('M730 700H850L1040 960H520Z', '#24495a') +
        house(590, 760, 190, 210, '#25495a', '#0a1a23', '#ffc766') + house(880, 780, 230, 240, '#25495a', '#0a1a23', '#0b1a22') + glow('kyw', 640, 580, 120, '#ffc766', 0.45) +
        layer('front', trunks([120, 1530], 60, '#050f16', 31, 930) + grass(866, '#050f16', 13));
    },

    ahir: function () {
      var hay = path('M880 830Q900 640 1060 620T1310 700T1420 830Z', '#d9a441') + line('M930 790l60-110M1010 810l40-160M1100 800l20-150M1190 800l-30-140M1270 806l-40-110M960 730l110 40M1130 700l110 50', '#f3cf7a', 5) + line('M970 770l70-70M1070 760l10-100M1230 780l-60-60', '#a87425', 5);
      var cow = '<g transform="translate(470 520)">' + path('M30 66Q60 34 160 42T330 50Q356 60 356 110V290H322V200Q250 226 168 204L160 290H124L112 196Q74 186 58 150L18 168Q-16 158-20 132L-6 84Q10 66 30 66Z', '#f0e4cf') +
        path('M150 42Q230 40 236 84T180 148Q128 130 150 42ZM300 48Q356 56 356 110V150Q300 150 296 104Z', '#5a3421') + path('M-20 132L-14 108L20 122L18 168Q-16 158-20 132Z', '#d99a86') + path('M30 66Q14 36-10 34Q-2 60 10 78ZM52 58Q70 34 92 40Q80 66 60 78Z', '#5a3421') + circle(18, 98, 5, '#20110a') + line('M356 80Q384 130 370 200', '#5a3421', 7) + '</g>';
      return sky('ah', ['#2b180d', '#4b2b17', '#6b4022']) +
        Array.apply(null, Array(17)).map(function (_, i) { return rect(-40 + i * 100, -20, 94, 860, i % 2 ? '#56321b' : '#4c2b17'); }).join('') +
        rect(690, 170, 230, 230, '#22120a') + rect(706, 186, 198, 198, '#ffe3a0') + line('M805 186V384M706 285H904', '#22120a', 13, 'stroke-linecap="butt"') + path('M706 186H904L1330 900H560Z', '#ffe3a0', 'opacity=".17"') +
        line('M-40 120H1640M340-20L560 120M1260-20L1040 120', '#22120a', 38, 'stroke-linecap="butt"') + rect(380, 100, 40, 740, '#22120a') + rect(1180, 100, 40, 740, '#22120a') +
        cow + hay + layer('front', rect(-60, 806, 1720, 160, '#2b180d') + line('M380 812l90 10M520 818l110-14M700 822l70-16M840 816l110 12M1140 822l120-10M1300 812l90 12M240 822l90-14', '#d9a441', 6));
    },

    ruya: function () {
      return sky('ry', ['#12060f', '#3f1026', '#8c2b2f', '#d0683a']) + glow('ryg', 800, 520, 470, '#ff9a5c', 0.6, 'breathe') +
        layer('back', trunks([60, 210, 350, 480, 1120, 1260, 1400, 1550], 34, '#5b1a2c', 51)) + sphere('ryk', 800, 640, 112) +
        '<g class="drift">' + path('M-60 700Q200 640 480 700T1000 690T1660 700V800H-60Z', '#e08a62', 'opacity=".3"') + '</g>' + arch(800, 780, '#4e1c30', '#3b1326') +
        crow(842, 306, 1.35, '#0c0409') + crow(480, 250, 0.8, '#0c0409') + crow(1090, 190, 0.7, '#0c0409') + crow(620, 130, 0.55, '#0c0409') +
        layer('front', trunks([-10, 300, 1310, 1610], 84, '#1c0814', 57, 930) + grass(850, '#12040c', 53));
    },

    agac: function () {
      var vein = 'M800 850C790 760 822 700 800 620S786 500 806 420M800 640C850 590 862 540 850 470M800 700C748 650 738 590 752 520M806 460C830 400 850 340 900 300M790 520C770 440 740 380 690 330';
      return sky('ag', ['#04141a', '#0a3034', '#145048']) + stars(40, 61, '#d8fff0') + glow('agg', 800, 560, 440, '#5fe0b0', 0.5, 'breathe') +
        layer('back', trunks([40, 190, 330, 450, 1150, 1280, 1420, 1560], 34, '#0c3a3c', 63)) +
        path('M520 870C620 830 660 760 664 640C668 520 640 430 560 330C500 260 400 220 300 210L310 180C430 180 540 210 610 270C590 180 560 100 500-30H580C630 60 670 140 690 230C712 140 720 60 716-40H800C804 60 806 150 820 230C850 150 890 70 960-30H1040C970 80 930 170 912 262C980 200 1100 160 1240 170L1246 200C1130 210 1040 250 990 320C940 420 930 520 936 640C942 760 990 830 1090 870Z', '#10292b') +
        path('M664 640C668 520 640 430 560 330C640 390 700 470 706 610C712 740 660 830 520 870C620 830 660 760 664 640Z', '#1d4845') +
        line(vein, '#5fe0b0', 13, 'opacity=".35" class="breathe"') + line(vein, '#c9ffe6', 4, 'class="breathe"') +
        path('M690 760Q720 730 760 762T850 756T930 770L960 850H650Z', '#2f6a45') +
        layer('front', trunks([110, 1490], 78, '#04161a', 67, 930) + grass(850, '#031014', 69));
    },

    orman: function () {
      return sky('or', ['#071c26', '#12434d', '#3f7f78']) + glow('org', 800, 330, 460, '#d6fff0', 0.55) + circle(800, 260, 74, '#effff6') +
        layer('back', trunks([30, 150, 270, 400, 520, 640, 960, 1080, 1200, 1330, 1450, 1570], 26, '#2a6365', 71)) +
        path('M760 250L520 860H700ZM810 250L860 860H1060Z', '#d6fff0', 'opacity=".12"') + hills(760, 50, '#174a4f', 73) +
        trunks([90, 330, 560, 1050, 1270, 1500], 44, '#123c44', 79) + '<g class="drift">' + path('M-60 730Q240 680 520 730T1080 720T1660 730V800H-60Z', '#a8dccf', 'opacity=".22"') + '</g>' +
        layer('front', trunks([-10, 420, 1190, 1610], 80, '#061a21', 83, 930) + grass(846, '#04131a', 87));
    },

    mahzen: function () {
      function chain(x, y, n) { var o = ''; for (var i = 0; i < n; i++) o += '<ellipse cx="' + x + '" cy="' + (y + i * 25) + '" rx="' + (i % 2 ? 4 : 10) + '" ry="16" fill="none" stroke="#93a3ab" stroke-width="5"/>'; return o + '<circle cx="' + x + '" cy="' + (y + n * 25 + 16) + '" r="25" fill="none" stroke="#93a3ab" stroke-width="10"/>'; }
      function torch(id, x) { return glow(id, x, 330, 270, '#ff9a3c', 0.62, 'breathe') + path('M' + (x - 15) + ' 372H' + (x + 15) + 'L' + (x + 7) + ' 500H' + (x - 7) + 'Z', '#5a3421') + path('M' + (x - 22) + ' 366C' + (x - 38) + ' 326 ' + (x - 4) + ' 312 ' + (x - 6) + ' 268C' + (x + 26) + ' 294 ' + (x + 36) + ' 332 ' + (x + 20) + ' 366Z', '#ffc34d') + rect(x - 24, 362, 48, 14, '#1b2126', 'rx="4"'); }
      return sky('mz', ['#0d1418', '#1b272d', '#141c21']) + bricks('#33444c', 91) +
        path('M690 330V210Q690 110 800 110T910 210V330Z', '#0a1013') + path('M706 320V212Q706 126 800 126T894 212V320Z', '#7fb0c4') + line('M738 130V322M779 122V322M821 122V322M862 130V322', '#0a1013', 14, 'stroke-linecap="butt"') +
        path('M706 320H894L1180 860H540Z', '#7fb0c4', 'opacity=".12"') + torch('mzt', 500) + torch('mzu', 1100) + chain(612, 0, 13) + chain(988, 0, 11) + chain(300, 0, 15) + chain(1310, 0, 12) +
        layer('front', rect(-60, 812, 1720, 150, '#0a1013') + path('M-60 812Q300 796 800 808T1660 806V830H-60Z', '#27343a') + line('M430 836l70-10M560 842l60-14M980 840l80-12M1120 834l60 8', '#b98a3a', 5));
    },

    arazi: function () {
      return sky('ar', ['#3d8fa3', '#8fc7bd', '#f6e6b0']) + glow('arg', 560, 220, 300, '#fff6d0', 0.9) + circle(560, 210, 62, '#fffbe6') +
        '<g class="drift">' + path('M900 200q30-50 90-36q40-50 100-10q60-10 70 46ZM250 300q24-40 70-28q34-38 80-6q50-6 56 34Z', '#ffffff', 'opacity=".8"') + '</g>' +
        layer('back', hills(560, 130, '#7fb09a', 101) + hills(630, 90, '#5b9779', 103)) +
        [140, 210, 290, 380, 1180, 1270, 1350, 1450].map(function (x, i) { var h = 190 + (i * 53) % 90; return path('M' + x + ' ' + (690 - h) + 'l44 ' + h * 0.42 + 'h-20l36 ' + h * 0.36 + 'h-24l34 ' + h * 0.3 + 'H' + (x - 70) + 'l34-' + h * 0.3 + 'h-24l36-' + h * 0.36 + 'h-20Z', i % 2 ? '#2d6b57' : '#24594b'); }).join('') +
        hills(700, 40, '#87b15a', 105) + sphere('ark', 990, 640, 138) + glow('ars', 1010, 640, 230, '#ffb35c', 0.35, 'breathe') + layer('front', grass(830, '#3f7a3c', 107) + grass(872, '#285a30', 109));
    },

    makine: function () {
      var r = random(113), streaks = '', dials = '', i;
      for (i = 0; i < 46; i++) { var a = r() * 6.283, d1 = 40 + r() * 170, d2 = d1 + 26 + r() * 80; streaks += line('M' + (800 + Math.cos(a) * d1).toFixed(0) + ' ' + (350 + Math.sin(a) * d1).toFixed(0) + 'L' + (800 + Math.cos(a) * d2).toFixed(0) + ' ' + (350 + Math.sin(a) * d2).toFixed(0), ['#fff', '#8ff0ff', '#ffc27a'][i % 3], 2 + r() * 3, 'opacity=".85"'); }
      [[330, 300, 58], [450, 480, 40], [260, 500, 46], [1270, 300, 58], [1150, 480, 40], [1340, 500, 46]].forEach(function (d, k) { dials += circle(d[0], d[1], d[2] + 9, '#c98a4b') + circle(d[0], d[1], d[2], '#f4ead0') + line('M' + d[0] + ' ' + d[1] + 'l' + Math.cos(k * 1.3 - 2) * d[2] * 0.7 + ' ' + Math.sin(k * 1.3 - 2) * d[2] * 0.7, '#b5321f', 6) + circle(d[0], d[1], 6, '#22323a'); });
      return sky('mk', ['#1a2a32', '#334a54', '#1a2a32']) + line('M100-20Q220 420 100 920M1500-20Q1380 420 1500 920M560-20Q520 420 560 920M1040-20Q1080 420 1040 920', '#0f1b21', 7) +
        '<clipPath id="mkc"><circle cx="800" cy="350" r="232"/></clipPath>' + circle(800, 350, 276, '#c98a4b') + circle(800, 350, 258, '#6b4426') + circle(800, 350, 232, '#071225') + glow('mkg', 800, 350, 232, '#4fd8ff', 0.75, 'breathe') + '<g clip-path="url(#mkc)">' + streaks + '</g>' + circle(800, 350, 26, '#eafcff') +
        Array.apply(null, Array(12)).map(function (_, k) { return circle((800 + Math.cos(k * 0.5236) * 267).toFixed(1), (350 + Math.sin(k * 0.5236) * 267).toFixed(1), 8, '#f0c48a'); }).join('') + dials +
        layer('front', path('M-60 960V760Q400 690 800 690T1660 760V960Z', '#22323a') + path('M-60 760Q400 690 800 690T1660 760V782Q1200 712 800 712T-60 782Z', '#c98a4b') +
          [500, 570, 640, 960, 1030, 1100].map(function (x, k) { return circle(x, 780, 17, ['#e5482d', '#ffd400', '#4fd8ff'][k % 3]); }).join('') + line('M760 800L740 700M840 800L866 706', '#93a3ab', 11) + circle(740, 694, 19, '#e5482d') + circle(866, 700, 19, '#ffd400'));
    },

    gelecek: function () {
      var r = random(127), far = '', near = '';
      function tower(x, w, h, base, color) {
        return path('M' + x + ' ' + base + 'V' + (base - h) + 'l' + w * 0.22 + ' ' + (18 + r() * 30) + 'l' + w * 0.16 + ' -' + (30 + r() * 34) + 'l' + w * 0.24 + ' ' + (50 + r() * 40) + 'l' + w * 0.18 + ' -30L' + (x + w) + ' ' + (base - h + 70 + r() * 50) + 'V' + base + 'Z', color);
      }
      for (var x = -20; x < 1620; x += 92) far += tower(x, 74 + r() * 26, 170 + r() * 250, 720, '#3d3a3f');
      [[60, 150, 430], [270, 120, 300], [450, 140, 390], [1030, 150, 440], [1230, 120, 290], [1400, 160, 400]].forEach(function (t) {
        near += tower(t[0], t[1], t[2], 800, '#1f1e23');
        for (var i = 0; i < 9; i++) near += rect((t[0] + 18 + (i % 3) * t[1] * 0.28).toFixed(0), 560 + Math.floor(i / 3) * 60, 17, 28, i === 4 ? '#c4532a' : '#121116');
      });
      return sky('gl', ['#111015', '#34282b', '#7a4030', '#b9683a']) + glow('glg', 800, 640, 460, '#ff8a4a', 0.45) + layer('back', far) +
        '<g class="drift">' + path('M-80 150Q60 40 240 110Q360 10 540 96Q700 0 860 92Q1040 10 1180 100Q1340 20 1480 110Q1620 60 1700 150V-60H-80Z', '#0c0b0f') + path('M-80 250Q100 170 300 220T700 200T1100 230T1700 210V60H-80Z', '#0c0b0f', 'opacity=".55"') + '</g>' + near +
        line('M620 800L700 520M700 520L830 470M700 520L640 440', '#1f1e23', 15) + layer('front', path('M-60 960V810l120-30 90 24 150-44 130 40 170-22 120 28 160-30 140 26 130-38 150 40 160-30 200 40V960Z', '#0c0b0f') + line('M540 806l30-60M1010 812l-20-76M1000 770l40-14', '#0c0b0f', 9));
    }
  };

  // --- Karakterler -----------------------------------------------------------
  // Belden yukarısı görünür. (0,0) = gövdenin alt ortası, baş yaklaşık y=-470.

  var SKIN = '#e9b48c';
  function head(skin) { return rect(-24, -420, 48, 60, skin, 'rx="14"') + '<ellipse cx="0" cy="-470" rx="54" ry="66" fill="' + skin + '"/>'; }
  function face(brow) {
    return circle(-20, -470, 5.5, '#20110a') + circle(22, -470, 5.5, '#20110a') + line('M-31-488l20-' + (brow ? -3 : 4) + 'M33-488l-20-' + (brow ? -3 : 4), '#3a2014', 5) + line('M-10-436q11 6 22 0', '#8f4a35', 4.5);
  }

  var FIGURES = {
    mira: {
      name: 'Mira',
      draw: function () {
        return path('M-160 40C-158-150-140-300-66-372H66C140-300 158-150 160 40Z', '#b5321f') + path('M-34-372L0-300L34-372L52 40H-52Z', '#f0dfba') + path('M-52 40L-40-150H40L52 40Z', '#28595c') +
          path('M-92-440C-104-570-40-600 0-600S104-570 92-440C96-384 62-352 0-344C-62-352-96-384-92-440Z', '#8c2416') + path('M-62-420C-78-530-40-566 0-566S78-530 62-420Z', '#3a1c10') + head(SKIN) +
          path('M-56-474C-58-540-24-552 0-552S58-540 56-474C40-500 16-514-8-520C-20-504-40-494-56-474Z', '#4b2614') + face() +
          path('M44-440C76-400 78-330 62-250L44-190L36-254C44-320 40-380 36-410Z', '#4b2614') + line('M40-372l34-10M40-326l34-10M40-282l30-8', '#2c140a', 5) + rect(36, -218, 26, 13, '#ffd400', 'rx="4"') + circle(0, -350, 14, '#ffd400');
      }
    },
    zep: {
      name: 'Zep',
      draw: function (hurt) {
        return path('M-176 40C-180-160-160-320-86-376H86C160-320 180-160 176 40Z', '#2d4a56') + path('M-46-376L0-250L46-376L60 40H-60Z', '#e5e0d2') + path('M-86-376L-30-396L-8-180L-60 40H-104C-112-140-110-280-86-376ZM86-376L30-396L8-180L60 40H104C112-140 110-280 86-376Z', '#1d333d') +
          line('M-120-250L-134 30M120-250L134 30', '#c98a4b', 6) + [-150, -100, -50].map(function (y) { return circle(-70, y, 7, '#c98a4b') + circle(70, y, 7, '#c98a4b'); }).join('') + head('#c98f68') +
          path('M-60-478C-74-560-30-586 6-582C50-590 74-548 60-478C52-500 44-514 30-520L-6-508L-34-522C-46-512-54-498-60-478Z', '#22181a') + path('M-50-452C-46-396-20-394 0-394S46-396 50-452C40-428 26-424 0-424S-40-428-50-452Z', '#22181a', 'opacity=".85"') + face() +
          line('M-60-526H60', '#5a3421', 12) + [-24, 24].map(function (x) { return circle(x, -530, 23, '#c98a4b') + circle(x, -530, 14, '#8ff0ff'); }).join('') +
          rect(108, -96, 62, 40, '#c98a4b', 'rx="8"') + circle(139, -76, 11, '#ff3b2a') + (hurt ? line('M18-452l24 14M-44-476l-6 18M-90-210l40 22M60-300l30 26', '#a02418', 6) + path('M-104-330L-60-346L70-150L30-140Z', '#e5e0d2') : '');
      }
    },
    lyra: {
      name: 'Lyra',
      draw: function () {
        return line('M196 40V-640', '#5a3421', 13) + path('M196-740L222-650L196-624L170-650Z', '#dfe9ea') + path('M-180 40C-176-180-150-330-80-366H80C150-330 176-180 180 40Z', '#1c4b7a') +
          path('M-92-350H92L104-180Q60-110 0-96Q-60-110-104-180Z', '#a9bac1') + path('M0-350H92L104-180Q60-110 0-96Z', '#7f939c') + path('M-86 40L-70-100Q0-70 70-100L86 40Z', '#5b3420') + path('M0-300L20-250L0-190L-20-250Z', '#ffd400') +
          [-1, 1].map(function (s) { return path('M' + s * 74 + '-366Q' + s * 168 + '-372 ' + s * 172 + '-268Q' + s * 120 + '-262 ' + s * 82 + '-300Z', '#c9d6da'); }).join('') + head('#d9a07a') + face(true) +
          path('M-64-440C-74-560-34-582 0-582S74-560 64-440L40-430L46-500H8L0-452L-8-500H-46L-40-430Z', '#a9bac1') + path('M0-582C34-582 74-560 64-440L40-430L46-500H8L0-452Z', '#7f939c') + path('M-9-574C-22-640 40-676 104-640C70-636 40-612 12-574Z', '#b5321f');
      }
    },
    anne: {
      name: 'Anne',
      draw: function () {
        return path('M-166 40C-164-150-146-300-74-368H74C146-300 164-150 166 40Z', '#4f7355') + path('M-70 40L-56-230H56L70 40Z', '#f0e4cf') + line('M-56-230L-44-364M56-230L44-364', '#f0e4cf', 17) + path('M-84-430C-94-560-40-584 0-584S94-560 84-430C80-380 56-352 0-350S-80-380-84-430Z', '#d9a441') + head(SKIN) +
          path('M-54-490C-40-528 40-528 54-490L58-520C40-556-40-556-58-520Z', '#6b4a3a') + face() + path('M-62-376L0-346L62-376L20-300L0-330L-20-300Z', '#b87d25');
      }
    },
    kadin: {
      name: 'Pazardaki kadın',
      draw: function () {
        return path('M-172 40C-170-160-150-300-80-364H80C150-300 170-160 172 40Z', '#7d3b52') + path('M-134-270Q0-380 134-270L46-60L0-130L-46-60Z', '#e6c07a') + path('M-80-420C-92-560-40-586 0-586S92-560 80-420C70-372 40-352 0-350S-70-372-80-420Z', '#1f6a70') + head('#dca27c') + face() + path('M-56-486C-30-530 30-530 56-486L60-530C30-566-30-566-60-530Z', '#1f6a70');
      }
    },
    adam: {
      name: 'Pazardaki adam',
      draw: function () {
        return path('M-180 40C-180-160-156-310-88-368H88C156-310 180-160 180 40Z', '#8a5a2f') + path('M-40-368L0-240L40-368Z', '#f0e4cf') + line('M-120-300L90-30', '#3f2415', 17) + head('#d29a72') + face() + path('M-56-456C-52-372-24-366 0-366S52-372 56-456C40-424 24-426 0-428S-40-424-56-456Z', '#6b4a3a') +
          path('M-108-508Q0-548 108-508Q90-490 0-498T-108-508Z', '#3f2415') + path('M-58-514C-56-586-30-596 0-592S56-586 58-514Q0-532-58-514Z', '#5a3421');
      }
    }
  };
  FIGURES.yabanci = { name: 'Yabancı', draw: function () { return FIGURES.zep.draw(true); } };

  var PLACES = {
    ev: 'Ev', pazar: 'Pazar yeri', koy: 'Köy', ahir: 'Ahır', ruya: 'Rüya', agac: 'Orman', orman: 'Orman',
    mahzen: 'Mahzen', arazi: 'Açık arazi', makine: 'Zaman makinesi', gelecek: 'Gelecek'
  };

  function has(map, key) { return Object.prototype.hasOwnProperty.call(map, key); }

  function sceneSvg(name) {
    return '<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" focusable="false">' + SCENES[name]() + '</svg>';
  }
  function figureSvg(name) {
    // Sahnenin aksine kırpılmaz: yatık ekranda da karakterin tamamı görünür.
    return '<svg viewBox="440 130 720 770" preserveAspectRatio="xMidYMax meet" focusable="false"><g transform="translate(800 900)">' + FIGURES[name].draw() + '</g></svg>';
  }

  /** @param {HTMLElement} root çizimlerin konacağı boş kutu */
  function Stage(root) {
    this.root = root;
    this.scene = null;
    this.speaker = null;
    this.sceneEl = null;
    this.figureEl = null;
  }

  /** Eskiyi söndürüp yeniyi açar; söndürme bitince eskiyi kaldırır. */
  function swap(root, oldEl, cls, html) {
    if (oldEl) {
      oldEl.classList.remove('is-shown');
      setTimeout(function () { if (oldEl.parentNode) oldEl.parentNode.removeChild(oldEl); }, 900);
    }
    if (!html) return null;
    var el = document.createElement('div');
    el.className = cls;
    el.innerHTML = html;
    root.appendChild(el);
    void el.offsetWidth; // geçişin başlaması için ilk durumu işlet
    el.classList.add('is-shown');
    return el;
  }

  /** Düğümün mekanını ve konuşanını gösterir. Mekan yazılmamışsa eldeki kalır. */
  Stage.prototype.show = function (node) {
    var scene = has(SCENES, node.scene) ? node.scene : (this.scene || 'kapak');
    var speaker = has(FIGURES, node.speaker) ? node.speaker : null;

    if (scene !== this.scene) {
      this.sceneEl = swap(this.root, this.sceneEl, 'stage__scene stage__scene--' + scene, sceneSvg(scene));
      this.scene = scene;
    }
    if (speaker !== this.speaker) {
      this.figureEl = swap(this.root, this.figureEl, 'stage__figure', speaker && figureSvg(speaker));
      this.speaker = speaker;
    }
  };

  global.StoryScenes = {
    Stage: Stage,
    sceneNames: Object.keys(SCENES),
    figureNames: Object.keys(FIGURES),
    sceneSvg: sceneSvg,
    figureSvg: figureSvg,
    speakerName: function (node) { return node && has(FIGURES, node.speaker) ? FIGURES[node.speaker].name : ''; },
    placeName: function (node) { return node && has(PLACES, node.scene) ? PLACES[node.scene] : ''; }
  };
})(window);

(function () {
  'use strict';

  var COLORS = {
    terminator: { fill: '#FFF1F2', stroke: '#F43F5E', text: '#9F1239' },
    io: { fill: '#ECFDF5', stroke: '#10B981', text: '#065F46' },
    process: { fill: '#EFF6FF', stroke: '#3B82F6', text: '#1E40AF' },
    decision: { fill: '#FEFCE8', stroke: '#EAB308', text: '#854D0E' },
    line: '#1E293B',
    active: '#2563EB',
    bug: '#E11D48',
    ya: '#059669',
    tidak: '#E11D48'
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function makeDefs(prefix) {
    return (
      '<defs>' +
      '<marker id="' + prefix + '-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
      '<path d="M 0 1 L 10 5 L 0 9 z" fill="' + COLORS.line + '"/>' +
      '</marker>' +
      '<marker id="' + prefix + '-arr-act" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
      '<path d="M 0 1 L 10 5 L 0 9 z" fill="' + COLORS.active + '"/>' +
      '</marker>' +
      '<marker id="' + prefix + '-arr-bug" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
      '<path d="M 0 1 L 10 5 L 0 9 z" fill="' + COLORS.bug + '"/>' +
      '</marker>' +
      '</defs>'
    );
  }

  function renderLines(cx, cy, lines, color, fontSize) {
    var size = fontSize || 12;
    var lh = size + 4;
    var startY = cy - ((lines.length - 1) * lh) / 2 + size * 0.34;
    var html = '<text x="' + cx + '" text-anchor="middle" fill="' + color + '" font-size="' + size + '" font-weight="700" font-family="Plus Jakarta Sans, Segoe UI, sans-serif">';
    for (var i = 0; i < lines.length; i++) {
      html += '<tspan x="' + cx + '" y="' + (startY + i * lh) + '">' + esc(lines[i]) + '</tspan>';
    }
    html += '</text>';
    return html;
  }

  function nodeClass(id, state) {
    var cls = 'fc-node';
    if (state && state.activeNode === id) cls += ' active-node';
    if (state && state.bugNode === id) cls += ' bug-node';
    return cls;
  }

  function edgeAttrs(id, prefix, state, isBugEdge) {
    var isVisited = state && state.visitedEdges && state.visitedEdges.indexOf(id) !== -1;
    if (isBugEdge) {
      return 'class="fc-edge bug-edge" stroke="' + COLORS.bug + '" stroke-width="2.6" fill="none" marker-end="url(#' + prefix + '-arr-bug)"';
    }
    if (isVisited) {
      return 'class="fc-edge visited-edge" stroke="' + COLORS.active + '" stroke-width="2.8" fill="none" marker-end="url(#' + prefix + '-arr-act)"';
    }
    return 'class="fc-edge" stroke="' + COLORS.line + '" stroke-width="2" fill="none" marker-end="url(#' + prefix + '-arr)"';
  }

  function drawTerminator(id, cx, cy, w, h, lines, state) {
    var c = COLORS.terminator;
    var active = state && state.activeNode === id;
    var strokeW = active ? 3 : 2;
    var stroke = active ? COLORS.active : c.stroke;
    return (
      '<g class="' + nodeClass(id, state) + '">' +
      '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + c.fill + '" stroke="' + stroke + '" stroke-width="' + strokeW + '"/>' +
      renderLines(cx, cy, lines, c.text, 12.5) +
      '</g>'
    );
  }

  function drawIO(id, cx, cy, w, h, lines, state) {
    var c = COLORS.io;
    var active = state && state.activeNode === id;
    var strokeW = active ? 3 : 2;
    var stroke = active ? COLORS.active : c.stroke;
    var skew = 14;
    var x1 = cx - w / 2 + skew;
    var x2 = cx + w / 2 + skew;
    var x3 = cx + w / 2 - skew;
    var x4 = cx - w / 2 - skew;
    var y1 = cy - h / 2;
    var y2 = cy + h / 2;
    var pts = x1 + ',' + y1 + ' ' + x2 + ',' + y1 + ' ' + x3 + ',' + y2 + ' ' + x4 + ',' + y2;
    return (
      '<g class="' + nodeClass(id, state) + '">' +
      '<polygon points="' + pts + '" fill="' + c.fill + '" stroke="' + stroke + '" stroke-width="' + strokeW + '" stroke-linejoin="round"/>' +
      renderLines(cx, cy, lines, c.text, 11.5) +
      '</g>'
    );
  }

  function drawProcess(id, cx, cy, w, h, lines, state, isBug) {
    var c = COLORS.process;
    var active = state && state.activeNode === id;
    var bug = isBug || (state && state.bugNode === id);
    var strokeW = active || bug ? 3 : 2;
    var stroke = bug ? COLORS.bug : (active ? COLORS.active : c.stroke);
    var fill = bug ? '#FFF1F2' : c.fill;
    var textCol = bug ? '#9F1239' : c.text;
    return (
      '<g class="' + nodeClass(id, state) + (bug ? ' bug-node' : '') + '">' +
      '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + strokeW + '"/>' +
      renderLines(cx, cy, lines, textCol, 11.5) +
      '</g>'
    );
  }

  function drawDecision(id, cx, cy, w, h, lines, state, isBug) {
    var c = COLORS.decision;
    var active = state && state.activeNode === id;
    var bug = isBug || (state && state.bugNode === id);
    var strokeW = active || bug ? 3 : 2;
    var stroke = bug ? COLORS.bug : (active ? COLORS.active : c.stroke);
    var fill = bug ? '#FFF1F2' : c.fill;
    var textCol = bug ? '#9F1239' : c.text;
    var pts = cx + ',' + (cy - h / 2) + ' ' + (cx + w / 2) + ',' + cy + ' ' + cx + ',' + (cy + h / 2) + ' ' + (cx - w / 2) + ',' + cy;
    return (
      '<g class="' + nodeClass(id, state) + (bug ? ' bug-node' : '') + '">' +
      '<polygon points="' + pts + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + strokeW + '" stroke-linejoin="round"/>' +
      renderLines(cx, cy, lines, textCol, 11.5) +
      '</g>'
    );
  }

  function drawLabelBadge(x, y, text, kind) {
    var fill = kind === 'ya' ? '#ECFDF5' : (kind === 'tidak' ? '#FFF1F2' : '#F1F5F9');
    var stroke = kind === 'ya' ? '#10B981' : (kind === 'tidak' ? '#F43F5E' : '#94A3B8');
    var color = kind === 'ya' ? '#065F46' : (kind === 'tidak' ? '#9F1239' : '#334155');
    var w = text.length * 7 + 14;
    return (
      '<g>' +
      '<rect x="' + (x - w / 2) + '" y="' + (y - 10) + '" width="' + w + '" height="20" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
      '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" fill="' + color + '" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, Segoe UI, sans-serif">' + esc(text) + '</text>' +
      '</g>'
    );
  }

  window.FlowLabSVG = {
    renderSymbolIcon: function (type, large) {
      var w = large ? 220 : 130;
      var h = large ? 96 : 64;
      var cx = w / 2;
      var cy = h / 2;
      var prefix = 'sym-' + type + (large ? '-lg' : '-sm');
      var body = makeDefs(prefix);

      if (type === 'terminator') {
        body += drawTerminator('t', cx, cy, large ? 148 : 96, large ? 48 : 34, ['MULAI'], null);
      } else if (type === 'io') {
        body += drawIO('io', cx, cy, large ? 156 : 92, large ? 48 : 34, [large ? 'INPUT subtotal' : 'INPUT / OUTPUT'], null);
      } else if (type === 'process') {
        body += drawProcess('p', cx, cy, large ? 168 : 102, large ? 48 : 34, [large ? 'diskon = subtotal * 0.2' : 'PROCESS'], null);
      } else if (type === 'decision') {
        body += drawDecision('d', cx, cy, large ? 176 : 108, large ? 76 : 52, large ? ['subtotal >=', '50000?'] : ['Kondisi?'], null);
      } else {
        var x1 = large ? 30 : 18;
        var x2 = w - x1;
        body += '<line x1="' + x1 + '" y1="' + cy + '" x2="' + x2 + '" y2="' + cy + '" stroke="' + COLORS.line + '" stroke-width="2.5" marker-end="url(#' + prefix + '-arr)"/>';
        body += drawLabelBadge(cx, cy - 16, 'Ya / Tidak', 'ya');
      }

      return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Simbol ' + esc(type) + '">' + body + '</svg>';
    },

    renderSequentialChart: function (state) {
      var prefix = 'seq';
      var w = 360;
      var h = 500;
      var cx = 180;
      var svg = makeDefs(prefix);

      var edges = [
        { id: 'e1', y1: 50, y2: 86 },
        { id: 'e2', y1: 132, y2: 168 },
        { id: 'e3', y1: 214, y2: 250 },
        { id: 'e4', y1: 296, y2: 332 },
        { id: 'e5', y1: 378, y2: 414 }
      ];
      edges.forEach(function (e) {
        svg += '<line x1="' + cx + '" y1="' + e.y1 + '" x2="' + cx + '" y2="' + e.y2 + '" ' + edgeAttrs(e.id, prefix, state) + '/>';
      });

      svg += drawTerminator('seq-1', cx, 30, 130, 40, ['MULAI'], state);
      svg += drawIO('seq-2', cx, 109, 240, 46, ['INPUT harga, jumlah,', 'uangBayar'], state);
      svg += drawProcess('seq-3', cx, 191, 236, 46, ['totalBayar = harga * jumlah'], state);
      svg += drawProcess('seq-4', cx, 273, 250, 46, ['kembalian = uangBayar - totalBayar'], state);
      svg += drawIO('seq-5', cx, 355, 240, 46, ['TAMPILKAN totalBayar,', 'kembalian'], state);
      svg += drawTerminator('seq-6', cx, 436, 130, 40, ['SELESAI'], state);

      return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Flowchart Alur Sekuensial Kasir Reguler">' + svg + '</svg>';
    },

    renderDiscountChart: function (mode, state) {
      var prefix = 'br-' + mode;
      var w = 580;
      var h = mode === 'lanjutan' ? 840 : 590;
      var svg = makeDefs(prefix);

      // Top section: MULAI -> INPUT subtotal -> D1 (50k)
      svg += '<line x1="210" y1="48" x2="210" y2="76" ' + edgeAttrs('e-start-in', prefix, state) + '/>';
      svg += '<line x1="210" y1="120" x2="210" y2="148" ' + edgeAttrs('e-in-d1', prefix, state) + '/>';

      // D1 Ya -> P1 (right)
      svg += '<path d="M 300 192 L 455 192 L 455 244" ' + edgeAttrs('e-d1-ya', prefix, state) + '/>';
      svg += drawLabelBadge(372, 182, 'Ya', 'ya');

      // D1 Tidak -> D2 (down)
      svg += '<line x1="210" y1="236" x2="210" y2="274" ' + edgeAttrs('e-d1-tidak', prefix, state) + '/>';
      svg += drawLabelBadge(234, 253, 'Tidak', 'tidak');

      // D2 Ya -> P2 (right)
      svg += '<path d="M 300 318 L 455 318 L 455 364" ' + edgeAttrs('e-d2-ya', prefix, state) + '/>';
      svg += drawLabelBadge(372, 308, 'Ya', 'ya');

      // D2 Tidak -> P3 (down)
      svg += '<line x1="210" y1="362" x2="210" y2="394" ' + edgeAttrs('e-d2-tidak', prefix, state) + '/>';
      svg += drawLabelBadge(234, 376, 'Tidak', 'tidak');

      // Merge lines into totalBayar at (210, 466)
      svg += '<path d="M 455 292 L 455 304 L 545 304 L 545 454 L 336 454" ' + edgeAttrs('e-p1-merge', prefix, state) + '/>';
      svg += '<path d="M 455 412 L 455 446 L 336 446" ' + edgeAttrs('e-p2-merge', prefix, state) + '/>';
      svg += '<line x1="210" y1="436" x2="210" y2="448" ' + edgeAttrs('e-p3-merge', prefix, state) + '/>';

      if (mode === 'promo') {
        svg += '<line x1="210" y1="494" x2="210" y2="516" ' + edgeAttrs('e-tot-out', prefix, state) + '/>';
        svg += '<line x1="210" y1="560" x2="210" y2="578" ' + edgeAttrs('e-out-end', prefix, state) + '/>';
      } else {
        // totalBayar -> INPUT uangBayar -> D3 (uangBayar >= totalBayar?)
        svg += '<line x1="210" y1="494" x2="210" y2="518" ' + edgeAttrs('e-tot-uang', prefix, state) + '/>';
        svg += '<line x1="210" y1="562" x2="210" y2="588" ' + edgeAttrs('e-uang-d3', prefix, state) + '/>';

        // D3 Ya -> left (kembalian) -> TAMPILKAN Kembalian -> merge to SELESAI
        svg += '<path d="M 120 632 L 105 632 L 105 674" ' + edgeAttrs('e-d3-ya', prefix, state) + '/>';
        svg += drawLabelBadge(92, 616, 'Ya', 'ya');
        svg += '<line x1="105" y1="718" x2="105" y2="736" ' + edgeAttrs('e-kemb-out', prefix, state) + '/>';
        svg += '<path d="M 105 780 L 105 814 L 220 814" ' + edgeAttrs('e-outk-end', prefix, state) + '/>';

        // D3 Tidak -> right (kurang) -> TAMPILKAN Uang Kurang -> merge to SELESAI
        svg += '<path d="M 300 632 L 420 632 L 420 674" ' + edgeAttrs('e-d3-tidak', prefix, state) + '/>';
        svg += drawLabelBadge(362, 620, 'Tidak', 'tidak');
        svg += '<line x1="420" y1="718" x2="420" y2="736" ' + edgeAttrs('e-kur-out', prefix, state) + '/>';
        svg += '<path d="M 420 780 L 420 814 L 352 814" ' + edgeAttrs('e-outkur-end', prefix, state) + '/>';
      }

      // Nodes
      svg += drawTerminator('start', 210, 28, 120, 38, ['MULAI'], state);
      svg += drawIO('in-sub', 210, 98, 180, 44, ['INPUT subtotal'], state);
      svg += drawDecision('d1', 210, 192, 180, 88, ['subtotal >=', '50000?'], state);
      svg += drawProcess('p1', 455, 268, 168, 48, ['diskon =', 'subtotal * 0.20'], state);

      svg += drawDecision('d2', 210, 318, 180, 88, ['subtotal >=', '25000?'], state);
      svg += drawProcess('p2', 455, 388, 168, 48, ['diskon =', 'subtotal * 0.10'], state);
      svg += drawProcess('p3', 210, 415, 146, 42, ['diskon = 0'], state);

      svg += drawProcess('tot', 210, 471, 250, 46, ['totalBayar = subtotal - diskon'], state);

      if (mode === 'promo') {
        svg += drawIO('out-promo', 210, 538, 260, 44, ['TAMPILKAN subtotal,', 'diskon, totalBayar'], state);
        svg += drawTerminator('end', 210, 598, 120, 38, ['SELESAI'], state);
        h = 628;
      } else {
        svg += drawIO('in-uang', 210, 540, 190, 44, ['INPUT uangBayar'], state);
        svg += drawDecision('d3', 210, 632, 180, 88, ['uangBayar >=', 'totalBayar?'], state);
        svg += drawProcess('p-kemb', 105, 696, 185, 44, ['kembalian =', 'uangBayar - totalBayar'], state);
        svg += drawIO('out-kemb', 105, 758, 185, 44, ['TAMPILKAN', '"Kembalian"'], state);

        svg += drawProcess('p-kur', 420, 696, 185, 44, ['kurang =', 'totalBayar - uangBayar'], state);
        svg += drawIO('out-kur', 420, 758, 185, 44, ['TAMPILKAN', '"Uang Kurang"'], state);

        svg += drawTerminator('end', 286, 814, 130, 38, ['SELESAI'], state);
      }

      return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Flowchart Percabangan Kasir Kantin">' + svg + '</svg>';
    },

    renderBugChart: function (bugId, isFixed) {
      var prefix = 'bug-' + bugId + (isFixed ? '-fix' : '-err');
      var w = 480;
      var h = 420;
      var svg = makeDefs(prefix);
      var st = {};

      if (bugId === 'bug-1') {
        if (!isFixed) {
          svg += '<line x1="170" y1="44" x2="170" y2="72" ' + edgeAttrs('b1', prefix, st) + '/>';
          svg += '<line x1="170" y1="116" x2="170" y2="155" ' + edgeAttrs('b2', prefix, st, true) + '/>';
          svg += '<path d="M 255 198 L 375 198 L 375 244" ' + edgeAttrs('b3', prefix, st) + '/>';
          svg += drawLabelBadge(315, 186, 'Ya', 'ya');
          svg += '<line x1="170" y1="241" x2="170" y2="334" ' + edgeAttrs('b4', prefix, st) + '/>';
          svg += drawLabelBadge(194, 286, 'Tidak', 'tidak');
          svg += '<path d="M 375 290 L 375 352 L 232 352" ' + edgeAttrs('b5', prefix, st) + '/>';

          svg += drawIO('n1', 170, 26, 175, 38, ['INPUT subtotal'], st);
          svg += drawProcess('n2', 170, 94, 240, 44, ['totalBayar = subtotal - diskon', '(BUG: diskon masih 0!)'], st, true);
          svg += drawDecision('n3', 170, 198, 170, 86, ['subtotal >=', '50000?'], st);
          svg += drawProcess('n4', 375, 267, 165, 44, ['diskon =', 'subtotal * 0.20'], st);
          svg += drawTerminator('n5', 170, 352, 120, 36, ['SELESAI'], st);
        } else {
          svg += '<line x1="170" y1="44" x2="170" y2="72" ' + edgeAttrs('f1', prefix, st) + '/>';
          svg += '<path d="M 255 116 L 375 116 L 375 162" ' + edgeAttrs('f2', prefix, st) + '/>';
          svg += drawLabelBadge(315, 105, 'Ya', 'ya');
          svg += '<line x1="170" y1="160" x2="170" y2="212" ' + edgeAttrs('f3', prefix, st) + '/>';
          svg += drawLabelBadge(194, 184, 'Tidak', 'tidak');
          svg += '<path d="M 375 206 L 375 292 L 292 292" ' + edgeAttrs('f4', prefix, st) + '/>';
          svg += '<line x1="170" y1="254" x2="170" y2="270" ' + edgeAttrs('f5', prefix, st) + '/>';
          svg += '<line x1="170" y1="316" x2="170" y2="352" ' + edgeAttrs('f6', prefix, st) + '/>';

          svg += drawIO('n1', 170, 26, 175, 38, ['INPUT subtotal'], st);
          svg += drawDecision('n2', 170, 116, 170, 86, ['subtotal >=', '50000?'], st);
          svg += drawProcess('n3', 375, 184, 165, 44, ['diskon =', 'subtotal * 0.20'], st);
          svg += drawProcess('n4', 170, 233, 145, 40, ['diskon = 0'], st);
          svg += drawProcess('n5', 170, 293, 240, 44, ['totalBayar = subtotal - diskon', '(Setelah cabang gabung)'], st);
          svg += drawTerminator('n6', 170, 372, 120, 36, ['SELESAI'], st);
        }
      } else if (bugId === 'bug-2') {
        if (!isFixed) {
          svg += '<line x1="175" y1="46" x2="175" y2="74" ' + edgeAttrs('b1', prefix, st) + '/>';
          svg += '<path d="M 260 118 L 380 118 L 380 154" ' + edgeAttrs('b2', prefix, st, true) + '/>';
          svg += drawLabelBadge(320, 106, 'Ya', 'ya');
          svg += '<line x1="175" y1="162" x2="175" y2="200" ' + edgeAttrs('b3', prefix, st) + '/>';
          svg += drawLabelBadge(199, 178, 'Tidak', 'tidak');
          svg += '<path d="M 260 244 L 380 244 L 380 280" ' + edgeAttrs('b4', prefix, st) + '/>';
          svg += drawLabelBadge(320, 232, 'Ya', 'ya');
          svg += '<line x1="175" y1="288" x2="175" y2="342" ' + edgeAttrs('b5', prefix, st) + '/>';

          svg += drawIO('n1', 175, 28, 175, 36, ['INPUT subtotal'], st);
          svg += drawDecision('n2', 175, 118, 170, 86, ['subtotal >=', '25000? (BUG)'], st, true);
          svg += drawProcess('n3', 380, 178, 165, 44, ['diskon =', 'subtotal * 0.10'], st);
          svg += drawDecision('n4', 175, 244, 170, 86, ['subtotal >=', '50000?'], st);
          svg += drawProcess('n5', 380, 304, 165, 44, ['diskon =', 'subtotal * 0.20'], st);
          svg += drawTerminator('n6', 175, 362, 120, 36, ['SELESAI'], st);
        } else {
          svg += '<line x1="175" y1="46" x2="175" y2="74" ' + edgeAttrs('f1', prefix, st) + '/>';
          svg += '<path d="M 260 118 L 380 118 L 380 154" ' + edgeAttrs('f2', prefix, st) + '/>';
          svg += drawLabelBadge(320, 106, 'Ya', 'ya');
          svg += '<line x1="175" y1="162" x2="175" y2="200" ' + edgeAttrs('f3', prefix, st) + '/>';
          svg += drawLabelBadge(199, 178, 'Tidak', 'tidak');
          svg += '<path d="M 260 244 L 380 244 L 380 280" ' + edgeAttrs('f4', prefix, st) + '/>';
          svg += drawLabelBadge(320, 232, 'Ya', 'ya');
          svg += '<line x1="175" y1="288" x2="175" y2="342" ' + edgeAttrs('f5', prefix, st) + '/>';

          svg += drawIO('n1', 175, 28, 175, 36, ['INPUT subtotal'], st);
          svg += drawDecision('n2', 175, 118, 170, 86, ['subtotal >=', '50000? (Benar)'], st);
          svg += drawProcess('n3', 380, 178, 165, 44, ['diskon =', 'subtotal * 0.20'], st);
          svg += drawDecision('n4', 175, 244, 170, 86, ['subtotal >=', '25000?'], st);
          svg += drawProcess('n5', 380, 304, 165, 44, ['diskon =', 'subtotal * 0.10'], st);
          svg += drawTerminator('n6', 175, 362, 120, 36, ['SELESAI'], st);
        }
      } else if (bugId === 'bug-3') {
        svg += '<line x1="175" y1="54" x2="175" y2="90" ' + edgeAttrs('b1', prefix, st) + '/>';
        svg += '<path d="M 265 138 L 380 138 L 380 190" ' + edgeAttrs('b2', prefix, st) + '/>';
        svg += drawLabelBadge(322, 126, 'Ya', 'ya');
        svg += '<line x1="175" y1="184" x2="175" y2="246" ' + edgeAttrs('b3', prefix, st, !isFixed) + '/>';
        svg += drawLabelBadge(202, 214, 'Tidak', 'tidak');
        svg += '<line x1="175" y1="296" x2="175" y2="344" ' + edgeAttrs('b4', prefix, st) + '/>';

        svg += drawIO('n1', 175, 34, 180, 38, ['INPUT subtotal'], st);
        svg += drawDecision(
          'n2',
          175,
          138,
          180,
          90,
          isFixed ? ['subtotal >=', '50000?'] : ['subtotal > 50000?', '(BUG: tanpa =)'],
          st,
          !isFixed
        );
        svg += drawProcess('n3', 380, 214, 165, 46, ['diskon =', 'subtotal * 0.20'], st);
        svg += drawProcess('n4', 175, 272, 195, 46, ['Cek syarat berikutnya', '(turun ke 10%)'], st);
        svg += drawTerminator('n5', 175, 366, 120, 36, ['SELESAI'], st);
      } else if (bugId === 'bug-4') {
        svg += '<line x1="170" y1="44" x2="170" y2="70" ' + edgeAttrs('b1', prefix, st) + '/>';
        svg += '<path d="M 255 114 L 380 114 L 380 144" ' + edgeAttrs('b2', prefix, st) + '/>';
        svg += drawLabelBadge(315, 102, 'Ya', 'ya');
        svg += '<line x1="170" y1="158" x2="170" y2="206" ' + edgeAttrs('b3', prefix, st) + '/>';
        svg += drawLabelBadge(194, 180, 'Tidak', 'tidak');

        if (!isFixed) {
          // Bug: p1 outputs right back into d2!
          svg += '<path d="M 380 190 L 380 218 L 212 218" ' + edgeAttrs('b4', prefix, st, true) + '/>';
          svg += '<path d="M 255 250 L 380 250 L 380 302" ' + edgeAttrs('b5', prefix, st) + '/>';
        } else {
          // Fixed: p1 jumps directly to merge before totalBayar
          svg += '<path d="M 380 190 L 380 205 L 460 205 L 460 364 L 290 364" ' + edgeAttrs('f4', prefix, st) + '/>';
          svg += '<path d="M 255 250 L 380 250 L 380 302" ' + edgeAttrs('f5', prefix, st) + '/>';
          svg += '<path d="M 380 348 L 380 364 L 290 364" ' + edgeAttrs('f6', prefix, st) + '/>';
        }
        svg += '<line x1="170" y1="294" x2="170" y2="342" ' + edgeAttrs('b6', prefix, st) + '/>';

        svg += drawIO('n1', 170, 26, 175, 36, ['INPUT subtotal'], st);
        svg += drawDecision('n2', 170, 114, 170, 86, ['subtotal >=', '50000?'], st);
        svg += drawProcess('n3', 380, 167, 165, 44, isFixed ? ['diskon =', 'subtotal * 0.20'] : ['diskon 20%', '(tertimpa lagi!)'], st, !isFixed);
        svg += drawDecision('n4', 170, 250, 170, 86, ['subtotal >=', '25000?'], st);
        svg += drawProcess('n5', 380, 325, 165, 44, ['diskon =', 'subtotal * 0.10'], st);
        svg += drawProcess('n6', 170, 364, 240, 42, ['totalBayar = subtotal - diskon'], st);
      } else {
        // bug-5: Panah True/False tertukar
        svg += '<line x1="240" y1="48" x2="240" y2="78" ' + edgeAttrs('b1', prefix, st) + '/>';
        svg += '<path d="M 145 126 L 110 126 L 110 204" ' + edgeAttrs('b2', prefix, st, !isFixed) + '/>';
        svg += '<path d="M 335 126 L 370 126 L 370 204" ' + edgeAttrs('b3', prefix, st, !isFixed) + '/>';

        if (!isFixed) {
          svg += drawLabelBadge(118, 108, 'Tidak (BUG)', 'tidak');
          svg += drawLabelBadge(362, 108, 'Ya (BUG)', 'ya');
        } else {
          svg += drawLabelBadge(118, 108, 'Ya (Benar)', 'ya');
          svg += drawLabelBadge(362, 108, 'Tidak (Benar)', 'tidak');
        }

        svg += '<path d="M 110 250 L 110 340 L 180 340" ' + edgeAttrs('b4', prefix, st) + '/>';
        svg += '<path d="M 370 250 L 370 340 L 300 340" ' + edgeAttrs('b5', prefix, st) + '/>';

        svg += drawIO('n1', 240, 28, 190, 38, ['INPUT uangBayar'], st);
        svg += drawDecision('n2', 240, 126, 190, 92, ['uangBayar >=', 'totalBayar?'], st, !isFixed);
        svg += drawProcess('n3', 110, 227, 192, 46, ['kembalian =', 'uangBayar - totalBayar'], st);
        svg += drawProcess('n4', 370, 227, 192, 46, ['kurang =', 'totalBayar - uangBayar'], st);
        svg += drawTerminator('n5', 240, 340, 120, 36, ['SELESAI'], st);
      }

      return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Diagram Lab Debugging">' + svg + '</svg>';
    },

    renderKoperasiChart: function (slotValues, state) {
      var prefix = 'kop';
      var w = 580;
      var h = 840;
      var svg = makeDefs(prefix);

      var s1 = slotValues.slot1 || '??? (Syarat 1)';
      var s2 = slotValues.slot2 || '??? (Diskon 1)';
      var s3 = slotValues.slot3 || '??? (Syarat 2)';
      var s4 = slotValues.slot4 || '??? (Diskon 2)';

      function splitText(str) {
        if (str.indexOf('>=') !== -1) {
          var idx = str.indexOf('>=');
          return [str.slice(0, idx + 2).trim(), str.slice(idx + 2).trim()];
        }
        if (str.indexOf('>') !== -1) {
          var idx2 = str.indexOf('>');
          return [str.slice(0, idx2 + 1).trim(), str.slice(idx2 + 1).trim()];
        }
        if (str.indexOf('<') !== -1) {
          var idx3 = str.indexOf('<');
          return [str.slice(0, idx3 + 1).trim(), str.slice(idx3 + 1).trim()];
        }
        if (str.indexOf('=') !== -1) {
          var idx4 = str.indexOf('=');
          return [str.slice(0, idx4 + 1).trim(), str.slice(idx4 + 1).trim()];
        }
        return [str];
      }

      svg += '<line x1="210" y1="48" x2="210" y2="76" ' + edgeAttrs('k-start-in', prefix, state) + '/>';
      svg += '<line x1="210" y1="120" x2="210" y2="148" ' + edgeAttrs('k-in-d1', prefix, state) + '/>';

      svg += '<path d="M 300 192 L 455 192 L 455 244" ' + edgeAttrs('k-d1-ya', prefix, state) + '/>';
      svg += drawLabelBadge(372, 182, 'Ya', 'ya');
      svg += '<line x1="210" y1="236" x2="210" y2="274" ' + edgeAttrs('k-d1-tidak', prefix, state) + '/>';
      svg += drawLabelBadge(234, 253, 'Tidak', 'tidak');

      svg += '<path d="M 300 318 L 455 318 L 455 364" ' + edgeAttrs('k-d2-ya', prefix, state) + '/>';
      svg += drawLabelBadge(372, 308, 'Ya', 'ya');
      svg += '<line x1="210" y1="362" x2="210" y2="394" ' + edgeAttrs('k-d2-tidak', prefix, state) + '/>';
      svg += drawLabelBadge(234, 376, 'Tidak', 'tidak');

      svg += '<path d="M 455 292 L 455 304 L 545 304 L 545 454 L 336 454" ' + edgeAttrs('k-p1-merge', prefix, state) + '/>';
      svg += '<path d="M 455 412 L 455 446 L 336 446" ' + edgeAttrs('k-p2-merge', prefix, state) + '/>';
      svg += '<line x1="210" y1="436" x2="210" y2="448" ' + edgeAttrs('k-p3-merge', prefix, state) + '/>';

      svg += '<line x1="210" y1="494" x2="210" y2="518" ' + edgeAttrs('k-tot-uang', prefix, state) + '/>';
      svg += '<line x1="210" y1="562" x2="210" y2="588" ' + edgeAttrs('k-uang-d3', prefix, state) + '/>';

      svg += '<path d="M 120 632 L 105 632 L 105 674" ' + edgeAttrs('k-d3-ya', prefix, state) + '/>';
      svg += drawLabelBadge(92, 616, 'Ya', 'ya');
      svg += '<line x1="105" y1="718" x2="105" y2="736" ' + edgeAttrs('k-kemb-out', prefix, state) + '/>';
      svg += '<path d="M 105 780 L 105 814 L 220 814" ' + edgeAttrs('k-outk-end', prefix, state) + '/>';

      svg += '<path d="M 300 632 L 420 632 L 420 674" ' + edgeAttrs('k-d3-tidak', prefix, state) + '/>';
      svg += drawLabelBadge(362, 620, 'Tidak', 'tidak');
      svg += '<line x1="420" y1="718" x2="420" y2="736" ' + edgeAttrs('k-kur-out', prefix, state) + '/>';
      svg += '<path d="M 420 780 L 420 814 L 352 814" ' + edgeAttrs('k-outkur-end', prefix, state) + '/>';

      svg += drawTerminator('start', 210, 28, 120, 38, ['MULAI'], state);
      svg += drawIO('in-sub', 210, 98, 180, 44, ['INPUT subtotal'], state);
      svg += drawDecision('d1', 210, 192, 180, 88, splitText(s1), state);
      svg += drawProcess('p1', 455, 268, 168, 48, splitText(s2), state);
      svg += drawDecision('d2', 210, 318, 180, 88, splitText(s3), state);
      svg += drawProcess('p2', 455, 388, 168, 48, splitText(s4), state);
      svg += drawProcess('p3', 210, 415, 146, 42, ['diskon = 0'], state);
      svg += drawProcess('tot', 210, 471, 250, 46, ['totalBayar = subtotal - diskon'], state);
      svg += drawIO('in-uang', 210, 540, 190, 44, ['INPUT uangBayar'], state);
      svg += drawDecision('d3', 210, 632, 180, 88, ['uangBayar >=', 'totalBayar?'], state);
      svg += drawProcess('p-kemb', 105, 696, 185, 44, ['kembalian =', 'uangBayar - totalBayar'], state);
      svg += drawIO('out-kemb', 105, 758, 185, 44, ['TAMPILKAN', '"Kembalian"'], state);
      svg += drawProcess('p-kur', 420, 696, 185, 44, ['kurang =', 'totalBayar - uangBayar'], state);
      svg += drawIO('out-kur', 420, 758, 185, 44, ['TAMPILKAN', '"Uang Kurang"'], state);
      svg += drawTerminator('end', 286, 814, 130, 38, ['SELESAI'], state);

      return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Flowchart Koperasi Sekolah">' + svg + '</svg>';
    }
  };
})();

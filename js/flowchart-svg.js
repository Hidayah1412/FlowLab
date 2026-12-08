(function () {
  'use strict';

  var COLORS = {
    terminator: { fill: '#FFF1F2', stroke: '#F43F5E', text: '#9F1239' },
    io: { fill: '#ECFDF5', stroke: '#10B981', text: '#065F46' },
    process: { fill: '#EFF6FF', stroke: '#3B82F6', text: '#1E40AF' },
    decision: { fill: '#FEFCE8', stroke: '#EAB308', text: '#854D0E' },
    preparation: { fill: '#F5F3FF', stroke: '#8B5CF6', text: '#5B21B6' },
    predefined: { fill: '#EEF2FF', stroke: '#6366F1', text: '#3730A3' },
    document: { fill: '#F0FDFA', stroke: '#14B8A6', text: '#115E59' },
    connector: { fill: '#FFF7ED', stroke: '#F97316', text: '#9A3412' },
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
    var size = fontSize || 11.5;
    var lh = size + 3.5;
    var startY = cy - ((lines.length - 1) * lh) / 2 + size * 0.34;
    var html = '<text x="' + cx + '" text-anchor="middle" fill="' + color + '" font-size="' + size + '" font-weight="700" font-family="Plus Jakarta Sans, Segoe UI, sans-serif">';
    for (var i = 0; i < lines.length; i++) {
      html += '<tspan x="' + cx + '" y="' + (startY + i * lh) + '">' + esc(lines[i]) + '</tspan>';
    }
    html += '</text>';
    return html;
  }

  function isNodeHighlighted(id, state) {
    if (!state) return false;
    if (state.activeNode === id) return true;
    if (Array.isArray(state.highlightNodes) && state.highlightNodes.indexOf(id) !== -1) return true;
    return false;
  }

  function nodeWrapStart(id, state, extra) {
    var cls = 'fc-node';
    if (isNodeHighlighted(id, state)) cls += ' active-node';
    if (extra && extra.isBug) cls += ' bug-node';
    if (extra && extra.clinicBug) cls += ' fc-clickable';
    if (extra && extra.isSelectedBug) cls += ' selected-bug-node';
    var attr = extra && extra.clinicBug ? ' data-clinic-bug="' + extra.clinicBug + '"' : '';
    return '<g class="' + cls + '"' + attr + '>';
  }

  function styleFor(baseColor, id, state, extra) {
    var active = isNodeHighlighted(id, state);
    var bug = extra && extra.isBug;
    var selected = extra && extra.isSelectedBug;
    return {
      fill: bug ? '#FFF1F2' : baseColor.fill,
      stroke: bug ? COLORS.bug : (active ? COLORS.active : baseColor.stroke),
      text: bug ? '#9F1239' : baseColor.text,
      strokeW: (bug || active || selected) ? 2.8 : 2
    };
  }

  function edgeAttrs(id, prefix, state, opts) {
    opts = opts || {};
    var isVisited = state && Array.isArray(state.visitedEdges) && state.visitedEdges.indexOf(id) !== -1;
    var marker = opts.noArrow ? '' : ' marker-end="url(#' + prefix + (opts.isBugEdge ? '-arr-bug' : (isVisited ? '-arr-act' : '-arr')) + ')"';
    var cls = 'fc-edge' + (opts.isBugEdge ? ' bug-edge' : (isVisited ? ' visited-edge' : '')) + (opts.clinicBug ? ' fc-clickable' : '');
    var stroke = opts.isBugEdge ? COLORS.bug : (isVisited ? COLORS.active : COLORS.line);
    var sw = opts.isBugEdge || isVisited ? '2.6' : '2';
    var dash = opts.isBugEdge ? ' stroke-dasharray="5 3"' : '';
    var attr = opts.clinicBug ? ' data-clinic-bug="' + opts.clinicBug + '"' : '';
    return 'class="' + cls + '" stroke="' + stroke + '" stroke-width="' + sw + '"' + dash + ' fill="none"' + marker + attr;
  }

  function drawTerminator(id, cx, cy, w, h, lines, state, extra) {
    var st = styleFor(COLORS.terminator, id, state, extra);
    return (
      nodeWrapStart(id, state, extra) +
      '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="' + st.strokeW + '"/>' +
      renderLines(cx, cy, lines, st.text, 12) +
      '</g>'
    );
  }

  function drawProcess(id, cx, cy, w, h, lines, state, extra) {
    var st = styleFor(COLORS.process, id, state, extra);
    return (
      nodeWrapStart(id, state, extra) +
      '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="7" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="' + st.strokeW + '"/>' +
      renderLines(cx, cy, lines, st.text, 11.2) +
      '</g>'
    );
  }

  function drawIO(id, cx, cy, w, h, lines, state, extra) {
    var st = styleFor(COLORS.io, id, state, extra);
    var skew = 14;
    var x1 = cx - w / 2 + skew;
    var x2 = cx + w / 2 + skew;
    var x3 = cx + w / 2 - skew;
    var x4 = cx - w / 2 - skew;
    var y1 = cy - h / 2;
    var y2 = cy + h / 2;
    var pts = x1 + ',' + y1 + ' ' + x2 + ',' + y1 + ' ' + x3 + ',' + y2 + ' ' + x4 + ',' + y2;
    return (
      nodeWrapStart(id, state, extra) +
      '<polygon points="' + pts + '" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="' + st.strokeW + '" stroke-linejoin="round"/>' +
      renderLines(cx, cy, lines, st.text, 11.2) +
      '</g>'
    );
  }

  function drawDecision(id, cx, cy, w, h, lines, state, extra) {
    var st = styleFor(COLORS.decision, id, state, extra);
    var pts = cx + ',' + (cy - h / 2) + ' ' + (cx + w / 2) + ',' + cy + ' ' + cx + ',' + (cy + h / 2) + ' ' + (cx - w / 2) + ',' + cy;
    return (
      nodeWrapStart(id, state, extra) +
      '<polygon points="' + pts + '" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="' + st.strokeW + '" stroke-linejoin="round"/>' +
      renderLines(cx, cy, lines, st.text, 11) +
      '</g>'
    );
  }

  function drawPreparation(id, cx, cy, w, h, lines, state, extra) {
    var st = styleFor(COLORS.preparation, id, state, extra);
    var tip = 16;
    var xL = cx - w / 2;
    var xR = cx + w / 2;
    var yT = cy - h / 2;
    var yB = cy + h / 2;
    var pts = (xL + tip) + ',' + yT + ' ' + (xR - tip) + ',' + yT + ' ' + xR + ',' + cy + ' ' + (xR - tip) + ',' + yB + ' ' + (xL + tip) + ',' + yB + ' ' + xL + ',' + cy;
    return (
      nodeWrapStart(id, state, extra) +
      '<polygon points="' + pts + '" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="' + st.strokeW + '" stroke-linejoin="round"/>' +
      renderLines(cx, cy, lines, st.text, 11.2) +
      '</g>'
    );
  }

  function drawPredefinedProcess(id, cx, cy, w, h, lines, state, extra) {
    var st = styleFor(COLORS.predefined, id, state, extra);
    var xL = cx - w / 2;
    var yT = cy - h / 2;
    var inset = 12;
    return (
      nodeWrapStart(id, state, extra) +
      '<rect x="' + xL + '" y="' + yT + '" width="' + w + '" height="' + h + '" rx="4" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="' + st.strokeW + '"/>' +
      '<line x1="' + (xL + inset) + '" y1="' + yT + '" x2="' + (xL + inset) + '" y2="' + (yT + h) + '" stroke="' + st.stroke + '" stroke-width="1.8"/>' +
      '<line x1="' + (xL + w - inset) + '" y1="' + yT + '" x2="' + (xL + w - inset) + '" y2="' + (yT + h) + '" stroke="' + st.stroke + '" stroke-width="1.8"/>' +
      renderLines(cx, cy, lines, st.text, 11) +
      '</g>'
    );
  }

  function drawDocument(id, cx, cy, w, h, lines, state, extra) {
    var st = styleFor(COLORS.document, id, state, extra);
    var xL = cx - w / 2;
    var xR = cx + w / 2;
    var yT = cy - h / 2;
    var yB = cy + h / 2 - 5;
    var amp = 7;
    var d =
      'M ' + xL + ' ' + yT +
      ' L ' + xR + ' ' + yT +
      ' L ' + xR + ' ' + yB +
      ' Q ' + (cx + w * 0.25) + ' ' + (yB - amp * 1.4) + ', ' + cx + ' ' + yB +
      ' T ' + xL + ' ' + (yB + 2) +
      ' Z';
    return (
      nodeWrapStart(id, state, extra) +
      '<path d="' + d + '" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="' + st.strokeW + '" stroke-linejoin="round"/>' +
      renderLines(cx, cy - 3, lines, st.text, 11.2) +
      '</g>'
    );
  }

  function drawOnPageConnector(id, cx, cy, r, label, state, extra) {
    var st = styleFor(COLORS.connector, id, state, extra);
    return (
      nodeWrapStart(id, state, extra) +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="' + st.strokeW + '"/>' +
      renderLines(cx, cy, [label], st.text, 13) +
      '</g>'
    );
  }

  function drawOffPageConnector(id, cx, cy, w, h, label, state, extra) {
    var st = styleFor(COLORS.connector, id, state, extra);
    var xL = cx - w / 2;
    var xR = cx + w / 2;
    var yT = cy - h / 2;
    var yMid = cy + h * 0.12;
    var yB = cy + h / 2;
    var pts = xL + ',' + yT + ' ' + xR + ',' + yT + ' ' + xR + ',' + yMid + ' ' + cx + ',' + yB + ' ' + xL + ',' + yMid;
    return (
      nodeWrapStart(id, state, extra) +
      '<polygon points="' + pts + '" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="' + st.strokeW + '" stroke-linejoin="round"/>' +
      renderLines(cx, cy - 3, [label], st.text, 13) +
      '</g>'
    );
  }

  function drawLabelBadge(x, y, text, kind, clinicBug) {
    var fill = kind === 'ya' ? '#ECFDF5' : (kind === 'tidak' ? '#FFF1F2' : '#F1F5F9');
    var stroke = kind === 'ya' ? '#10B981' : (kind === 'tidak' ? '#F43F5E' : '#94A3B8');
    var color = kind === 'ya' ? '#065F46' : (kind === 'tidak' ? '#9F1239' : '#334155');
    var w = text.length * 6.8 + 14;
    var cls = clinicBug ? ' class="fc-clickable" data-clinic-bug="' + clinicBug + '"' : '';
    return (
      '<g' + cls + '>' +
      '<rect x="' + (x - w / 2) + '" y="' + (y - 10) + '" width="' + w + '" height="20" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
      '<text x="' + x + '" y="' + (y + 3.8) + '" text-anchor="middle" fill="' + color + '" font-size="10.2" font-weight="700" font-family="Plus Jakarta Sans, Segoe UI, sans-serif">' + esc(text) + '</text>' +
      '</g>'
    );
  }

  function wrapLines(text, maxLen) {
    var words = String(text).split(/\s+/);
    var lines = [];
    var cur = '';
    for (var i = 0; i < words.length; i++) {
      var next = cur ? cur + ' ' + words[i] : words[i];
      if (next.length > maxLen && cur) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = next;
      }
    }
    if (cur) lines.push(cur);
    return lines.slice(0, 3);
  }

  window.FlowLabSVG = {
    renderSymbolIcon: function (type, large) {
      var w = large ? 240 : 138;
      var h = large ? 104 : 68;
      var cx = w / 2;
      var cy = h / 2;
      var prefix = 'sym-' + type + (large ? '-lg' : '-sm');
      var body = makeDefs(prefix);

      if (type === 'terminator') {
        body += drawTerminator('t', cx, cy, large ? 154 : 96, large ? 48 : 34, ['MULAI'], null);
      } else if (type === 'flowline') {
        var x1 = large ? 32 : 20;
        var x2 = w - x1;
        body += '<line x1="' + x1 + '" y1="' + cy + '" x2="' + x2 + '" y2="' + cy + '" stroke="' + COLORS.line + '" stroke-width="2.5" marker-end="url(#' + prefix + '-arr)"/>';
        body += drawLabelBadge(cx, cy - 17, 'Ya / Tidak', 'ya');
      } else if (type === 'process') {
        body += drawProcess('p', cx, cy, large ? 174 : 104, large ? 48 : 34, [large ? 'Buat diagram alir' : 'PROCESS'], null);
      } else if (type === 'io') {
        body += drawIO('io', cx, cy, large ? 166 : 94, large ? 48 : 34, [large ? 'INPUT draf prosedur' : 'INPUT / OUTPUT'], null);
      } else if (type === 'decision') {
        body += drawDecision('d', cx, cy, large ? 182 : 112, large ? 78 : 52, large ? ['Sesuai', 'standar?'] : ['Kondisi?'], null);
      } else if (type === 'preparation') {
        body += drawPreparation('pr', cx, cy, large ? 184 : 112, large ? 50 : 34, large ? ['Siapkan templat', 'Draw.io'] : ['PREPARATION'], null);
      } else if (type === 'predefined') {
        body += drawPredefinedProcess('pd', cx, cy, large ? 184 : 112, large ? 50 : 34, large ? ['Jalankan audit', 'checklist'] : ['SUB-PROSEDUR'], null);
      } else if (type === 'document') {
        body += drawDocument('dc', cx, cy, large ? 174 : 104, large ? 54 : 38, large ? ['Cetak dokumen', 'PDF'] : ['DOCUMENT'], null);
      } else if (type === 'onpage') {
        body += drawOnPageConnector('on', cx, cy, large ? 24 : 17, 'A', null);
      } else if (type === 'offpage') {
        body += drawOffPageConnector('off', cx, cy, large ? 52 : 36, large ? 54 : 38, '1', null);
      }

      return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Simbol ' + esc(type) + '">' + body + '</svg>';
    },

    renderRuleComparison: function (ruleId, mode) {
      var prefix = 'rule-' + ruleId + '-' + mode;
      var w = 310;
      var h = 230;
      var svg = makeDefs(prefix);
      var st = {};

      if (ruleId === 'flow-dir') {
        if (mode === 'bad') {
          svg += '<path d="M 60 36 L 235 36 L 235 90" ' + edgeAttrs('r1', prefix, st, { isBugEdge: true }) + '/>';
          svg += '<path d="M 165 110 L 65 110 L 65 162" ' + edgeAttrs('r2', prefix, st, { isBugEdge: true }) + '/>';
          svg += '<path d="M 135 182 L 245 182 L 245 140" ' + edgeAttrs('r3', prefix, st, { isBugEdge: true }) + '/>';
          svg += drawTerminator('n1', 60, 36, 84, 32, ['MULAI'], st, { isBug: true });
          svg += drawProcess('n2', 235, 110, 120, 36, ['Langkah 1'], st);
          svg += drawProcess('n3', 80, 182, 110, 36, ['Langkah 2'], st);
          svg += drawTerminator('n4', 245, 118, 92, 30, ['SELESAI'], st, { isBug: true });
        } else {
          svg += '<line x1="155" y1="44" x2="155" y2="70" ' + edgeAttrs('g1', prefix, st) + '/>';
          svg += '<line x1="155" y1="108" x2="155" y2="134" ' + edgeAttrs('g2', prefix, st) + '/>';
          svg += '<line x1="155" y1="172" x2="155" y2="192" ' + edgeAttrs('g3', prefix, st) + '/>';
          svg += drawTerminator('n1', 155, 28, 108, 32, ['MULAI'], st);
          svg += drawProcess('n2', 155, 89, 150, 36, ['Buat diagram alir'], st);
          svg += drawDocument('n3', 155, 153, 150, 38, ['Cetak PDF'], st);
          svg += drawTerminator('n4', 155, 208, 108, 32, ['SELESAI'], st);
        }
      } else if (ruleId === 'no-cross') {
        if (mode === 'bad') {
          svg += '<line x1="115" y1="48" x2="115" y2="70" ' + edgeAttrs('b1', prefix, st) + '/>';
          svg += '<line x1="115" y1="110" x2="115" y2="134" ' + edgeAttrs('b2', prefix, st) + '/>';
          svg += '<path d="M 180 164 L 245 164 L 245 198" ' + edgeAttrs('b3', prefix, st) + '/>';
          svg += drawLabelBadge(214, 154, 'Tidak', 'tidak');
          svg += '<path d="M 245 198 L 245 30 L 115 30 L 115 70" ' + edgeAttrs('b4', prefix, st, { isBugEdge: true }) + '/>';
          svg += drawProcess('n1', 115, 30, 140, 34, ['Buat diagram'], st);
          svg += drawPredefinedProcess('n2', 115, 90, 148, 38, ['Audit checklist'], st);
          svg += drawDecision('n3', 115, 164, 130, 60, ['Sesuai?'], st);
          svg += drawProcess('n4', 245, 204, 110, 34, ['Perbaiki'], st, { isBug: true });
        } else {
          svg += '<line x1="115" y1="48" x2="115" y2="68" ' + edgeAttrs('g1', prefix, st) + '/>';
          svg += '<line x1="115" y1="108" x2="115" y2="132" ' + edgeAttrs('g2', prefix, st) + '/>';
          svg += '<path d="M 180 162 L 240 162 L 240 184" ' + edgeAttrs('g3', prefix, st) + '/>';
          svg += drawLabelBadge(212, 152, 'Tidak', 'tidak');
          svg += '<line x1="240" y1="214" x2="240" y2="190" ' + edgeAttrs('g4', prefix, st) + '/>';
          svg += '<line x1="175" y1="28" x2="188" y2="88" ' + edgeAttrs('g5', prefix, st) + '/>';
          svg += drawOnPageConnector('ca1', 115, 28, 16, 'A', st);
          svg += drawPredefinedProcess('n2', 115, 88, 148, 38, ['Audit checklist'], st);
          svg += drawDecision('n3', 115, 162, 130, 60, ['Sesuai?'], st);
          svg += drawProcess('n4', 240, 198, 108, 32, ['Perbaiki'], st);
          svg += drawOnPageConnector('ca2', 240, 128, 16, 'A', st);
          // Connect Perbaiki up cleanly to A
          svg = makeDefs(prefix) +
            '<line x1="115" y1="44" x2="115" y2="68" ' + edgeAttrs('g1', prefix, st) + '/>' +
            '<line x1="115" y1="106" x2="115" y2="132" ' + edgeAttrs('g2', prefix, st) + '/>' +
            '<path d="M 180 162 L 245 162 L 245 182" ' + edgeAttrs('g3', prefix, st) + '/>' +
            drawLabelBadge(214, 152, 'Tidak', 'tidak') +
            '<line x1="245" y1="182" x2="245" y2="136" ' + edgeAttrs('g4', prefix, st) + '/>' +
            drawOnPageConnector('ca1', 115, 28, 16, 'A', st) +
            drawPredefinedProcess('n2', 115, 88, 148, 38, ['Audit checklist'], st) +
            drawDecision('n3', 115, 162, 130, 60, ['Sesuai?'], st) +
            drawProcess('n4', 245, 198, 108, 32, ['Perbaiki'], st) +
            drawOnPageConnector('ca2', 245, 118, 16, 'A', st);
        }
      } else if (ruleId === 'concise-label') {
        if (mode === 'bad') {
          svg += '<line x1="155" y1="48" x2="155" y2="74" ' + edgeAttrs('b1', prefix, st) + '/>';
          svg += drawTerminator('n1', 155, 30, 110, 32, ['MULAI'], st);
          svg += drawProcess('n2', 155, 132, 260, 108, [
            'Siswa duduk di lab lalu',
            'membuka komputer dan',
            'menyiapkan lembar kerja...'
          ], st, { isBug: true });
        } else {
          svg += '<line x1="155" y1="48" x2="155" y2="84" ' + edgeAttrs('g1', prefix, st) + '/>';
          svg += '<line x1="155" y1="138" x2="155" y2="174" ' + edgeAttrs('g2', prefix, st) + '/>';
          svg += drawTerminator('n1', 155, 30, 110, 32, ['MULAI'], st);
          svg += drawPreparation('n2', 155, 112, 210, 52, ['Siapkan perangkat', '& panduan'], st);
          svg += drawIO('n3', 155, 196, 200, 42, ['INPUT draf prosedur'], st);
        }
      } else if (ruleId === 'decision-label') {
        if (mode === 'bad') {
          svg += '<line x1="155" y1="32" x2="155" y2="54" ' + edgeAttrs('b1', prefix, st) + '/>';
          svg += '<path d="M 85 98 L 58 98 L 58 148" ' + edgeAttrs('b2', prefix, st, { isBugEdge: true }) + '/>';
          svg += '<path d="M 225 98 L 252 98 L 252 148" ' + edgeAttrs('b3', prefix, st, { isBugEdge: true }) + '/>';
          svg += drawDecision('d1', 155, 98, 140, 74, ['Sesuai', 'standar?'], st, { isBug: true });
          svg += drawDocument('o1', 58, 174, 98, 42, ['Cetak PDF'], st);
          svg += drawProcess('o2', 252, 174, 98, 38, ['Perbaiki'], st);
        } else {
          svg += '<line x1="155" y1="32" x2="155" y2="54" ' + edgeAttrs('g1', prefix, st) + '/>';
          svg += '<path d="M 85 98 L 58 98 L 58 148" ' + edgeAttrs('g2', prefix, st) + '/>';
          svg += '<path d="M 225 98 L 252 98 L 252 148" ' + edgeAttrs('g3', prefix, st) + '/>';
          svg += drawLabelBadge(68, 82, 'Ya', 'ya');
          svg += drawLabelBadge(242, 82, 'Tidak', 'tidak');
          svg += drawDecision('d1', 155, 98, 140, 74, ['Sesuai', 'standar?'], st);
          svg += drawDocument('o1', 58, 174, 98, 42, ['Cetak PDF'], st);
          svg += drawProcess('o2', 252, 174, 98, 38, ['Perbaiki'], st);
        }
      } else {
        // grid-terminator
        if (mode === 'bad') {
          svg += '<line x1="120" y1="54" x2="165" y2="90" ' + edgeAttrs('b1', prefix, st, { isBugEdge: true }) + '/>';
          svg += '<line x1="165" y1="130" x2="115" y2="164" ' + edgeAttrs('b2', prefix, st, { isBugEdge: true }) + '/>';
          svg += drawProcess('n1', 110, 36, 128, 34, ['Buat diagram'], st);
          svg += drawProcess('n2', 180, 110, 180, 40, ['Cek checklist'], st);
          svg += drawProcess('n3', 110, 184, 108, 30, ['Selesai?'], st, { isBug: true });
        } else {
          svg += '<line x1="155" y1="44" x2="155" y2="70" ' + edgeAttrs('g1', prefix, st) + '/>';
          svg += '<line x1="155" y1="110" x2="155" y2="136" ' + edgeAttrs('g2', prefix, st) + '/>';
          svg += '<line x1="155" y1="176" x2="155" y2="196" ' + edgeAttrs('g3', prefix, st) + '/>';
          svg += drawTerminator('n1', 155, 28, 112, 32, ['MULAI'], st);
          svg += drawProcess('n2', 155, 90, 168, 38, ['Buat diagram alir'], st);
          svg += drawPredefinedProcess('n3', 155, 156, 168, 38, ['Jalankan checklist'], st);
          svg += drawTerminator('n4', 155, 212, 112, 32, ['SELESAI'], st);
        }
      }

      return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Perbandingan Kaidah ' + esc(ruleId) + ' ' + esc(mode) + '">' + svg + '</svg>';
    },

    renderClinicChart: function (fixedIds, activeBugNum, forceDraft) {
      var prefix = 'clinic';
      var w = 590;
      var h = 760;
      var svg = makeDefs(prefix);
      var st = {};

      function isFixed(id) {
        if (forceDraft) return false;
        return Array.isArray(fixedIds) && fixedIds.indexOf(id) !== -1;
      }

      var f1 = isFixed('v1');
      var f2 = isFixed('v2');
      var f3 = isFixed('v3');
      var f4 = isFixed('v4');
      var f5 = isFixed('v5');
      var f6 = isFixed('v6');
      var f7 = isFixed('v7');
      var f8 = isFixed('v8');

      // Edges
      if (f1 && f2) {
        svg += '<line x1="210" y1="44" x2="210" y2="70" ' + edgeAttrs('c-start', prefix, st) + '/>';
      } else if (!f2) {
        // Bug 2: garis masuk pertama mengambang dari atas tanpa simbol asal yang jelas
        svg += '<line x1="210" y1="4" x2="210" y2="68" ' + edgeAttrs('c-float', prefix, st, { isBugEdge: true, clinicBug: 2 }) + '/>';
        svg += drawLabelBadge(334, 52, '[2] Garis masuk mengambang', 'tidak', 2);
      } else if (f2 && !f1) {
        svg += '<line x1="210" y1="44" x2="210" y2="70" ' + edgeAttrs('c-start-pending', prefix, st) + '/>';
      }
      svg += '<line x1="210" y1="126" x2="210" y2="152" ' + edgeAttrs('c-12', prefix, st) + '/>';
      svg += '<line x1="210" y1="196" x2="210" y2="224" ' + edgeAttrs('c-23', prefix, st) + '/>';
      svg += '<line x1="210" y1="268" x2="210" y2="306" ' + edgeAttrs('c-34', prefix, st) + '/>';
      svg += '<line x1="210" y1="354" x2="210" y2="384" ' + edgeAttrs('c-45', prefix, st) + '/>';

      // Decision -> Ya (down to PDF) & Tidak (right to Perbaiki)
      svg += '<line x1="210" y1="472" x2="210" y2="524" ' + edgeAttrs('c-dec-ya', prefix, st, { isBugEdge: !f7, clinicBug: 7 }) + '/>';
      if (f7) {
        svg += drawLabelBadge(232, 496, 'Ya', 'ya', 7);
      } else {
        svg += drawLabelBadge(242, 496, '???', 'neutral', 7);
      }

      svg += '<path d="M 300 428 L 455 428 L 455 466" ' + edgeAttrs('c-dec-no', prefix, st, { isBugEdge: !f7, clinicBug: 7 }) + '/>';
      if (f7) {
        svg += drawLabelBadge(382, 416, 'Tidak', 'tidak', 7);
      } else {
        svg += drawLabelBadge(382, 416, '???', 'neutral', 7);
      }

      if (!f7) {
        // Bug 7: crossing red dashed line cutting across upper nodes back into predef
        svg += '<path d="M 455 466 L 545 466 L 545 246 L 125 246 L 125 330" ' + edgeAttrs('c-cross-bug', prefix, st, { isBugEdge: true, clinicBug: 7 }) + '/>';
      } else {
        // Fixed 7: clean On-page Connector A from Perbaiki up to On-page Connector A beside Audit Checklist
        svg += '<line x1="455" y1="466" x2="455" y2="410" ' + edgeAttrs('c-rev-a', prefix, st) + '/>';
        svg += '<line x1="94" y1="330" x2="112" y2="330" ' + edgeAttrs('c-a-in', prefix, st) + '/>';
        svg += drawOnPageConnector('ca-in', 76, 330, 18, 'A', st, { clinicBug: 7, isSelectedBug: activeBugNum === 7 });
        svg += drawOnPageConnector('ca-out', 455, 390, 18, 'A', st, { clinicBug: 7, isSelectedBug: activeBugNum === 7 });
      }

      if (f8) {
        svg += '<line x1="210" y1="580" x2="210" y2="626" ' + edgeAttrs('c-doc-end', prefix, st) + '/>';
      }

      // Bug 1: Missing MULAI
      if (f1) {
        svg += drawTerminator('n-start', 210, 26, 126, 36, ['MULAI'], st, { clinicBug: 1, isSelectedBug: activeBugNum === 1 });
      } else {
        svg += '<g class="fc-clickable" data-clinic-bug="1">' +
          '<rect x="30" y="10" width="156" height="30" rx="8" fill="#FFF1F2" stroke="#E11D48" stroke-width="1.8" stroke-dasharray="5 3"/>' +
          '<text x="108" y="29" text-anchor="middle" fill="#9F1239" font-size="10.2" font-weight="700">[1] Tanpa Terminator MULAI</text>' +
          '</g>';
      }

      // Bug 3: Preparation
      if (f3) {
        svg += drawPreparation('n-prep', 210, 98, 224, 52, ['Siapkan perangkat', '& panduan'], st, { clinicBug: 3, isSelectedBug: activeBugNum === 3 });
      } else {
        svg += drawProcess('n-prep', 210, 98, 294, 56, ['[3] Siswa duduk di lab lalu buka PC,', 'siapkan lembar & baca panduan simbol...'], st, { isBug: true, clinicBug: 3, isSelectedBug: activeBugNum === 3 });
      }

      // Bug 4: Input/Output
      if (f4) {
        svg += drawIO('n-io', 210, 174, 210, 44, ['INPUT draf prosedur'], st, { clinicBug: 4, isSelectedBug: activeBugNum === 4 });
      } else {
        svg += drawProcess('n-io', 210, 174, 240, 44, ['[4] Terima draf narasi dari guru'], st, { isBug: true, clinicBug: 4, isSelectedBug: activeBugNum === 4 });
      }

      // Bug 5: Process (Draw.io)
      if (f5) {
        svg += drawProcess('n-proc', 210, 246, 200, 44, ['Buat diagram alir'], st, { clinicBug: 5, isSelectedBug: activeBugNum === 5 });
      } else {
        svg += drawIO('n-proc', 210, 246, 236, 44, ['[5] Gambar ulang di Draw.io'], st, { isBug: true, clinicBug: 5, isSelectedBug: activeBugNum === 5 });
      }

      // Bug 6: Predefined Process
      if (f6) {
        svg += drawPredefinedProcess('n-predef', 210, 330, 196, 48, ['Jalankan audit', 'checklist'], st, { clinicBug: 6, isSelectedBug: activeBugNum === 6 });
      } else {
        svg += drawProcess('n-predef', 210, 330, 238, 46, ['[6] Flowchart Standards Checklist'], st, { isBug: true, clinicBug: 6, isSelectedBug: activeBugNum === 6 });
      }

      // Bug 7: Decision + Perbaiki
      svg += drawDecision('n-dec', 210, 428, 180, 88, f7 ? ['Sesuai', 'standar?'] : ['[7] Sudah sesuai', 'standar?'], st, { isBug: !f7, clinicBug: 7, isSelectedBug: activeBugNum === 7 });
      svg += drawProcess('n-rev', 455, 488, 152, 44, ['Perbaiki diagram'], st, { isBug: !f7, clinicBug: 7, isSelectedBug: activeBugNum === 7 });

      // Bug 8 & Bug 1 end: Document PDF + SELESAI
      if (f8) {
        svg += drawDocument('n-doc', 210, 552, 196, 54, ['Cetak dokumen PDF'], st, { clinicBug: 8, isSelectedBug: activeBugNum === 8 });
      } else {
        svg += drawProcess('n-doc', 210, 548, 242, 46, ['[8] Cetak PDF Flowchart Final'], st, { isBug: true, clinicBug: 8, isSelectedBug: activeBugNum === 8 });
      }

      if (f1 && f8) {
        svg += drawTerminator('n-end', 210, 646, 126, 36, ['SELESAI'], st, { clinicBug: 1, isSelectedBug: activeBugNum === 1 });
      } else {
        svg += '<g class="fc-clickable" data-clinic-bug="1">' +
          '<rect x="112" y="616" width="196" height="32" rx="8" fill="#FFF1F2" stroke="#E11D48" stroke-width="2" stroke-dasharray="5 3"/>' +
          '<text x="210" y="636" text-anchor="middle" fill="#9F1239" font-size="11" font-weight="700">[1/8] Tanpa Terminator SELESAI</text>' +
          '</g>';
      }

      return '<svg viewBox="0 0 ' + w + ' ' + ((f1 && f8) ? 684 : 670) + '" width="' + w + '" height="' + ((f1 && f8) ? 684 : 670) + '" role="img" aria-label="Flowchart Clinic Audit 8 Pelanggaran Kaidah Baku">' + svg + '</svg>';
    },

    renderStandardChart: function (slotValues, state) {
      var prefix = 'std';
      var w = 590;
      var h = 710;
      var svg = makeDefs(prefix);
      slotValues = slotValues || {};

      function labelFor(slotKey, fallback) {
        var val = slotValues[slotKey];
        if (!val) return [fallback];
        var parts = String(val).split(':');
        var text = parts.length > 1 ? parts.slice(1).join(':').trim() : val;
        return wrapLines(text, 20);
      }

      // Title banner if highlighted in Checklist 1
      if (isNodeHighlighted('title-banner', state)) {
        svg += '<rect x="65" y="4" width="460" height="24" rx="6" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>';
        svg += '<text x="295" y="20" text-anchor="middle" fill="#1E40AF" font-size="11" font-weight="700">Process Flowchart: Pembuatan &amp; Revisi Dokumen (Simbol Baku)</text>';
      }

      // Edges
      svg += '<line x1="210" y1="68" x2="210" y2="92" ' + edgeAttrs('e-start-prep', prefix, state) + '/>';
      svg += '<line x1="210" y1="146" x2="210" y2="170" ' + edgeAttrs('e-prep-io', prefix, state) + '/>';
      svg += '<line x1="210" y1="214" x2="210" y2="238" ' + edgeAttrs('e-io-proc', prefix, state) + '/>';
      svg += '<line x1="210" y1="282" x2="210" y2="310" ' + edgeAttrs('e-proc-predef', prefix, state) + '/>';
      svg += '<line x1="210" y1="360" x2="210" y2="390" ' + edgeAttrs('e-predef-dec', prefix, state) + '/>';

      // Connector A into Predefined Process
      svg += '<line x1="94" y1="335" x2="110" y2="335" ' + edgeAttrs('e-conna-predef', prefix, state) + '/>';

      // Decision -> Tidak (right) -> Perbaiki -> Connector A out
      svg += '<path d="M 300 434 L 460 434 L 460 480" ' + edgeAttrs('e-dec-tidak', prefix, state) + '/>';
      svg += drawLabelBadge(382, 422, 'Tidak', 'tidak');
      svg += '<line x1="460" y1="480" x2="460" y2="416" ' + edgeAttrs('e-rev-conna', prefix, state) + '/>';

      // Decision -> Ya (down) -> Document -> SELESAI
      svg += '<line x1="210" y1="478" x2="210" y2="528" ' + edgeAttrs('e-dec-ya', prefix, state) + '/>';
      svg += drawLabelBadge(234, 502, 'Ya', 'ya');
      svg += '<line x1="210" y1="584" x2="210" y2="628" ' + edgeAttrs('e-doc-end', prefix, state) + '/>';

      // Nodes
      svg += drawTerminator('start', 210, 50, 126, 36, ['MULAI'], state);
      svg += drawPreparation('prep', 210, 119, 224, 52, labelFor('slot1', '??? (Preparation)'), state);
      svg += drawIO('io', 210, 192, 210, 44, labelFor('slot2', 'INPUT draf prosedur'), state);
      svg += drawProcess('proc', 210, 260, 200, 44, ['Buat diagram alir'], state);

      svg += drawOnPageConnector('conn-in', 76, 335, 18, slotValues.slot4 ? 'A' : '?', state);
      svg += drawPredefinedProcess('predef', 210, 335, 198, 50, labelFor('slot3', '??? (Predefined)'), state);

      svg += drawDecision('dec', 210, 434, 180, 88, ['Sesuai', 'standar?'], state);
      svg += drawProcess('revisi', 460, 504, 152, 46, ['Perbaiki diagram'], state);
      svg += drawOnPageConnector('conn-out', 460, 396, 18, slotValues.slot4 ? 'A' : '?', state);

      svg += drawDocument('doc', 210, 556, 202, 54, labelFor('slot5', 'Cetak dokumen PDF'), state);
      svg += drawTerminator('end', 210, 648, 126, 36, ['SELESAI'], state);

      return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Flowchart Simbol Baku Lab PPLG">' + svg + '</svg>';
    },

    renderSnippetAuditChart: function (showFixed) {
      var prefix = 'snip-' + (showFixed ? 'ok' : 'bad');
      var w = 360;
      var h = showFixed ? 300 : 210;
      var svg = makeDefs(prefix);
      var st = {};

      if (!showFixed) {
        svg += '<line x1="180" y1="86" x2="180" y2="118" ' + edgeAttrs('s1', prefix, st, { noArrow: true, isBugEdge: true }) + '/>';
        svg += drawIO('sn1', 180, 58, 240, 50, ['Susun tata letak', 'simbol di Draw.io'], st, { isBug: true });
        svg += drawDecision('sn2', 180, 158, 180, 78, ['Cetak PDF', 'Final'], st, { isBug: true });
      } else {
        svg += '<line x1="180" y1="46" x2="180" y2="74" ' + edgeAttrs('f1', prefix, st) + '/>';
        svg += '<line x1="180" y1="122" x2="180" y2="150" ' + edgeAttrs('f2', prefix, st) + '/>';
        svg += '<line x1="180" y1="206" x2="180" y2="236" ' + edgeAttrs('f3', prefix, st) + '/>';
        svg += drawTerminator('fn1', 180, 28, 120, 34, ['MULAI'], st);
        svg += drawProcess('fn2', 180, 98, 224, 46, ['Susun tata letak simbol'], st);
        svg += drawDocument('fn3', 180, 178, 196, 52, ['Cetak PDF Final'], st);
        svg += drawTerminator('fn4', 180, 256, 120, 34, ['SELESAI'], st);
      }

      return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Potongan Diagram Audit">' + svg + '</svg>';
    }
  };
})();

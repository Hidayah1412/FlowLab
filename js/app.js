(function () {
  'use strict';

  var STORAGE_KEY = 'flowlab_progress_v1';
  var DATA = window.FlowLabData;
  var SVG = window.FlowLabSVG;

  function loadState() {
    var fallback = {
      activeModule: 1,
      completedModules: [],
      solvedBugs: [],
      koperasiSolved: false,
      finalQuizScore: null
    };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return {
        activeModule: Number(parsed.activeModule) || 1,
        completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
        solvedBugs: Array.isArray(parsed.solvedBugs) ? parsed.solvedBugs : [],
        koperasiSolved: Boolean(parsed.koperasiSolved),
        finalQuizScore: typeof parsed.finalQuizScore === 'number' ? parsed.finalQuizScore : null
      };
    } catch (e) {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Abaikan jika penyimpanan lokal diblokir
    }
  }

  var state = loadState();
  var activeTimers = { seq: null, branch: null };

  function clearTimers() {
    if (activeTimers.seq) {
      clearInterval(activeTimers.seq);
      activeTimers.seq = null;
    }
    if (activeTimers.branch) {
      clearInterval(activeTimers.branch);
      activeTimers.branch = null;
    }
    var seqPlay = document.getElementById('seq-play-btn');
    if (seqPlay) seqPlay.textContent = 'Jalankan Otomatis';
    var brPlay = document.getElementById('branch-play-btn');
    if (brPlay) brPlay.textContent = 'Jalankan Otomatis';
  }

  function formatRupiah(num) {
    var n = Math.round(Number(num) || 0);
    var sign = n < 0 ? '-' : '';
    var abs = Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return sign + 'Rp' + abs;
  }

  function parseRupiah(str) {
    if (str === null || str === undefined) return NaN;
    var trimmed = String(str).trim();
    if (!trimmed) return NaN;
    var cleaned = trimmed.replace(/rp/gi, '').replace(/[\s.,]/g, '');
    if (!/^-?\d+$/.test(cleaned)) return NaN;
    return parseInt(cleaned, 10);
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function markModuleDone(modId) {
    if (state.completedModules.indexOf(modId) === -1) {
      state.completedModules.push(modId);
      state.completedModules.sort(function (a, b) { return a - b; });
      saveState();
      renderNavigation();
      updateProgressUI();
    }
  }

  function setFeedback(el, type, html) {
    if (!el) return;
    el.className = 'feedback-box feedback-' + type;
    el.innerHTML = html;
    el.classList.remove('hidden');
  }

  function hideFeedback(el) {
    if (!el) return;
    el.classList.add('hidden');
  }

  function updateProgressUI() {
    var total = DATA.modules.length;
    var done = state.completedModules.length;
    var pct = Math.round((done / total) * 100);
    document.getElementById('progress-label').textContent = done + '/' + total + ' Modul Selesai';
    document.getElementById('progress-pct').textContent = pct + '%';
    document.getElementById('progress-fill').style.width = pct + '%';
    document.getElementById('progress-track').setAttribute('aria-valuenow', String(pct));
  }

  function renderNavigation() {
    var nav = document.getElementById('module-nav');
    nav.innerHTML = '';
    DATA.modules.forEach(function (m) {
      var isDone = state.completedModules.indexOf(m.id) !== -1;
      var isActive = state.activeModule === m.id;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-item' + (isActive ? ' active' : '') + (isDone ? ' done' : '');
      btn.innerHTML =
        '<span class="nav-num">' + (isDone ? '✓' : m.id) + '</span>' +
        '<span class="nav-label">' + m.shortTitle + '</span>' +
        (isDone ? '<span class="nav-check">Selesai</span>' : '');
      btn.addEventListener('click', function () {
        switchModule(m.id);
      });
      nav.appendChild(btn);
    });
  }

  function switchModule(modId) {
    clearTimers();
    state.activeModule = modId;
    saveState();

    var panels = document.querySelectorAll('.module-panel');
    panels.forEach(function (p) {
      if (Number(p.getAttribute('data-module')) === modId) {
        p.classList.add('active');
      } else {
        p.classList.remove('active');
      }
    });
    renderNavigation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* =========================================================
     MODUL 1: IPO
     ========================================================= */
  var ipoAssignments = {}; // itemId -> 'bank' | 'input' | 'process' | 'output'
  var ipoSelectedId = null;

  function initIpo() {
    DATA.ipoItems.forEach(function (item) {
      ipoAssignments[item.id] = 'bank';
    });
    ipoSelectedId = null;
    renderIpo();
    hideFeedback(document.getElementById('ipo-feedback'));
  }

  function renderIpo(checked) {
    var bankEl = document.getElementById('ipo-bank');
    var inEl = document.getElementById('ipo-bucket-input');
    var procEl = document.getElementById('ipo-bucket-process');
    var outEl = document.getElementById('ipo-bucket-output');
    bankEl.innerHTML = '';
    inEl.innerHTML = '';
    procEl.innerHTML = '';
    outEl.innerHTML = '';

    var containers = {
      bank: bankEl,
      input: inEl,
      process: procEl,
      output: outEl
    };

    var items = shuffleArray(DATA.ipoItems);
    // Pertahankan urutan stabil setelah diinisialisasi jika bukan reset
    if (window._ipoOrder) {
      items = window._ipoOrder.map(function (id) {
        return DATA.ipoItems.find(function (x) { return x.id === id; });
      });
    } else {
      window._ipoOrder = items.map(function (x) { return x.id; });
    }

    items.forEach(function (item) {
      var dest = ipoAssignments[item.id] || 'bank';
      var chip = document.createElement('div');
      chip.className = 'ipo-chip';
      chip.draggable = true;
      chip.textContent = item.label;
      chip.dataset.id = item.id;

      if (ipoSelectedId === item.id) {
        chip.classList.add('selected');
      }
      if (checked && dest !== 'bank') {
        chip.classList.add(dest === item.category ? 'is-correct' : 'is-wrong');
      }

      chip.addEventListener('click', function (e) {
        e.stopPropagation();
        ipoSelectedId = ipoSelectedId === item.id ? null : item.id;
        renderIpo(false);
      });

      chip.addEventListener('dragstart', function (e) {
        e.dataTransfer.setData('text/plain', item.id);
        ipoSelectedId = item.id;
      });

      containers[dest].appendChild(chip);
    });
  }

  function bindIpoEvents() {
    var zones = document.querySelectorAll('[data-bucket]');
    zones.forEach(function (zone) {
      zone.addEventListener('dragover', function (e) {
        e.preventDefault();
        zone.classList.add('drag-over');
      });
      zone.addEventListener('dragleave', function () {
        zone.classList.remove('drag-over');
      });
      zone.addEventListener('drop', function (e) {
        e.preventDefault();
        zone.classList.remove('drag-over');
        var id = e.dataTransfer.getData('text/plain') || ipoSelectedId;
        var targetBucket = zone.getAttribute('data-bucket');
        if (id && targetBucket) {
          ipoAssignments[id] = targetBucket;
          ipoSelectedId = null;
          renderIpo(false);
        }
      });
      zone.addEventListener('click', function () {
        if (ipoSelectedId) {
          var targetBucket = zone.getAttribute('data-bucket');
          ipoAssignments[ipoSelectedId] = targetBucket;
          ipoSelectedId = null;
          renderIpo(false);
        }
      });
    });

    document.getElementById('ipo-reset-btn').addEventListener('click', function () {
      window._ipoOrder = shuffleArray(DATA.ipoItems).map(function (x) { return x.id; });
      initIpo();
    });

    document.getElementById('ipo-check-btn').addEventListener('click', function () {
      var fb = document.getElementById('ipo-feedback');
      var unassigned = DATA.ipoItems.filter(function (i) { return ipoAssignments[i.id] === 'bank'; });
      if (unassigned.length > 0) {
        renderIpo(false);
        setFeedback(fb, 'info', 'Masih ada <strong>' + unassigned.length + ' kartu</strong> di Bank Kartu. Pindahkan semua kartu ke Input, Process, atau Output terlebih dahulu.');
        return;
      }

      var correctCount = 0;
      var wrongNotes = [];
      DATA.ipoItems.forEach(function (item) {
        if (ipoAssignments[item.id] === item.category) {
          correctCount++;
        } else {
          wrongNotes.push('<li><strong>' + item.label + '</strong>: ' + item.reason + '</li>');
        }
      });

      renderIpo(true);
      if (correctCount === DATA.ipoItems.length) {
        markModuleDone(1);
        setFeedback(fb, 'success', '<strong>Luar biasa! 8/8 klasifikasi IPO tepat.</strong> Anda telah memahami pemetaan data masukan, pengolahan, dan keluaran kasus Kasir Kantin.');
      } else {
        setFeedback(fb, 'error', '<strong>Skor: ' + correctCount + '/8.</strong> Perhatikan penjelasan item yang masih keliru:<ul style="margin:6px 0 0 18px;">' + wrongNotes.join('') + '</ul>');
      }
    });
  }

  /* =========================================================
     MODUL 2: 5 SIMBOL STANDAR
     ========================================================= */
  var activeSymbolId = 'terminator';
  var symbolQuizAnswers = {};

  function renderSymbolGallery() {
    var cardsEl = document.getElementById('symbol-cards');
    var detailEl = document.getElementById('symbol-detail-panel');
    cardsEl.innerHTML = '';

    DATA.symbols.forEach(function (sym) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'symbol-pick-card' + (sym.id === activeSymbolId ? ' active' : '');
      card.innerHTML =
        SVG.renderSymbolIcon(sym.id, false) +
        '<div class="symbol-pick-name">' + sym.name + '</div>' +
        '<div class="symbol-pick-shape">' + sym.shape + ' • ' + sym.colorLabel + '</div>';
      card.addEventListener('click', function () {
        activeSymbolId = sym.id;
        renderSymbolGallery();
      });
      cardsEl.appendChild(card);
    });

    var current = DATA.symbols.find(function (s) { return s.id === activeSymbolId; }) || DATA.symbols[0];
    detailEl.innerHTML =
      '<div class="symbol-detail-preview">' + SVG.renderSymbolIcon(current.id, true) + '</div>' +
      '<h3 style="margin-bottom:8px;">' + current.name + ' (' + current.shape + ')</h3>' +
      '<table class="symbol-meta-table">' +
      '<tr><th>Warna UI</th><td>' + current.colorLabel + '</td></tr>' +
      '<tr><th>Fungsi Utama</th><td>' + current.functionText + '</td></tr>' +
      '<tr><th>Contoh Teks</th><td><code>' + current.exampleText + '</code></td></tr>' +
      '<tr><th>Catatan Praktis</th><td>' + current.tip + '</td></tr>' +
      '</table>';
  }

  function renderSymbolQuiz() {
    var listEl = document.getElementById('symbol-quiz-list');
    var fbEl = document.getElementById('symbol-quiz-feedback');
    listEl.innerHTML = '';

    var correctCount = 0;
    var answeredCount = 0;

    DATA.symbolQuiz.forEach(function (q, idx) {
      var chosen = symbolQuizAnswers[q.id];
      if (chosen) {
        answeredCount++;
        if (chosen === q.answer) correctCount++;
      }

      var row = document.createElement('div');
      row.className = 'symbol-quiz-row';

      var prompt = document.createElement('div');
      prompt.className = 'symbol-quiz-prompt';
      prompt.innerHTML = '<div><strong>' + (idx + 1) + '.</strong> Instruksi: <code>' + q.instruction + '</code></div>';

      var choicesDiv = document.createElement('div');
      choicesDiv.className = 'symbol-quiz-choices';

      DATA.symbols.forEach(function (sym) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-pill';
        btn.textContent = sym.name + ' (' + sym.shape + ')';
        if (chosen === sym.id) {
          btn.classList.add(chosen === q.answer ? 'selected-correct' : 'selected-wrong');
        }
        btn.addEventListener('click', function () {
          symbolQuizAnswers[q.id] = sym.id;
          renderSymbolQuiz();
        });
        choicesDiv.appendChild(btn);
      });

      row.appendChild(prompt);
      row.appendChild(choicesDiv);

      if (chosen) {
        var exp = document.createElement('div');
        exp.className = 'mini-explain ' + (chosen === q.answer ? 'feedback-success' : 'feedback-error');
        exp.textContent = (chosen === q.answer ? '✓ Tepat! ' : '✕ Kurang tepat. ') + q.explain;
        row.appendChild(exp);
      }

      listEl.appendChild(row);
    });

    if (answeredCount === DATA.symbolQuiz.length) {
      if (correctCount === DATA.symbolQuiz.length) {
        markModuleDone(2);
        setFeedback(fbEl, 'success', '<strong>Sempurna! 5/5 simbol dikuasai.</strong> Modul 2 ditandai selesai.');
      } else {
        setFeedback(fbEl, 'info', 'Skor Tebak Simbol Anda: <strong>' + correctCount + '/5</strong>. Perbaiki pilihan yang bertanda merah untuk menuntaskan Modul 2.');
      }
    } else {
      hideFeedback(fbEl);
    }
  }

  /* =========================================================
     MODUL 3: ALUR SEKUENSIAL
     ========================================================= */
  var seqUserOrder = [];
  var seqSimStep = 0;

  function shuffleSeqOrder() {
    var arr = shuffleArray(DATA.sequentialSteps);
    // Pastikan tidak langsung terurut sempurna saat diacak
    if (arr.every(function (item, idx) { return item.order === idx + 1; })) {
      var tmp = arr[1];
      arr[1] = arr[2];
      arr[2] = tmp;
    }
    seqUserOrder = arr;
    renderSeqSortable(false);
    hideFeedback(document.getElementById('seq-feedback'));
  }

  function renderSeqSortable(showCheck) {
    var listEl = document.getElementById('seq-sortable-list');
    listEl.innerHTML = '';

    seqUserOrder.forEach(function (step, idx) {
      var li = document.createElement('li');
      li.className = 'seq-item';
      li.draggable = true;
      li.dataset.index = String(idx);

      if (showCheck) {
        li.classList.add(step.order === idx + 1 ? 'seq-correct' : 'seq-wrong');
      }

      li.innerHTML =
        '<div class="seq-item-main">' +
        '<span class="seq-step-num">' + (idx + 1) + '</span>' +
        '<span class="seq-type-tag ' + step.tagClass + '">' + step.typeLabel + '</span>' +
        '<span class="seq-item-label">' + step.text + '</span>' +
        '</div>' +
        '<div class="seq-arrows">' +
        '<button type="button" class="icon-btn" data-move="-1" title="Naikkan" ' + (idx === 0 ? 'disabled' : '') + '>↑</button>' +
        '<button type="button" class="icon-btn" data-move="1" title="Turunkan" ' + (idx === seqUserOrder.length - 1 ? 'disabled' : '') + '>↓</button>' +
        '</div>';

      li.querySelectorAll('.icon-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var delta = Number(btn.getAttribute('data-move'));
          var target = idx + delta;
          if (target >= 0 && target < seqUserOrder.length) {
            var temp = seqUserOrder[idx];
            seqUserOrder[idx] = seqUserOrder[target];
            seqUserOrder[target] = temp;
            renderSeqSortable(false);
          }
        });
      });

      li.addEventListener('dragstart', function (e) {
        e.dataTransfer.setData('text/plain', String(idx));
      });
      li.addEventListener('dragover', function (e) {
        e.preventDefault();
      });
      li.addEventListener('drop', function (e) {
        e.preventDefault();
        var fromIdx = Number(e.dataTransfer.getData('text/plain'));
        if (!isNaN(fromIdx) && fromIdx !== idx) {
          var moved = seqUserOrder.splice(fromIdx, 1)[0];
          seqUserOrder.splice(idx, 0, moved);
          renderSeqSortable(false);
        }
      });

      listEl.appendChild(li);
    });
  }

  function checkSeqOrder() {
    var fbEl = document.getElementById('seq-feedback');
    renderSeqSortable(true);

    var isPerfect = seqUserOrder.every(function (s, idx) { return s.order === idx + 1; });
    if (isPerfect) {
      markModuleDone(3);
      setFeedback(fbEl, 'success', '<strong>Urutan Sempurna (6/6)!</strong> Alur sekuensial berjalan logis dari <code>MULAI</code>, menerima input, menghitung <code>totalBayar</code>, lalu <code>kembalian</code>, menampilkan struk, dan <code>SELESAI</code>.');
      return;
    }

    // Beri diagnosis ketergantungan variabel
    var pos = {};
    seqUserOrder.forEach(function (s, idx) { pos[s.id] = idx; });
    var hints = [];
    if (pos['seq-1'] !== 0) hints.push('Flowchart harus diawali oleh <code>MULAI</code>.');
    if (pos['seq-6'] !== 5) hints.push('Flowchart harus diakhiri oleh <code>SELESAI</code>.');
    if (pos['seq-3'] < pos['seq-2']) hints.push('<code>totalBayar = harga * jumlah</code> tidak bisa dihitung sebelum <code>INPUT harga, jumlah, uangBayar</code>.');
    if (pos['seq-4'] < pos['seq-3']) hints.push('<code>kembalian = uangBayar - totalBayar</code> bergantung pada nilai <code>totalBayar</code> sehingga harus berada setelahnya.');
    if (pos['seq-5'] < pos['seq-4']) hints.push('<code>TAMPILKAN</code> harus diletakkan setelah seluruh proses perhitungan selesai.');

    setFeedback(fbEl, 'error', '<strong>Urutan masih keliru.</strong><ul style="margin:6px 0 0 18px;">' + hints.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul>');
  }

  function renderSeqSim() {
    var harga = Math.max(0, Number(document.getElementById('seq-input-harga').value) || 0);
    var jumlah = Math.max(0, Number(document.getElementById('seq-input-jumlah').value) || 0);
    var uang = Math.max(0, Number(document.getElementById('seq-input-uang').value) || 0);
    var totalBayar = harga * jumlah;
    var kembalian = uang - totalBayar;

    var stepIds = [null, 'seq-1', 'seq-2', 'seq-3', 'seq-4', 'seq-5', 'seq-6'];
    var edgesByStep = [
      [],
      [],
      ['e1'],
      ['e1', 'e2'],
      ['e1', 'e2', 'e3'],
      ['e1', 'e2', 'e3', 'e4'],
      ['e1', 'e2', 'e3', 'e4', 'e5']
    ];

    var svgState = {
      activeNode: stepIds[seqSimStep],
      visitedEdges: edgesByStep[seqSimStep]
    };
    document.getElementById('seq-svg-wrap').innerHTML = SVG.renderSequentialChart(svgState);

    var narrations = [
      'Tekan "Langkah Berikutnya" atau "Jalankan Otomatis" untuk memulai eksekusi dari MULAI.',
      'Langkah 1 (Terminator): Program kasir reguler dimulai (MULAI).',
      'Langkah 2 (Input): Sistem membaca nilai harga = ' + formatRupiah(harga) + ', jumlah = ' + jumlah + ', dan uangBayar = ' + formatRupiah(uang) + '.',
      'Langkah 3 (Process): Menghitung totalBayar = ' + formatRupiah(harga) + ' × ' + jumlah + ' = ' + formatRupiah(totalBayar) + '.',
      'Langkah 4 (Process): Menghitung kembalian = ' + formatRupiah(uang) + ' - ' + formatRupiah(totalBayar) + ' = ' + formatRupiah(kembalian) + '.',
      'Langkah 5 (Output): Menampilkan totalBayar (' + formatRupiah(totalBayar) + ') dan kembalian (' + formatRupiah(kembalian) + ') ke layar/struk.',
      'Langkah 6 (Terminator): Algoritma sekuensial selesai dieksekusi (SELESAI).'
    ];
    document.getElementById('seq-step-narration').textContent = narrations[seqSimStep];

    var vars = [
      { name: 'harga', val: seqSimStep >= 2 ? formatRupiah(harga) : '—', upd: seqSimStep === 2 },
      { name: 'jumlah', val: seqSimStep >= 2 ? String(jumlah) : '—', upd: seqSimStep === 2 },
      { name: 'uangBayar', val: seqSimStep >= 2 ? formatRupiah(uang) : '—', upd: seqSimStep === 2 },
      { name: 'totalBayar', val: seqSimStep >= 3 ? formatRupiah(totalBayar) : '—', upd: seqSimStep === 3 },
      { name: 'kembalian', val: seqSimStep >= 4 ? formatRupiah(kembalian) : '—', upd: seqSimStep === 4 }
    ];
    document.getElementById('seq-vars').innerHTML = vars.map(function (v) {
      return '<div class="var-cell' + (v.upd ? ' updated' : '') + '"><span class="var-name">' + v.name + '</span><span class="var-val">' + v.val + '</span></div>';
    }).join('');

    var receiptEl = document.getElementById('seq-receipt');
    if (seqSimStep >= 5) {
      receiptEl.innerHTML =
        '<div class="receipt-head">STRUK KASIR REGULER</div>' +
        '<div class="receipt-row"><span>Harga × Jumlah</span><span>' + formatRupiah(harga) + ' × ' + jumlah + '</span></div>' +
        '<div class="receipt-row receipt-total"><span>Total Bayar</span><span>' + formatRupiah(totalBayar) + '</span></div>' +
        '<div class="receipt-row"><span>Uang Bayar</span><span>' + formatRupiah(uang) + '</span></div>' +
        '<div class="receipt-row"><span>Kembalian</span><span>' + formatRupiah(kembalian) + '</span></div>';
    } else {
      receiptEl.innerHTML = '<div class="receipt-head">STRUK KASIR REGULER</div><div class="receipt-body muted">Menunggu langkah TAMPILKAN...</div>';
    }
  }

  function bindSeqEvents() {
    document.getElementById('seq-shuffle-btn').addEventListener('click', shuffleSeqOrder);
    document.getElementById('seq-check-btn').addEventListener('click', checkSeqOrder);

    document.getElementById('seq-step-btn').addEventListener('click', function () {
      if (seqSimStep < 6) {
        seqSimStep++;
      } else {
        seqSimStep = 1;
      }
      renderSeqSim();
    });

    document.getElementById('seq-sim-reset-btn').addEventListener('click', function () {
      clearTimers();
      seqSimStep = 0;
      renderSeqSim();
    });

    document.getElementById('seq-play-btn').addEventListener('click', function () {
      var btn = document.getElementById('seq-play-btn');
      if (activeTimers.seq) {
        clearTimers();
        return;
      }
      if (seqSimStep >= 6) seqSimStep = 0;
      btn.textContent = 'Jeda';
      activeTimers.seq = setInterval(function () {
        if (seqSimStep < 6) {
          seqSimStep++;
          renderSeqSim();
        } else {
          clearTimers();
        }
      }, 850);
    });

    ['seq-input-harga', 'seq-input-jumlah', 'seq-input-uang'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', function () {
        clearTimers();
        seqSimStep = 0;
        renderSeqSim();
      });
    });
  }

  /* =========================================================
     MODUL 4: PERCABANGAN DECISION
     ========================================================= */
  var branchMode = 'promo'; // 'promo' | 'lanjutan'
  var branchTrace = [];
  var branchStepIdx = -1;

  function buildBranchTrace() {
    var sub = Math.max(0, Number(document.getElementById('branch-input-subtotal').value) || 0);
    var uang = Math.max(0, Number(document.getElementById('branch-input-uang').value) || 0);
    var trace = [];
    var edges = [];

    function pushStep(nodeId, edgeToAdd, narration, vars, receiptReady) {
      if (edgeToAdd) edges = edges.concat([edgeToAdd]);
      trace.push({
        nodeId: nodeId,
        visitedEdges: edges.slice(),
        narration: narration,
        vars: Object.assign({}, vars),
        receiptReady: Boolean(receiptReady)
      });
    }

    var vars = { subtotal: null, diskon: null, totalBayar: null, uangBayar: null, selisihLabel: null, selisihVal: null };

    pushStep('start', null, 'Mulai eksekusi flowchart percabangan kasir kantin.', vars);
    vars.subtotal = sub;
    pushStep('in-sub', 'e-start-in', 'INPUT subtotal = ' + formatRupiah(sub) + '.', vars);

    var diskon = 0;
    if (sub >= 50000) {
      pushStep('d1', 'e-in-d1', 'Uji Decision 1: Apakah subtotal (' + formatRupiah(sub) + ') >= Rp50.000? Hasil: YA (True).', vars);
      diskon = Math.round(sub * 0.20);
      vars.diskon = diskon;
      pushStep('p1', 'e-d1-ya', 'Masuk cabang Diskon 20%: diskon = ' + formatRupiah(sub) + ' × 0.20 = ' + formatRupiah(diskon) + '. Langsung menuju penggabungan!', vars);
      edges.push('e-p1-merge');
    } else {
      pushStep('d1', 'e-in-d1', 'Uji Decision 1: Apakah subtotal (' + formatRupiah(sub) + ') >= Rp50.000? Hasil: TIDAK (False). Lanjut ke Decision 2.', vars);
      if (sub >= 25000) {
        pushStep('d2', 'e-d1-tidak', 'Uji Decision 2: Apakah subtotal (' + formatRupiah(sub) + ') >= Rp25.000? Hasil: YA (True).', vars);
        diskon = Math.round(sub * 0.10);
        vars.diskon = diskon;
        pushStep('p2', 'e-d2-ya', 'Masuk cabang Diskon 10%: diskon = ' + formatRupiah(sub) + ' × 0.10 = ' + formatRupiah(diskon) + '.', vars);
        edges.push('e-p2-merge');
      } else {
        pushStep('d2', 'e-d1-tidak', 'Uji Decision 2: Apakah subtotal (' + formatRupiah(sub) + ') >= Rp25.000? Hasil: TIDAK (False).', vars);
        diskon = 0;
        vars.diskon = 0;
        pushStep('p3', 'e-d2-tidak', 'Tidak memenuhi syarat promo (< Rp25.000): diskon = Rp0.', vars);
        edges.push('e-p3-merge');
      }
    }

    var totalBayar = sub - diskon;
    vars.totalBayar = totalBayar;
    pushStep('tot', null, 'Setelah cabang digabungkan: totalBayar = ' + formatRupiah(sub) + ' - ' + formatRupiah(diskon) + ' = ' + formatRupiah(totalBayar) + '.', vars);

    if (branchMode === 'promo') {
      pushStep('out-promo', 'e-tot-out', 'TAMPILKAN subtotal, diskon, dan totalBayar (' + formatRupiah(totalBayar) + ').', vars, true);
      pushStep('end', 'e-out-end', 'SELESAI. Simulasi Promo Diskon selesai.', vars, true);
    } else {
      vars.uangBayar = uang;
      pushStep('in-uang', 'e-tot-uang', 'INPUT uangBayar = ' + formatRupiah(uang) + '.', vars);
      if (uang >= totalBayar) {
        pushStep('d3', 'e-uang-d3', 'Uji Decision 3: Apakah uangBayar (' + formatRupiah(uang) + ') >= totalBayar (' + formatRupiah(totalBayar) + ')? Hasil: YA (True).', vars);
        var kembalian = uang - totalBayar;
        vars.selisihLabel = 'Kembalian';
        vars.selisihVal = kembalian;
        pushStep('p-kemb', 'e-d3-ya', 'Uang cukup: kembalian = ' + formatRupiah(uang) + ' - ' + formatRupiah(totalBayar) + ' = ' + formatRupiah(kembalian) + '.', vars);
        pushStep('out-kemb', 'e-kemb-out', 'TAMPILKAN "Kembalian ' + formatRupiah(kembalian) + '".', vars, true);
        pushStep('end', 'e-outk-end', 'SELESAI. Transaksi lunas.', vars, true);
      } else {
        pushStep('d3', 'e-uang-d3', 'Uji Decision 3: Apakah uangBayar (' + formatRupiah(uang) + ') >= totalBayar (' + formatRupiah(totalBayar) + ')? Hasil: TIDAK (False).', vars);
        var kurang = totalBayar - uang;
        vars.selisihLabel = 'Uang Kurang';
        vars.selisihVal = kurang;
        pushStep('p-kur', 'e-d3-tidak', 'Uang belum cukup: kurang = ' + formatRupiah(totalBayar) + ' - ' + formatRupiah(uang) + ' = ' + formatRupiah(kurang) + '.', vars);
        pushStep('out-kur', 'e-kur-out', 'TAMPILKAN "Uang Kurang ' + formatRupiah(kurang) + '".', vars, true);
        pushStep('end', 'e-outkur-end', 'SELESAI. Pembeli diminta menambah kekurangan.', vars, true);
      }
    }

    return trace;
  }

  function renderBranchSim() {
    if (branchTrace.length === 0) branchTrace = buildBranchTrace();
    var current = branchStepIdx >= 0 ? branchTrace[branchStepIdx] : null;

    var svgState = current
      ? { activeNode: current.nodeId, visitedEdges: current.visitedEdges }
      : { activeNode: null, visitedEdges: [] };
    document.getElementById('branch-svg-wrap').innerHTML = SVG.renderDiscountChart(branchMode, svgState);

    var narrEl = document.getElementById('branch-narration');
    narrEl.textContent = current
      ? current.narration
      : 'Pilih nilai uji atau masukkan nominal subtotal, lalu tekan Langkah Berikutnya atau Jalankan Otomatis.';

    var v = current ? current.vars : {};
    var varItems = [
      { name: 'subtotal', val: v.subtotal !== null && v.subtotal !== undefined ? formatRupiah(v.subtotal) : '—' },
      { name: 'diskon', val: v.diskon !== null && v.diskon !== undefined ? formatRupiah(v.diskon) : '—' },
      { name: 'totalBayar', val: v.totalBayar !== null && v.totalBayar !== undefined ? formatRupiah(v.totalBayar) : '—' }
    ];
    if (branchMode === 'lanjutan') {
      varItems.push({ name: 'uangBayar', val: v.uangBayar !== null && v.uangBayar !== undefined ? formatRupiah(v.uangBayar) : '—' });
      if (v.selisihLabel) {
        varItems.push({ name: v.selisihLabel, val: formatRupiah(v.selisihVal) });
      }
    }

    document.getElementById('branch-vars').innerHTML = varItems.map(function (item) {
      return '<div class="var-cell"><span class="var-name">' + item.name + '</span><span class="var-val">' + item.val + '</span></div>';
    }).join('');

    var recEl = document.getElementById('branch-receipt');
    if (current && current.receiptReady) {
      var extra = '';
      if (branchMode === 'lanjutan') {
        extra =
          '<div class="receipt-row"><span>Uang Bayar</span><span>' + formatRupiah(v.uangBayar) + '</span></div>' +
          '<div class="' + (v.selisihLabel === 'Kembalian' ? 'receipt-status-ok' : 'receipt-status-warn') + '">' +
          v.selisihLabel + ': ' + formatRupiah(v.selisihVal) +
          '</div>';
      }
      recEl.innerHTML =
        '<div class="receipt-head">STRUK KANTIN SEKOLAH</div>' +
        '<div class="receipt-row"><span>Subtotal</span><span>' + formatRupiah(v.subtotal) + '</span></div>' +
        '<div class="receipt-row"><span>Diskon</span><span>-' + formatRupiah(v.diskon) + '</span></div>' +
        '<div class="receipt-row receipt-total"><span>Total Bayar</span><span>' + formatRupiah(v.totalBayar) + '</span></div>' +
        extra;
      markModuleDone(4);
    } else {
      recEl.innerHTML = '<div class="receipt-head">STRUK KANTIN SEKOLAH</div><div class="receipt-body muted">Struk akan tampil saat mencapai blok TAMPILKAN.</div>';
    }
  }

  function resetBranchSim() {
    clearTimers();
    branchStepIdx = -1;
    branchTrace = buildBranchTrace();
    renderBranchSim();
  }

  function bindBranchEvents() {
    document.querySelectorAll('[data-branch-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-branch-mode]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        branchMode = btn.getAttribute('data-branch-mode');
        var uangField = document.getElementById('branch-uang-field');
        if (branchMode === 'lanjutan') {
          uangField.classList.remove('hidden');
        } else {
          uangField.classList.add('hidden');
        }
        resetBranchSim();
      });
    });

    document.querySelectorAll('[data-preset-sub]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        document.getElementById('branch-input-subtotal').value = chip.getAttribute('data-preset-sub');
        document.getElementById('branch-input-uang').value = chip.getAttribute('data-preset-uang');
        resetBranchSim();
      });
    });

    ['branch-input-subtotal', 'branch-input-uang'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', resetBranchSim);
    });

    document.getElementById('branch-reset-btn').addEventListener('click', resetBranchSim);

    document.getElementById('branch-step-btn').addEventListener('click', function () {
      if (branchTrace.length === 0) branchTrace = buildBranchTrace();
      if (branchStepIdx < branchTrace.length - 1) {
        branchStepIdx++;
      } else {
        branchStepIdx = 0;
      }
      renderBranchSim();
    });

    document.getElementById('branch-play-btn').addEventListener('click', function () {
      var btn = document.getElementById('branch-play-btn');
      if (activeTimers.branch) {
        clearTimers();
        return;
      }
      if (branchTrace.length === 0) branchTrace = buildBranchTrace();
      if (branchStepIdx >= branchTrace.length - 1) branchStepIdx = -1;
      btn.textContent = 'Jeda';
      activeTimers.branch = setInterval(function () {
        if (branchStepIdx < branchTrace.length - 1) {
          branchStepIdx++;
          renderBranchSim();
        } else {
          clearTimers();
        }
      }, 800);
    });
  }

  /* =========================================================
     MODUL 5: TRACE TABLE
     ========================================================= */
  var trace1Passed = false;
  var trace2Passed = false;

  function renderTraceTables() {
    var tbody1 = document.getElementById('trace1-tbody');
    tbody1.innerHTML = '';
    DATA.traceDiscountCases.forEach(function (row) {
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td><strong>' + row.no + '</strong></td>' +
        '<td><code>' + formatRupiah(row.subtotal) + '</code></td>' +
        '<td>' + row.reason + '</td>' +
        '<td><input type="text" class="trace-input" data-t1-diskon="' + row.no + '" placeholder="cth: 2500"></td>' +
        '<td><input type="text" class="trace-input" data-t1-total="' + row.no + '" placeholder="cth: 22500"></td>' +
        '<td><button type="button" class="btn btn-chip" data-t1-path="' + row.no + '">Lihat Jalur</button></td>';
      tbody1.appendChild(tr);
    });

    tbody1.querySelectorAll('[data-t1-path]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var no = Number(btn.getAttribute('data-t1-path'));
        var found = DATA.traceDiscountCases.find(function (r) { return r.no === no; });
        var prev = document.getElementById('trace1-path-preview');
        prev.innerHTML = '<strong>Jalur Dry-Run Uji #' + no + ' (' + formatRupiah(found.subtotal) + '):</strong> ' + found.pathText;
        prev.classList.remove('hidden');
      });
    });

    var tbody2 = document.getElementById('trace2-tbody');
    tbody2.innerHTML = '';
    DATA.tracePaymentCases.forEach(function (row) {
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td><code>' + formatRupiah(row.totalBayar) + '</code></td>' +
        '<td><code>' + formatRupiah(row.uangBayar) + '</code></td>' +
        '<td>' +
        '<select class="trace-select" data-t2-cond="' + row.id + '">' +
        '<option value="">-- Pilih --</option>' +
        '<option value="True">True (Ya)</option>' +
        '<option value="False">False (Tidak)</option>' +
        '</select>' +
        '</td>' +
        '<td>' +
        '<select class="trace-select" data-t2-status="' + row.id + '">' +
        '<option value="">-- Pilih Status --</option>' +
        '<option value="Kembalian">Kembalian</option>' +
        '<option value="Uang Kurang">Uang Kurang</option>' +
        '</select>' +
        '</td>' +
        '<td><input type="text" class="trace-input" data-t2-amt="' + row.id + '" placeholder="cth: 5000"></td>';
      tbody2.appendChild(tr);
    });
  }

  function bindTraceEvents() {
    document.getElementById('trace1-reset-btn').addEventListener('click', function () {
      document.querySelectorAll('#trace1-tbody input').forEach(function (inp) {
        inp.value = '';
        inp.classList.remove('is-correct', 'is-wrong');
      });
      hideFeedback(document.getElementById('trace1-feedback'));
      document.getElementById('trace1-path-preview').classList.add('hidden');
      trace1Passed = false;
    });

    document.getElementById('trace1-check-btn').addEventListener('click', function () {
      var correctCells = 0;
      var totalCells = DATA.traceDiscountCases.length * 2;

      DATA.traceDiscountCases.forEach(function (row) {
        var inpD = document.querySelector('[data-t1-diskon="' + row.no + '"]');
        var inpT = document.querySelector('[data-t1-total="' + row.no + '"]');
        var valD = parseRupiah(inpD.value);
        var valT = parseRupiah(inpT.value);

        inpD.classList.remove('is-correct', 'is-wrong');
        inpT.classList.remove('is-correct', 'is-wrong');

        if (valD === row.expectedDiskon) {
          inpD.classList.add('is-correct');
          correctCells++;
        } else {
          inpD.classList.add('is-wrong');
        }

        if (valT === row.expectedTotal) {
          inpT.classList.add('is-correct');
          correctCells++;
        } else {
          inpT.classList.add('is-wrong');
        }
      });

      var fb = document.getElementById('trace1-feedback');
      if (correctCells === totalCells) {
        trace1Passed = true;
        setFeedback(fb, 'success', '<strong>Tabel Uji 1 Benar Semua (12/12)!</strong> Semua 6 nilai batas terverifikasi akurat.');
        if (trace1Passed && trace2Passed) markModuleDone(5);
      } else {
        trace1Passed = false;
        setFeedback(fb, 'error', '<strong>Terjawab benar ' + correctCells + '/' + totalCells + ' kolom.</strong> Periksa kotak merah—ingat batas >= Rp50.000 mendapat diskon 20% dan >= Rp25.000 mendapat 10%.');
      }
    });

    document.getElementById('trace2-reset-btn').addEventListener('click', function () {
      document.querySelectorAll('#trace2-tbody input, #trace2-tbody select').forEach(function (el) {
        el.value = '';
        el.classList.remove('is-correct', 'is-wrong');
      });
      hideFeedback(document.getElementById('trace2-feedback'));
      trace2Passed = false;
    });

    document.getElementById('trace2-check-btn').addEventListener('click', function () {
      var correctCells = 0;
      var totalCells = DATA.tracePaymentCases.length * 3;

      DATA.tracePaymentCases.forEach(function (row) {
        var selC = document.querySelector('[data-t2-cond="' + row.id + '"]');
        var selS = document.querySelector('[data-t2-status="' + row.id + '"]');
        var inpA = document.querySelector('[data-t2-amt="' + row.id + '"]');

        [selC, selS, inpA].forEach(function (el) { el.classList.remove('is-correct', 'is-wrong'); });

        if (selC.value === row.expectedCond) {
          selC.classList.add('is-correct');
          correctCells++;
        } else {
          selC.classList.add('is-wrong');
        }

        if (selS.value === row.expectedStatus) {
          selS.classList.add('is-correct');
          correctCells++;
        } else {
          selS.classList.add('is-wrong');
        }

        if (parseRupiah(inpA.value) === row.expectedAmount) {
          inpA.classList.add('is-correct');
          correctCells++;
        } else {
          inpA.classList.add('is-wrong');
        }
      });

      var fb = document.getElementById('trace2-feedback');
      if (correctCells === totalCells) {
        trace2Passed = true;
        setFeedback(fb, 'success', '<strong>Tabel Uji 2 Sempurna (9/9)!</strong> Pengujian kecukupan uang bayar terverifikasi.' + (trace1Passed ? ' Modul 5 selesai!' : ' Lengkapi juga Tabel Uji 1 di atas untuk menuntaskan Modul 5.'));
        if (trace1Passed && trace2Passed) markModuleDone(5);
      } else {
        trace2Passed = false;
        setFeedback(fb, 'error', '<strong>Terjawab benar ' + correctCells + '/' + totalCells + ' kolom.</strong> Perhatikan kondisi <code>uangBayar >= totalBayar</code> bernilai True saat uang pas (Rp40.000 >= Rp40.000).');
      }
    });
  }

  /* =========================================================
     MODUL 6: LAB DEBUGGING 5 BUG
     ========================================================= */
  var activeBugId = 'bug-1';

  function renderBugLab() {
    var tabsEl = document.getElementById('bug-tabs');
    tabsEl.innerHTML = '';

    DATA.bugCases.forEach(function (b) {
      var isSolved = state.solvedBugs.indexOf(b.id) !== -1;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bug-tab' + (b.id === activeBugId ? ' active' : '') + (isSolved ? ' solved' : '');
      btn.innerHTML = (isSolved ? '✓ ' : '') + b.shortTitle;
      btn.addEventListener('click', function () {
        activeBugId = b.id;
        renderBugLab();
      });
      tabsEl.appendChild(btn);
    });

    var bug = DATA.bugCases.find(function (b) { return b.id === activeBugId; }) || DATA.bugCases[0];
    var solved = state.solvedBugs.indexOf(bug.id) !== -1;

    var badge = document.getElementById('bug-diagram-badge');
    badge.className = 'badge ' + (solved ? 'badge-success' : 'badge-danger');
    badge.textContent = solved ? 'Sudah Diperbaiki' : 'Diagram Mengandung Bug';
    document.getElementById('bug-title-label').textContent = bug.title;
    document.getElementById('bug-svg-wrap').innerHTML = SVG.renderBugChart(bug.id, solved);

    document.getElementById('bug-case-desc').textContent = bug.testDesc;
    document.getElementById('bug-comparison-box').classList.add('hidden');
    document.getElementById('bug-impact-note').classList.add('hidden');

    var optList = document.getElementById('bug-options-list');
    optList.innerHTML = '';
    var fbEl = document.getElementById('bug-fix-feedback');

    bug.options.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = opt.text;
      if (solved && opt.correct) {
        btn.classList.add('opt-correct');
      }
      btn.addEventListener('click', function () {
        optList.querySelectorAll('.option-btn').forEach(function (b) {
          b.classList.remove('opt-correct', 'opt-wrong');
        });
        if (opt.correct) {
          btn.classList.add('opt-correct');
          if (state.solvedBugs.indexOf(bug.id) === -1) {
            state.solvedBugs.push(bug.id);
            saveState();
          }
          if (state.solvedBugs.length === DATA.bugCases.length) {
            markModuleDone(6);
          }
          renderBugLab();
          setFeedback(document.getElementById('bug-fix-feedback'), 'success', '<strong>Perbaikan Diterapkan!</strong> ' + bug.fixExplain + ' (' + state.solvedBugs.length + '/5 bug selesai)');
        } else {
          btn.classList.add('opt-wrong');
          setFeedback(fbEl, 'error', 'Pilihan tersebut belum memperbaiki akar masalah bug ini. Jalankan "Uji Bug dengan Data Ini" untuk melihat dampaknya lalu coba opsi lain.');
        }
      });
      optList.appendChild(btn);
    });

    if (solved) {
      setFeedback(fbEl, 'success', '<strong>Bug Terselesaikan:</strong> ' + bug.fixExplain + ' (' + state.solvedBugs.length + '/5 bug selesai)');
    } else {
      hideFeedback(fbEl);
    }
  }

  function bindBugEvents() {
    document.getElementById('bug-run-test-btn').addEventListener('click', function () {
      var bug = DATA.bugCases.find(function (b) { return b.id === activeBugId; });
      document.getElementById('bug-output-bad').textContent = bug.buggyOutput;
      document.getElementById('bug-output-good').textContent = bug.expectedOutput;
      document.getElementById('bug-impact-note').textContent = bug.impact;
      document.getElementById('bug-comparison-box').classList.remove('hidden');
      document.getElementById('bug-impact-note').classList.remove('hidden');
    });
  }

  /* =========================================================
     MODUL 7: KOPERASI SEKOLAH & KUIS AKHIR
     ========================================================= */
  var kopSlotValues = { slot1: '', slot2: '', slot3: '', slot4: '' };
  var kopActiveNode = null;
  var kopVisitedEdges = [];
  var finalQuizAnswers = {};

  function renderKoperasiSection() {
    document.getElementById('kop-svg-wrap').innerHTML = SVG.renderKoperasiChart(kopSlotValues, {
      activeNode: kopActiveNode,
      visitedEdges: kopVisitedEdges
    });

    var formEl = document.getElementById('kop-slots-form');
    formEl.innerHTML = '';

    DATA.koperasiSlots.forEach(function (slot) {
      var row = document.createElement('div');
      row.className = 'kop-slot-row';
      var lbl = document.createElement('label');
      lbl.textContent = slot.label;
      var sel = document.createElement('select');
      sel.dataset.kopSlot = slot.id;

      var optEmpty = document.createElement('option');
      optEmpty.value = '';
      optEmpty.textContent = '-- Pilih isi blok --';
      sel.appendChild(optEmpty);

      slot.choices.forEach(function (ch) {
        var o = document.createElement('option');
        o.value = ch;
        o.textContent = ch;
        if (kopSlotValues[slot.id] === ch) o.selected = true;
        sel.appendChild(o);
      });

      sel.addEventListener('change', function () {
        kopSlotValues[slot.id] = sel.value;
        kopActiveNode = null;
        kopVisitedEdges = [];
        document.getElementById('kop-svg-wrap').innerHTML = SVG.renderKoperasiChart(kopSlotValues, { activeNode: null, visitedEdges: [] });
      });

      row.appendChild(lbl);
      row.appendChild(sel);
      formEl.appendChild(row);
    });
  }

  function checkKoperasiSlots() {
    var okCount = 0;
    DATA.koperasiSlots.forEach(function (slot) {
      var sel = document.querySelector('[data-kop-slot="' + slot.id + '"]');
      sel.classList.remove('is-correct', 'is-wrong');
      if (kopSlotValues[slot.id] === slot.correct) {
        sel.classList.add('is-correct');
        okCount++;
      } else {
        sel.classList.add('is-wrong');
      }
    });

    var fb = document.getElementById('kop-slot-feedback');
    if (okCount === DATA.koperasiSlots.length) {
      state.koperasiSolved = true;
      saveState();
      setFeedback(fb, 'success', '<strong>Flowchart Koperasi Sekolah Valid (4/4)!</strong> Sekarang jalankan simulasi di bawah untuk menguji kasus referensi.');
      checkModule7Completion();
      return true;
    } else {
      setFeedback(fb, 'error', '<strong>Benar ' + okCount + '/4 blok.</strong> Ingat aturan Koperasi Sekolah: minimal Rp40.000 diskon 15%, minimal Rp20.000 diskon 5%, diurutkan dari batas tertinggi.');
      return false;
    }
  }

  function runKoperasiSim() {
    var isSlotsValid = checkKoperasiSlots();
    if (!isSlotsValid) return;

    var sub = Math.max(0, Number(document.getElementById('kop-input-sub').value) || 0);
    var uang = Math.max(0, Number(document.getElementById('kop-input-uang').value) || 0);

    var edges = ['k-start-in', 'k-in-d1'];
    var diskon = 0;
    if (sub >= 40000) {
      diskon = Math.round(sub * 0.15);
      edges.push('k-d1-ya', 'k-p1-merge');
    } else {
      edges.push('k-d1-tidak');
      if (sub >= 20000) {
        diskon = Math.round(sub * 0.05);
        edges.push('k-d2-ya', 'k-p2-merge');
      } else {
        diskon = 0;
        edges.push('k-d2-tidak', 'k-p3-merge');
      }
    }

    var totalBayar = sub - diskon;
    edges.push('k-tot-uang', 'k-uang-d3');

    var statusHtml = '';
    if (uang >= totalBayar) {
      var kemb = uang - totalBayar;
      edges.push('k-d3-ya', 'k-kemb-out', 'k-outk-end');
      statusHtml = '<div class="receipt-status-ok">Kembalian ' + formatRupiah(kemb) + '</div>';
    } else {
      var kur = totalBayar - uang;
      edges.push('k-d3-tidak', 'k-kur-out', 'k-outkur-end');
      statusHtml = '<div class="receipt-status-warn">Uang Kurang ' + formatRupiah(kur) + '</div>';
    }

    kopActiveNode = 'end';
    kopVisitedEdges = edges;
    document.getElementById('kop-svg-wrap').innerHTML = SVG.renderKoperasiChart(kopSlotValues, {
      activeNode: kopActiveNode,
      visitedEdges: kopVisitedEdges
    });

    document.getElementById('kop-sim-result').innerHTML =
      '<div class="receipt-head">STRUK KOPERASI SEKOLAH</div>' +
      '<div class="receipt-row"><span>Subtotal</span><span>' + formatRupiah(sub) + '</span></div>' +
      '<div class="receipt-row"><span>Diskon</span><span>-' + formatRupiah(diskon) + '</span></div>' +
      '<div class="receipt-row receipt-total"><span>Total Bayar</span><span>' + formatRupiah(totalBayar) + '</span></div>' +
      '<div class="receipt-row"><span>Uang Bayar</span><span>' + formatRupiah(uang) + '</span></div>' +
      statusHtml;
  }

  function renderFinalQuiz(graded) {
    var listEl = document.getElementById('final-quiz-list');
    listEl.innerHTML = '';

    DATA.finalQuiz.forEach(function (q) {
      var card = document.createElement('div');
      card.className = 'quiz-q-card';

      var title = document.createElement('div');
      title.className = 'quiz-q-title';
      title.textContent = q.question;
      card.appendChild(title);

      var optsDiv = document.createElement('div');
      optsDiv.className = 'quiz-q-options';

      q.options.forEach(function (optText, idx) {
        var lbl = document.createElement('label');
        lbl.className = 'quiz-opt-label';
        var radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = q.id;
        radio.value = String(idx);
        if (finalQuizAnswers[q.id] === idx) radio.checked = true;

        radio.addEventListener('change', function () {
          finalQuizAnswers[q.id] = idx;
        });

        if (graded) {
          if (idx === q.correctIndex) {
            lbl.classList.add('opt-correct');
          } else if (finalQuizAnswers[q.id] === idx && idx !== q.correctIndex) {
            lbl.classList.add('opt-wrong');
          }
        }

        var span = document.createElement('span');
        span.textContent = optText;
        lbl.appendChild(radio);
        lbl.appendChild(span);
        optsDiv.appendChild(lbl);
      });

      card.appendChild(optsDiv);

      if (graded) {
        var exp = document.createElement('div');
        var isRight = finalQuizAnswers[q.id] === q.correctIndex;
        exp.className = 'mini-explain ' + (isRight ? 'feedback-success' : 'feedback-error');
        exp.style.marginTop = '8px';
        exp.textContent = (isRight ? '✓ Benar! ' : '✕ Belum tepat. ') + q.explain;
        card.appendChild(exp);
      }

      listEl.appendChild(card);
    });
  }

  function checkModule7Completion() {
    var banner = document.getElementById('completion-banner');
    var summary = document.getElementById('completion-summary');
    if (state.koperasiSolved && state.finalQuizScore !== null && state.finalQuizScore >= 4) {
      markModuleDone(7);
      banner.classList.remove('hidden');
      summary.textContent = 'Skor Kuis Akhir Anda: ' + state.finalQuizScore + '/6 • Modul selesai: ' + state.completedModules.length + '/7.';
    } else {
      banner.classList.add('hidden');
    }
  }

  function bindModule7Events() {
    document.getElementById('kop-reset-slots-btn').addEventListener('click', function () {
      kopSlotValues = { slot1: '', slot2: '', slot3: '', slot4: '' };
      kopActiveNode = null;
      kopVisitedEdges = [];
      state.koperasiSolved = false;
      saveState();
      renderKoperasiSection();
      hideFeedback(document.getElementById('kop-slot-feedback'));
      document.getElementById('kop-sim-result').innerHTML = '<div class="receipt-head">STRUK KOPERASI SEKOLAH</div><div class="receipt-body muted">Lengkapi flowchart lalu klik "Jalankan Simulasi".</div>';
    });

    document.getElementById('kop-check-slots-btn').addEventListener('click', checkKoperasiSlots);

    document.getElementById('kop-preset-ref').addEventListener('click', function () {
      document.getElementById('kop-input-sub').value = '40000';
      document.getElementById('kop-input-uang').value = '30000';
    });

    document.getElementById('kop-sim-run-btn').addEventListener('click', runKoperasiSim);

    document.getElementById('final-quiz-reset').addEventListener('click', function () {
      finalQuizAnswers = {};
      state.finalQuizScore = null;
      saveState();
      renderFinalQuiz(false);
      hideFeedback(document.getElementById('final-quiz-feedback'));
      checkModule7Completion();
    });

    document.getElementById('final-quiz-submit').addEventListener('click', function () {
      var unanswered = DATA.finalQuiz.filter(function (q) { return finalQuizAnswers[q.id] === undefined; });
      var fb = document.getElementById('final-quiz-feedback');
      if (unanswered.length > 0) {
        setFeedback(fb, 'info', 'Mohon jawab semua soal terlebih dahulu (' + unanswered.length + ' soal belum dijawab).');
        return;
      }

      var score = 0;
      DATA.finalQuiz.forEach(function (q) {
        if (finalQuizAnswers[q.id] === q.correctIndex) score++;
      });

      state.finalQuizScore = score;
      saveState();
      renderFinalQuiz(true);

      if (score >= 4) {
        setFeedback(fb, 'success', '<strong>Skor Kuis Akhir: ' + score + '/6 (Lulus!).</strong>' + (state.koperasiSolved ? ' Modul 7 selesai!' : ' Selesaikan juga Bagian A (Flowchart Koperasi Sekolah) di atas untuk menuntaskan Modul 7.'));
      } else {
        setFeedback(fb, 'error', '<strong>Skor Kuis Akhir: ' + score + '/6.</strong> Minimal skor 4/6 untuk lulus. Pelajari penjelasan tiap soal lalu coba ulangi kuis.');
      }
      checkModule7Completion();
    });
  }

  /* =========================================================
     BOOT
     ========================================================= */
  function init() {
    document.querySelectorAll('[data-goto]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchModule(Number(btn.getAttribute('data-goto')));
      });
    });

    document.getElementById('btn-reset-all').addEventListener('click', function () {
      clearTimers();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        // ignore
      }
      state = {
        activeModule: 1,
        completedModules: [],
        solvedBugs: [],
        koperasiSolved: false,
        finalQuizScore: null
      };
      initIpo();
      symbolQuizAnswers = {};
      renderSymbolQuiz();
      shuffleSeqOrder();
      seqSimStep = 0;
      renderSeqSim();
      resetBranchSim();
      renderTraceTables();
      activeBugId = 'bug-1';
      renderBugLab();
      kopSlotValues = { slot1: '', slot2: '', slot3: '', slot4: '' };
      kopActiveNode = null;
      kopVisitedEdges = [];
      renderKoperasiSection();
      finalQuizAnswers = {};
      renderFinalQuiz(false);
      checkModule7Completion();
      switchModule(1);
      updateProgressUI();
    });

    // Init all modules
    bindIpoEvents();
    initIpo();

    renderSymbolGallery();
    document.getElementById('symbol-quiz-reset').addEventListener('click', function () {
      symbolQuizAnswers = {};
      renderSymbolQuiz();
    });
    renderSymbolQuiz();

    bindSeqEvents();
    shuffleSeqOrder();
    renderSeqSim();

    bindBranchEvents();
    resetBranchSim();

    renderTraceTables();
    bindTraceEvents();

    bindBugEvents();
    renderBugLab();

    renderKoperasiSection();
    renderFinalQuiz(false);
    bindModule7Events();
    checkModule7Completion();

    switchModule(state.activeModule);
    updateProgressUI();
  }

  document.addEventListener('DOMContentLoaded', init);
})();

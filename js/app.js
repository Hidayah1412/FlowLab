(function () {
  'use strict';

  var STORAGE_KEY = 'flowlab_v3';
  var DATA = window.FlowLabData;
  var SVG = window.FlowLabSVG;

  function loadState() {
    var fallback = {
      activeModule: 1,
      completedModules: [],
      solvedClinicBugs: [],
      redesignSolved: false,
      checklistChecked: [],
      snippetAuditSolved: false,
      finalQuizScore: null
    };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return {
        activeModule: Number(parsed.activeModule) || 1,
        completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
        solvedClinicBugs: Array.isArray(parsed.solvedClinicBugs) ? parsed.solvedClinicBugs : [],
        redesignSolved: Boolean(parsed.redesignSolved),
        checklistChecked: Array.isArray(parsed.checklistChecked) ? parsed.checklistChecked : [],
        snippetAuditSolved: Boolean(parsed.snippetAuditSolved),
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
  var activeSimTimer = null;

  function clearSimTimer() {
    if (activeSimTimer) {
      clearInterval(activeSimTimer);
      activeSimTimer = null;
    }
    var playBtn = document.getElementById('std-play-btn');
    if (playBtn) playBtn.textContent = 'Jalankan Otomatis';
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
    clearSimTimer();
    state.activeModule = modId;
    saveState();

    document.querySelectorAll('.module-panel').forEach(function (p) {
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
     MODUL 1: PENGERTIAN, FUNGSI & 5 JENIS FLOWCHART
     ========================================================= */
  var typeAssignments = {};
  var selectedTypeItemId = null;
  var typeOrder = [];

  function renderModule1Theory() {
    var fnGrid = document.getElementById('pplg-functions-grid');
    fnGrid.innerHTML = DATA.functionsPplg.map(function (fn) {
      return (
        '<article class="info-card">' +
        '<div class="info-badge">' + fn.badge + '</div>' +
        '<h3>' + fn.title + '</h3>' +
        '<p>' + fn.desc + '</p>' +
        '</article>'
      );
    }).join('');

    var typesGrid = document.getElementById('flowchart-types-grid');
    typesGrid.innerHTML = DATA.flowchartTypes.map(function (t) {
      return (
        '<div class="type-ref-card">' +
        '<div class="type-ref-head">' +
        '<span class="type-ref-name">' + t.name + '</span>' +
        '<span class="type-ref-tag">' + t.shortTag + '</span>' +
        '</div>' +
        '<p class="type-ref-focus">' + t.focus + '</p>' +
        '<p class="type-ref-ex"><strong>Contoh PPLG:</strong> ' + t.example + '</p>' +
        '</div>'
      );
    }).join('');

    var bucketsGrid = document.getElementById('type-buckets-grid');
    bucketsGrid.innerHTML = DATA.flowchartTypes.map(function (t) {
      return (
        '<div class="type-bucket" data-type-bucket="' + t.id + '">' +
        '<div class="bucket-title">' + t.name + '</div>' +
        '<div class="bucket-hint">' + t.shortTag + '</div>' +
        '<div class="bucket-items" id="type-bucket-' + t.id + '"></div>' +
        '</div>'
      );
    }).join('');
  }

  function initTypeClassification() {
    typeOrder = shuffleArray(DATA.typeClassificationItems).map(function (x) { return x.id; });
    DATA.typeClassificationItems.forEach(function (item) {
      typeAssignments[item.id] = 'bank';
    });
    selectedTypeItemId = null;
    renderTypeClassification(false);
    hideFeedback(document.getElementById('type-feedback'));
  }

  function renderTypeClassification(checked) {
    var bankEl = document.getElementById('type-bank');
    bankEl.innerHTML = '';

    var containers = { bank: bankEl };
    DATA.flowchartTypes.forEach(function (t) {
      var el = document.getElementById('type-bucket-' + t.id);
      if (el) {
        el.innerHTML = '';
        containers[t.id] = el;
      }
    });

    typeOrder.forEach(function (id) {
      var item = DATA.typeClassificationItems.find(function (x) { return x.id === id; });
      if (!item) return;
      var dest = typeAssignments[item.id] || 'bank';

      var chip = document.createElement('div');
      chip.className = 'drag-chip';
      chip.draggable = true;
      chip.textContent = item.scenario;
      chip.dataset.id = item.id;

      if (selectedTypeItemId === item.id) chip.classList.add('selected');
      if (checked && dest !== 'bank') {
        chip.classList.add(dest === item.category ? 'is-correct' : 'is-wrong');
      }

      chip.addEventListener('click', function (e) {
        e.stopPropagation();
        selectedTypeItemId = selectedTypeItemId === item.id ? null : item.id;
        renderTypeClassification(false);
      });

      chip.addEventListener('dragstart', function (e) {
        e.dataTransfer.setData('text/plain', item.id);
        selectedTypeItemId = item.id;
      });

      if (containers[dest]) containers[dest].appendChild(chip);
    });
  }

  function bindModule1Events() {
    document.querySelectorAll('[data-type-bucket]').forEach(function (zone) {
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
        var id = e.dataTransfer.getData('text/plain') || selectedTypeItemId;
        var target = zone.getAttribute('data-type-bucket');
        if (id && target) {
          typeAssignments[id] = target;
          selectedTypeItemId = null;
          renderTypeClassification(false);
        }
      });
      zone.addEventListener('click', function () {
        if (selectedTypeItemId) {
          typeAssignments[selectedTypeItemId] = zone.getAttribute('data-type-bucket');
          selectedTypeItemId = null;
          renderTypeClassification(false);
        }
      });
    });

    document.getElementById('type-reset-btn').addEventListener('click', initTypeClassification);

    document.getElementById('type-check-btn').addEventListener('click', function () {
      var fb = document.getElementById('type-feedback');
      var unassigned = DATA.typeClassificationItems.filter(function (i) { return typeAssignments[i.id] === 'bank'; });
      if (unassigned.length > 0) {
        renderTypeClassification(false);
        setFeedback(fb, 'info', 'Masih ada <strong>' + unassigned.length + ' skenario</strong> di bank soal. Pindahkan seluruhnya ke kategori jenis flowchart terlebih dahulu.');
        return;
      }

      var correctCount = 0;
      var wrongNotes = [];
      DATA.typeClassificationItems.forEach(function (item) {
        if (typeAssignments[item.id] === item.category) {
          correctCount++;
        } else {
          wrongNotes.push('<li><strong>' + item.scenario + '</strong>: ' + item.reason + '</li>');
        }
      });

      renderTypeClassification(true);
      if (correctCount === DATA.typeClassificationItems.length) {
        markModuleDone(1);
        setFeedback(fb, 'success', '<strong>Sempurna! 5/5 skenario tepat.</strong> Anda menguasai perbedaan System, Program, Process, Document, dan Schematic Flowchart.');
      } else {
        setFeedback(fb, 'error', '<strong>Skor: ' + correctCount + '/5.</strong> Periksa penjelasan skenario yang bertanda merah:<ul style="margin:6px 0 0 18px;">' + wrongNotes.join('') + '</ul>');
      }
    });
  }

  /* =========================================================
     MODUL 2: KATALOG 10 SIMBOL BAKU FLOWCHART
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
        '<div class="symbol-pick-shape">' + sym.shape + '</div>';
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
      '<tr><th>Warna UI</th><td>' + current.categoryColor + '</td></tr>' +
      '<tr><th>Fungsi Standar</th><td>' + current.functionText + '</td></tr>' +
      '<tr><th>Contoh Label</th><td><code>' + current.exampleText + '</code></td></tr>' +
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
      prompt.innerHTML = '<strong>' + (idx + 1) + '.</strong> ' + q.instruction;

      var choicesDiv = document.createElement('div');
      choicesDiv.className = 'symbol-quiz-choices';

      DATA.symbols.forEach(function (sym) {
        if (sym.id === 'flowline') return; // Pilihan bentuk node/konektor
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-pill';
        btn.textContent = sym.name;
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
        setFeedback(fbEl, 'success', '<strong>Luar biasa! 8/8 simbol baku dikuasai.</strong> Modul 2 selesai.');
      } else {
        setFeedback(fbEl, 'info', 'Skor Identifikasi Simbol: <strong>' + correctCount + '/8</strong>. Perbaiki pilihan yang bertanda merah untuk menuntaskan Modul 2.');
      }
    } else {
      hideFeedback(fbEl);
    }
  }

  /* =========================================================
     MODUL 3: KAIDAH TATA LETAK & KETERBACAAN
     ========================================================= */
  var activeRuleId = 'flow-dir';
  var layoutQuizAnswers = {};

  function renderRuleComparisonSection() {
    var tabsEl = document.getElementById('rule-tabs');
    tabsEl.innerHTML = '';

    DATA.layoutRules.forEach(function (rule) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bug-tab' + (rule.id === activeRuleId ? ' active' : '');
      btn.textContent = rule.title;
      btn.addEventListener('click', function () {
        activeRuleId = rule.id;
        renderRuleComparisonSection();
      });
      tabsEl.appendChild(btn);
    });

    var current = DATA.layoutRules.find(function (r) { return r.id === activeRuleId; }) || DATA.layoutRules[0];
    document.getElementById('rule-title').textContent = current.title;
    document.getElementById('rule-summary').textContent = current.summary;
    document.getElementById('rule-svg-bad').innerHTML = SVG.renderRuleComparison(current.id, 'bad');
    document.getElementById('rule-svg-good').innerHTML = SVG.renderRuleComparison(current.id, 'good');
    document.getElementById('rule-bad-desc').textContent = current.badDesc;
    document.getElementById('rule-good-desc').textContent = current.goodDesc;
  }

  function renderLayoutQuiz() {
    var listEl = document.getElementById('layout-quiz-list');
    var fbEl = document.getElementById('layout-quiz-feedback');
    listEl.innerHTML = '';

    var answered = 0;
    var correct = 0;

    DATA.layoutQuiz.forEach(function (q) {
      var chosen = layoutQuizAnswers[q.id];
      if (chosen) {
        answered++;
        if (chosen === q.correct) correct++;
      }

      var row = document.createElement('div');
      row.className = 'symbol-quiz-row';

      var prompt = document.createElement('div');
      prompt.className = 'symbol-quiz-prompt';
      prompt.textContent = q.caseTitle;

      var optsDiv = document.createElement('div');
      optsDiv.className = 'bug-options-list';

      q.options.forEach(function (opt) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        if (chosen === opt.id) {
          btn.classList.add(opt.id === q.correct ? 'opt-correct' : 'opt-wrong');
        }
        btn.addEventListener('click', function () {
          layoutQuizAnswers[q.id] = opt.id;
          renderLayoutQuiz();
        });
        optsDiv.appendChild(btn);
      });

      row.appendChild(prompt);
      row.appendChild(optsDiv);

      if (chosen) {
        var exp = document.createElement('div');
        exp.className = 'mini-explain ' + (chosen === q.correct ? 'feedback-success' : 'feedback-error');
        exp.textContent = (chosen === q.correct ? '✓ Tepat! ' : '✕ Belum tepat. ') + q.explain;
        row.appendChild(exp);
      }

      listEl.appendChild(row);
    });

    if (answered === DATA.layoutQuiz.length) {
      if (correct === DATA.layoutQuiz.length) {
        markModuleDone(3);
        setFeedback(fbEl, 'success', '<strong>Sempurna! 5/5 kasus kaidah tata letak terjawab tepat.</strong> Modul 3 selesai.');
      } else {
        setFeedback(fbEl, 'info', 'Skor Validator Tata Letak: <strong>' + correct + '/5</strong>. Perbaiki kasus yang bertanda merah untuk menuntaskan Modul 3.');
      }
    } else {
      hideFeedback(fbEl);
    }
  }

  /* =========================================================
     MODUL 4: FLOWCHART CLINIC (8 PELANGGARAN LAB PPLG)
     ========================================================= */
  var activeClinicBugId = 'v1';
  var clinicForceDraft = false;

  function renderClinic() {
    var tabsEl = document.getElementById('clinic-tabs');
    tabsEl.innerHTML = '';

    DATA.clinicViolations.forEach(function (v) {
      var isSolved = state.solvedClinicBugs.indexOf(v.id) !== -1;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bug-tab' + (v.id === activeClinicBugId ? ' active' : '') + (isSolved ? ' solved' : '');
      btn.textContent = (isSolved ? '✓ ' : '') + v.shortTitle;
      btn.addEventListener('click', function () {
        activeClinicBugId = v.id;
        renderClinic();
      });
      tabsEl.appendChild(btn);
    });

    var pill = document.getElementById('clinic-progress-pill');
    pill.textContent = state.solvedClinicBugs.length + '/8 Pelanggaran Diperbaiki';
    pill.className = 'rule-pill ' + (state.solvedClinicBugs.length === 8 ? 'rule-green' : 'rule-blue');

    var v = DATA.clinicViolations.find(function (x) { return x.id === activeClinicBugId; }) || DATA.clinicViolations[0];
    var solved = state.solvedClinicBugs.indexOf(v.id) !== -1;

    var badge = document.getElementById('clinic-diagram-badge');
    badge.className = 'badge ' + (solved && !clinicForceDraft ? 'badge-success' : 'badge-danger');
    badge.textContent = clinicForceDraft ? 'Tampilan Draf Mentah (8 Bug)' : (solved ? 'Pelanggaran #' + v.num + ' Diperbaiki' : 'Mengandung Pelanggaran #' + v.num);

    document.getElementById('clinic-title-label').textContent = v.title;
    document.getElementById('clinic-svg-wrap').innerHTML = SVG.renderClinicChart(state.solvedClinicBugs, v.num, clinicForceDraft);
    document.getElementById('clinic-issue-desc').textContent = v.draftIssue;

    var optList = document.getElementById('clinic-options-list');
    optList.innerHTML = '';
    var fbEl = document.getElementById('clinic-fix-feedback');

    v.options.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.textContent = opt.text;
      if (solved && opt.correct) btn.classList.add('opt-correct');
      btn.addEventListener('click', function () {
        optList.querySelectorAll('.option-btn').forEach(function (b) {
          b.classList.remove('opt-correct', 'opt-wrong');
        });
        if (opt.correct) {
          btn.classList.add('opt-correct');
          if (state.solvedClinicBugs.indexOf(v.id) === -1) {
            state.solvedClinicBugs.push(v.id);
            saveState();
          }
          if (state.solvedClinicBugs.length === DATA.clinicViolations.length) {
            markModuleDone(4);
          }
          renderClinic();
          setFeedback(document.getElementById('clinic-fix-feedback'), 'success', '<strong>Perbaikan Diterapkan!</strong> ' + v.fixExplain + ' (' + state.solvedClinicBugs.length + '/8 selesai)');
        } else {
          btn.classList.add('opt-wrong');
          setFeedback(fbEl, 'error', 'Solusi tersebut belum memenuhi kaidah baku diagram alir untuk pelanggaran #' + v.num + '. Coba opsi lain.');
        }
      });
      optList.appendChild(btn);
    });

    if (solved) {
      setFeedback(fbEl, 'success', '<strong>Pelanggaran #' + v.num + ' Terselesaikan:</strong> ' + v.fixExplain + ' (' + state.solvedClinicBugs.length + '/8 selesai)');
    } else {
      hideFeedback(fbEl);
    }
  }

  function bindClinicEvents() {
    document.querySelectorAll('[data-clinic-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-clinic-view]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        clinicForceDraft = btn.getAttribute('data-clinic-view') === 'draft';
        renderClinic();
      });
    });

    document.getElementById('clinic-svg-wrap').addEventListener('click', function (e) {
      var target = e.target.closest('[data-clinic-bug]');
      if (!target) return;
      var num = Number(target.getAttribute('data-clinic-bug'));
      if (num >= 1 && num <= 8) {
        activeClinicBugId = 'v' + num;
        renderClinic();
      }
    });
  }

  /* =========================================================
     MODUL 5: PERANCANGAN ULANG & SIMULASI ALUR
     ========================================================= */
  var redesignValues = { slot1: '', slot2: '', slot3: '', slot4: '', slot5: '' };
  var simScenario = 'pass'; // 'pass' | 'revisi'
  var simStepIdx = -1;

  var SIM_TRACES = {
    pass: [
      { nodeId: 'start', edges: [], sym: 'Terminator (Oval)', status: 'Dimulai', text: 'Prosedur pembuatan & revisi dokumen flowchart di Lab PPLG dimulai (MULAI).' },
      { nodeId: 'prep', edges: ['e-start-prep'], sym: 'Preparation (Segi Enam)', status: 'Persiapan', text: 'Menyiapkan perangkat, templat Draw.io, dan panduan simbol baku flowchart.' },
      { nodeId: 'io', edges: ['e-start-prep', 'e-prep-io'], sym: 'Input/Output (Jajar Genjang)', status: 'Masukan', text: 'Menerima masukan draf narasi prosedur (INPUT draf prosedur).' },
      { nodeId: 'proc', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc'], sym: 'Process (Persegi Panjang)', status: 'Pengerjaan', text: 'Menyusun dan menggambar diagram alir sesuai simbol baku (Buat diagram alir).' },
      { nodeId: 'predef', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef'], sym: 'Predefined Process (Garis Ganda)', status: 'Audit Sub-Prosedur', text: 'Memanggil sub-prosedur terpisah untuk pemeriksaan (Jalankan audit checklist).' },
      { nodeId: 'dec', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef', 'e-predef-dec'], sym: 'Decision (Belah Ketupat)', status: 'Lolos: Ya', text: 'Memeriksa "Sesuai standar?": seluruh 10 poin checklist terpenuhi -> pilih jalur YA.' },
      { nodeId: 'doc', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef', 'e-predef-dec', 'e-dec-ya'], sym: 'Document (Dasar Gelombang)', status: 'Dokumen Final', text: 'Menghasilkan keluaran dokumen tunggal siap arsip (Cetak dokumen PDF).' },
      { nodeId: 'end', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef', 'e-predef-dec', 'e-dec-ya', 'e-doc-end'], sym: 'Terminator (Oval)', status: 'Selesai', text: 'Prosedur selesai dan ditutup resmi oleh Terminator SELESAI.' }
    ],
    revisi: [
      { nodeId: 'start', edges: [], sym: 'Terminator (Oval)', status: 'Dimulai', text: 'Prosedur dimulai (MULAI).' },
      { nodeId: 'prep', edges: ['e-start-prep'], sym: 'Preparation (Segi Enam)', status: 'Persiapan', text: 'Menyiapkan perangkat & panduan simbol baku flowchart.' },
      { nodeId: 'io', edges: ['e-start-prep', 'e-prep-io'], sym: 'Input/Output (Jajar Genjang)', status: 'Masukan', text: 'INPUT draf prosedur.' },
      { nodeId: 'proc', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc'], sym: 'Process (Persegi Panjang)', status: 'Pengerjaan', text: 'Buat diagram alir.' },
      { nodeId: 'predef', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef'], sym: 'Predefined Process (Garis Ganda)', status: 'Audit Pertama', text: 'Jalankan audit checklist untuk pemeriksaan draf pertama.' },
      { nodeId: 'dec', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef', 'e-predef-dec'], sym: 'Decision (Belah Ketupat)', status: 'Belum Lolos: Tidak', text: 'Hasil "Sesuai standar?" = TIDAK (ditemukan garis bersilangan). Masuk cabang perbaikan.' },
      { nodeId: 'revisi', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef', 'e-predef-dec', 'e-dec-tidak'], sym: 'Process (Persegi Panjang)', status: 'Revisi Diagram', text: 'Melakukan perbaikan tata letak dan simbol (Perbaiki diagram).' },
      { nodeId: 'conn-out', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef', 'e-predef-dec', 'e-dec-tidak', 'e-rev-conna'], sym: 'On-page Connector (A)', status: 'Lompat via Konektor A', text: 'Masuk On-page Connector A (keluar) agar tidak menarik garis menabrak simbol di atas.' },
      { nodeId: 'conn-in', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef', 'e-predef-dec', 'e-dec-tidak', 'e-rev-conna', 'e-conna-predef'], sym: 'On-page Connector (A)', status: 'Tersambung ke A', text: 'Melanjutkan tepat dari pasangan On-page Connector A (masuk) ke audit checklist.' },
      { nodeId: 'predef', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef', 'e-predef-dec', 'e-dec-tidak', 'e-rev-conna', 'e-conna-predef'], sym: 'Predefined Process (Garis Ganda)', status: 'Audit Ulang', text: 'Menjalankan kembali audit checklist setelah diagram diperbaiki.' },
      { nodeId: 'dec', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef', 'e-predef-dec', 'e-dec-tidak', 'e-rev-conna', 'e-conna-predef'], sym: 'Decision (Belah Ketupat)', status: 'Lolos: Ya', text: 'Hasil "Sesuai standar?" kini YA! Alur lanjut ke pencetakan PDF.' },
      { nodeId: 'doc', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef', 'e-predef-dec', 'e-dec-ya'], sym: 'Document (Dasar Gelombang)', status: 'Dokumen Final', text: 'Mencetak dokumen PDF final (Cetak dokumen PDF).' },
      { nodeId: 'end', edges: ['e-start-prep', 'e-prep-io', 'e-io-proc', 'e-proc-predef', 'e-predef-dec', 'e-dec-ya', 'e-doc-end'], sym: 'Terminator (Oval)', status: 'Selesai', text: 'SELESAI. Alur revisi berjalan bersih tanpa garis bersilangan.' }
    ]
  };

  function renderRedesignForm() {
    var formEl = document.getElementById('redesign-slots-form');
    formEl.innerHTML = '';

    DATA.redesignSlots.forEach(function (slot) {
      var row = document.createElement('div');
      row.className = 'kop-slot-row';
      var lbl = document.createElement('label');
      lbl.textContent = slot.label;
      var sel = document.createElement('select');
      sel.dataset.redesignSlot = slot.id;

      var optEmpty = document.createElement('option');
      optEmpty.value = '';
      optEmpty.textContent = '-- Pilih blok standar --';
      sel.appendChild(optEmpty);

      slot.choices.forEach(function (ch) {
        var o = document.createElement('option');
        o.value = ch;
        o.textContent = ch;
        if (redesignValues[slot.id] === ch) o.selected = true;
        sel.appendChild(o);
      });

      sel.addEventListener('change', function () {
        redesignValues[slot.id] = sel.value;
        simStepIdx = -1;
        renderStandardSim();
      });

      row.appendChild(lbl);
      row.appendChild(sel);
      formEl.appendChild(row);
    });
  }

  function checkRedesignSlots() {
    var okCount = 0;
    DATA.redesignSlots.forEach(function (slot) {
      var sel = document.querySelector('[data-redesign-slot="' + slot.id + '"]');
      sel.classList.remove('is-correct', 'is-wrong');
      if (redesignValues[slot.id] === slot.correct) {
        sel.classList.add('is-correct');
        okCount++;
      } else {
        sel.classList.add('is-wrong');
      }
    });

    var fb = document.getElementById('redesign-feedback');
    if (okCount === DATA.redesignSlots.length) {
      state.redesignSolved = true;
      saveState();
      setFeedback(fb, 'success', '<strong>Rancangan Simbol Baku Valid (5/5)!</strong> Sekarang jalankan simulator penelusuran di bawah hingga mencapai SELESAI.');
      return true;
    } else {
      setFeedback(fb, 'error', '<strong>Benar ' + okCount + '/5 blok.</strong> Cocokkan bentuk simbol dengan fungsinya (Preparation = segi enam, Input/Output = jajar genjang, Predefined = garis ganda, On-page = A, Document = gelombang).');
      return false;
    }
  }

  function renderStandardSim() {
    var trace = SIM_TRACES[simScenario];
    var cur = simStepIdx >= 0 ? trace[simStepIdx] : null;
    var svgState = cur ? { activeNode: cur.nodeId, visitedEdges: cur.edges } : { activeNode: null, visitedEdges: [] };
    document.getElementById('std-svg-wrap').innerHTML = SVG.renderStandardChart(redesignValues, svgState);

    var symBadge = document.getElementById('std-sim-symbol');
    var statBadge = document.getElementById('std-sim-status');
    var narr = document.getElementById('std-sim-narration');

    if (cur) {
      symBadge.textContent = cur.sym;
      statBadge.textContent = 'Status: ' + cur.status;
      narr.textContent = cur.text;
      if (cur.nodeId === 'end' && state.redesignSolved) {
        markModuleDone(5);
      }
    } else {
      symBadge.textContent = 'Siap Menelusuri';
      statBadge.textContent = 'Status: Menunggu';
      narr.innerHTML = 'Lengkapi 5 blok di atas terlebih dahulu, lalu tekan <strong>Langkah Berikutnya</strong> atau <strong>Jalankan Otomatis</strong>.';
    }
  }

  function bindModule5Events() {
    document.getElementById('redesign-reset-btn').addEventListener('click', function () {
      clearSimTimer();
      redesignValues = { slot1: '', slot2: '', slot3: '', slot4: '', slot5: '' };
      state.redesignSolved = false;
      saveState();
      simStepIdx = -1;
      renderRedesignForm();
      renderStandardSim();
      hideFeedback(document.getElementById('redesign-feedback'));
    });

    document.getElementById('redesign-check-btn').addEventListener('click', checkRedesignSlots);

    document.querySelectorAll('[data-sim-scenario]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        clearSimTimer();
        document.querySelectorAll('[data-sim-scenario]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        simScenario = btn.getAttribute('data-sim-scenario');
        simStepIdx = -1;
        renderStandardSim();
      });
    });

    document.getElementById('std-step-btn').addEventListener('click', function () {
      if (!state.redesignSolved && !checkRedesignSlots()) return;
      var trace = SIM_TRACES[simScenario];
      if (simStepIdx < trace.length - 1) {
        simStepIdx++;
      } else {
        simStepIdx = 0;
      }
      renderStandardSim();
    });

    document.getElementById('std-sim-reset-btn').addEventListener('click', function () {
      clearSimTimer();
      simStepIdx = -1;
      renderStandardSim();
    });

    document.getElementById('std-play-btn').addEventListener('click', function () {
      if (!state.redesignSolved && !checkRedesignSlots()) return;
      var btn = document.getElementById('std-play-btn');
      if (activeSimTimer) {
        clearSimTimer();
        return;
      }
      var trace = SIM_TRACES[simScenario];
      if (simStepIdx >= trace.length - 1) simStepIdx = -1;
      btn.textContent = 'Jeda';
      activeSimTimer = setInterval(function () {
        if (simStepIdx < trace.length - 1) {
          simStepIdx++;
          renderStandardSim();
        } else {
          clearSimTimer();
        }
      }, 850);
    });
  }

  /* =========================================================
     MODUL 6: 10 POIN CHECKLIST & AUDIT POTONGAN DIAGRAM
     ========================================================= */
  var activeChecklistId = 'chk-1';
  var snippetSelectedIds = [];
  var snippetPreviewFixed = false;

  var COMPLETE_SLOTS = {
    slot1: 'Preparation: Siapkan perangkat & panduan',
    slot2: 'Input/Output: INPUT draf prosedur',
    slot3: 'Predefined Process: Jalankan audit checklist',
    slot4: 'On-page Connector: A',
    slot5: 'Document: Cetak dokumen PDF'
  };

  function checkModule6Completion() {
    if (state.checklistChecked.length === DATA.checklistItems.length && state.snippetAuditSolved) {
      markModuleDone(6);
    }
  }

  function renderChecklistSection() {
    var listEl = document.getElementById('checklist-items-list');
    listEl.innerHTML = '';

    var activeItem = DATA.checklistItems.find(function (c) { return c.id === activeChecklistId; }) || DATA.checklistItems[0];

    DATA.checklistItems.forEach(function (item) {
      var isChecked = state.checklistChecked.indexOf(item.id) !== -1;
      var row = document.createElement('label');
      row.className = 'checklist-item' + (isChecked ? ' checked' : '') + (item.id === activeChecklistId ? ' is-focused' : '');

      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = isChecked;
      cb.addEventListener('change', function () {
        activeChecklistId = item.id;
        if (cb.checked) {
          if (state.checklistChecked.indexOf(item.id) === -1) state.checklistChecked.push(item.id);
        } else {
          state.checklistChecked = state.checklistChecked.filter(function (id) { return id !== item.id; });
        }
        saveState();
        renderChecklistSection();
        checkModule6Completion();
      });

      row.addEventListener('click', function () {
        if (activeChecklistId !== item.id) {
          activeChecklistId = item.id;
          renderChecklistSection();
        }
      });

      var num = document.createElement('span');
      num.className = 'checklist-num';
      num.textContent = (item.num < 10 ? '0' : '') + item.num;

      var txt = document.createElement('span');
      txt.textContent = item.text;

      row.appendChild(cb);
      row.appendChild(num);
      row.appendChild(txt);
      listEl.appendChild(row);
    });

    var count = state.checklistChecked.length;
    var pct = Math.round((count / DATA.checklistItems.length) * 100);
    document.getElementById('chk-score-label').textContent = 'Kesiapan Ekspor PNG/PDF: ' + count + '/10 Kriteria Terpenuhi';
    document.getElementById('chk-score-pct').textContent = pct + '%';
    document.getElementById('chk-score-fill').style.width = pct + '%';

    document.getElementById('chk-active-hint').textContent = 'Poin ' + activeItem.num + ': ' + activeItem.hint;
    document.getElementById('chk-svg-wrap').innerHTML = SVG.renderStandardChart(COMPLETE_SLOTS, {
      highlightNodes: activeItem.highlightNodes
    });
  }

  function renderSnippetAudit(graded) {
    var toggleBtn = document.getElementById('snippet-toggle-preview');
    var badge = document.getElementById('snippet-badge');

    if (state.snippetAuditSolved) {
      toggleBtn.classList.remove('hidden');
      toggleBtn.textContent = snippetPreviewFixed ? 'Lihat Potongan Bermasalah' : 'Tampilkan Perbaikan';
    } else {
      toggleBtn.classList.add('hidden');
      snippetPreviewFixed = false;
    }

    badge.className = 'badge ' + (snippetPreviewFixed ? 'badge-success' : 'badge-danger');
    badge.textContent = snippetPreviewFixed ? 'Sudah Sesuai Kaidah Baku' : 'Potongan Bermasalah';
    document.getElementById('snippet-svg-wrap').innerHTML = SVG.renderSnippetAuditChart(snippetPreviewFixed);

    var optsEl = document.getElementById('snippet-options-list');
    optsEl.innerHTML = '';

    DATA.snippetAuditOptions.forEach(function (opt) {
      var lbl = document.createElement('label');
      lbl.className = 'snippet-opt-label';
      var isSelected = snippetSelectedIds.indexOf(opt.id) !== -1;

      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = isSelected;
      cb.addEventListener('change', function () {
        if (cb.checked) {
          if (snippetSelectedIds.indexOf(opt.id) === -1) snippetSelectedIds.push(opt.id);
        } else {
          snippetSelectedIds = snippetSelectedIds.filter(function (id) { return id !== opt.id; });
        }
      });

      if (graded) {
        if (isSelected && opt.isViolation) lbl.classList.add('opt-correct');
        else if (isSelected && !opt.isViolation) lbl.classList.add('opt-wrong');
      }

      var span = document.createElement('span');
      span.textContent = opt.text;
      lbl.appendChild(cb);
      lbl.appendChild(span);
      optsEl.appendChild(lbl);
    });
  }

  function bindModule6Events() {
    document.getElementById('chk-reset-btn').addEventListener('click', function () {
      state.checklistChecked = [];
      saveState();
      renderChecklistSection();
    });

    document.getElementById('chk-check-all-btn').addEventListener('click', function () {
      state.checklistChecked = DATA.checklistItems.map(function (c) { return c.id; });
      saveState();
      renderChecklistSection();
      checkModule6Completion();
    });

    document.getElementById('snippet-reset-btn').addEventListener('click', function () {
      snippetSelectedIds = [];
      snippetPreviewFixed = false;
      state.snippetAuditSolved = false;
      saveState();
      renderSnippetAudit(false);
      hideFeedback(document.getElementById('snippet-feedback'));
    });

    document.getElementById('snippet-toggle-preview').addEventListener('click', function () {
      snippetPreviewFixed = !snippetPreviewFixed;
      renderSnippetAudit(true);
    });

    document.getElementById('snippet-check-btn').addEventListener('click', function () {
      var fb = document.getElementById('snippet-feedback');
      var trueIds = DATA.snippetAuditOptions.filter(function (o) { return o.isViolation; }).map(function (o) { return o.id; });
      var correctPicked = snippetSelectedIds.filter(function (id) { return trueIds.indexOf(id) !== -1; });
      var falsePicked = snippetSelectedIds.filter(function (id) { return trueIds.indexOf(id) === -1; });

      renderSnippetAudit(true);

      if (correctPicked.length === 4 && falsePicked.length === 0) {
        state.snippetAuditSolved = true;
        snippetPreviewFixed = true;
        saveState();
        renderSnippetAudit(true);
        checkModule6Completion();
        setFeedback(fb, 'success', '<strong>Audit Potongan Tepat (4/4 Temuan)!</strong> Diagram di sebelah kiri kini menampilkan versi perbaikan sesuai kaidah baku (MULAI -> Process -> Document -> SELESAI).');
      } else {
        setFeedback(fb, 'error', '<strong>Ditemukan ' + correctPicked.length + '/4 pelanggaran benar</strong>' + (falsePicked.length > 0 ? ' dan terdapat ' + falsePicked.length + ' pilihan pengecoh yang keliru.' : '.') + ' Perhatikan simbol awal/akhir, jenis aktivitas Process, panah Flowline, serta simbol Document untuk PDF.');
      }
    });
  }

  /* =========================================================
     MODUL 7: EVALUASI AKHIR
     ========================================================= */
  var finalQuizAnswers = {};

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
          if (idx === q.correctIndex) lbl.classList.add('opt-correct');
          else if (finalQuizAnswers[q.id] === idx && idx !== q.correctIndex) lbl.classList.add('opt-wrong');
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
    if (state.finalQuizScore !== null && state.finalQuizScore >= 6) {
      markModuleDone(7);
      banner.classList.remove('hidden');
      summary.textContent = 'Skor Evaluasi Akhir Anda: ' + state.finalQuizScore + '/8 • Modul selesai: ' + state.completedModules.length + '/7.';
    } else {
      banner.classList.add('hidden');
    }
  }

  function bindModule7Events() {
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

      if (score >= 6) {
        setFeedback(fb, 'success', '<strong>Skor Evaluasi Akhir: ' + score + '/8 (Lulus!).</strong> Modul 7 selesai.');
      } else {
        setFeedback(fb, 'error', '<strong>Skor Evaluasi Akhir: ' + score + '/8.</strong> Minimal skor 6/8 untuk lulus. Pelajari penjelasan di setiap soal lalu coba ulangi kuis.');
      }
      checkModule7Completion();
    });
  }

  /* =========================================================
     BOOT & RESET
     ========================================================= */
  function resetAllProgress() {
    clearSimTimer();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // Abaikan jika localStorage tidak tersedia
    }
    state = {
      activeModule: 1,
      completedModules: [],
      solvedClinicBugs: [],
      redesignSolved: false,
      checklistChecked: [],
      snippetAuditSolved: false,
      finalQuizScore: null
    };

    initTypeClassification();

    activeSymbolId = 'terminator';
    symbolQuizAnswers = {};
    renderSymbolGallery();
    renderSymbolQuiz();

    activeRuleId = 'flow-dir';
    layoutQuizAnswers = {};
    renderRuleComparisonSection();
    renderLayoutQuiz();

    activeClinicBugId = 'v1';
    clinicForceDraft = false;
    document.querySelectorAll('[data-clinic-view]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-clinic-view') === 'progressive');
    });
    renderClinic();

    redesignValues = { slot1: '', slot2: '', slot3: '', slot4: '', slot5: '' };
    simScenario = 'pass';
    simStepIdx = -1;
    document.querySelectorAll('[data-sim-scenario]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-sim-scenario') === 'pass');
    });
    renderRedesignForm();
    renderStandardSim();
    hideFeedback(document.getElementById('redesign-feedback'));

    activeChecklistId = 'chk-1';
    snippetSelectedIds = [];
    snippetPreviewFixed = false;
    renderChecklistSection();
    renderSnippetAudit(false);
    hideFeedback(document.getElementById('snippet-feedback'));

    finalQuizAnswers = {};
    renderFinalQuiz(false);
    hideFeedback(document.getElementById('final-quiz-feedback'));
    checkModule7Completion();

    switchModule(1);
    updateProgressUI();
  }

  function init() {
    document.querySelectorAll('[data-goto]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchModule(Number(btn.getAttribute('data-goto')));
      });
    });

    document.getElementById('btn-reset-all').addEventListener('click', resetAllProgress);

    renderModule1Theory();
    bindModule1Events();
    initTypeClassification();

    renderSymbolGallery();
    document.getElementById('symbol-quiz-reset').addEventListener('click', function () {
      symbolQuizAnswers = {};
      renderSymbolQuiz();
    });
    renderSymbolQuiz();

    renderRuleComparisonSection();
    document.getElementById('layout-quiz-reset').addEventListener('click', function () {
      layoutQuizAnswers = {};
      renderLayoutQuiz();
    });
    renderLayoutQuiz();

    bindClinicEvents();
    renderClinic();

    renderRedesignForm();
    bindModule5Events();
    renderStandardSim();

    renderChecklistSection();
    renderSnippetAudit(false);
    bindModule6Events();

    renderFinalQuiz(false);
    bindModule7Events();
    checkModule7Completion();

    switchModule(state.activeModule);
    updateProgressUI();
  }

  document.addEventListener('DOMContentLoaded', init);
})();

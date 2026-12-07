(function () {
  'use strict';

  window.FlowLabData = {
    modules: [
      { id: 1, shortTitle: 'Konsep & 5 Jenis', fullTitle: 'Pengertian, Fungsi & 5 Jenis Flowchart' },
      { id: 2, shortTitle: '10 Simbol Baku', fullTitle: 'Katalog 10 Simbol Baku Flowchart' },
      { id: 3, shortTitle: 'Kaidah Tata Letak', fullTitle: 'Kaidah Penyusunan & Keterbacaan Profesional' },
      { id: 4, shortTitle: 'Flowchart Clinic (8 Bug)', fullTitle: 'Audit 8 Pelanggaran Kaidah Baku (Lab PPLG)' },
      { id: 5, shortTitle: 'Rancang & Simulasi', fullTitle: 'Perancangan Ulang & Simulasi Alur Baku' },
      { id: 6, shortTitle: 'Checklist & Audit Mini', fullTitle: '10 Poin Self-Audit Checklist & Audit Potongan Diagram' },
      { id: 7, shortTitle: 'Evaluasi Akhir', fullTitle: 'Evaluasi Akhir Simbol Baku & Kaidah Flowchart' }
    ],

    functionsPplg: [
      {
        id: 'fn-doc',
        badge: '1. Alat Dokumentasi Visual',
        title: 'Bahasa Visual Seragam',
        desc: 'Menyediakan bahasa visual yang seragam dan mudah dipahami oleh seluruh tim pengembang.'
      },
      {
        id: 'fn-comm',
        badge: '2. Media Komunikasi',
        title: 'Menjembatani Pemangku Kepentingan',
        desc: 'Menjembatani pemahaman antara analis sistem, desainer, dan pemangku kepentingan (stakeholder).'
      },
      {
        id: 'fn-audit',
        badge: '3. Alat Audit Prosedur',
        title: 'Deteksi Dini Celah Alur',
        desc: 'Memudahkan deteksi langkah yang hilang, berulang tanpa perlu, atau tidak jelas arah alurnya sebelum sistem dibangun.'
      }
    ],

    flowchartTypes: [
      {
        id: 'system',
        name: 'System Flowchart',
        shortTag: 'Makro Sistem',
        colorClass: 'type-system',
        focus: 'Menggambarkan alur kerja sistem secara makro (hubungan antar-perangkat, basis data, berkas, dan keluaran).',
        example: 'Alur kerja sistem manajemen arsip LMS sekolah secara keseluruhan.'
      },
      {
        id: 'program',
        name: 'Program Flowchart',
        shortTag: 'Rincian Modul',
        colorClass: 'type-program',
        focus: 'Menggambarkan rincian langkah internal suatu modul perangkat lunak secara terperinci.',
        example: 'Diagram alir rinci modul unggah berkas (file upload) pada aplikasi web.'
      },
      {
        id: 'process',
        name: 'Process Flowchart',
        shortTag: 'Prosedur Kerja',
        colorClass: 'type-process',
        focus: 'Menggambarkan urutan langkah prosedur kerja operasional atau rekayasa.',
        example: 'Prosedur pembuatan, peninjauan, dan revisi dokumen flowchart di Lab PPLG.'
      },
      {
        id: 'document',
        name: 'Document Flowchart',
        shortTag: 'Aliran Formulir',
        colorClass: 'type-document',
        focus: 'Melacak perpindahan dokumen/formulir (cetak maupun digital) antar-bagian atau peran.',
        example: 'Alur formulir persetujuan rancangan antarmuka dari desainer ke koordinator proyek hingga arsip.'
      },
      {
        id: 'schematic',
        name: 'Schematic Flowchart',
        shortTag: 'Visual Perangkat',
        colorClass: 'type-schematic',
        focus: 'Memadukan simbol standar flowchart dengan ikon/gambar perangkat fisik agar mudah dipahami orang awam.',
        example: 'Bagan alur perangkat PC, proyektor, dan printer di laboratorium komputer.'
      }
    ],

    typeClassificationItems: [
      {
        id: 'tc-schematic',
        scenario: 'Bagan alur perangkat PC, proyektor, dan printer di laboratorium',
        category: 'schematic',
        reason: 'Memadukan hubungan perangkat fisik (PC, proyektor, printer) agar mudah dipahami sehingga termasuk Schematic Flowchart.'
      },
      {
        id: 'tc-document',
        scenario: 'Alur perpindahan berkas cetak formulir persetujuan desain antarmuka dari desainer ke koordinator proyek hingga arsip',
        category: 'document',
        reason: 'Melacak perpindahan berkas cetak formulir persetujuan antar-peran merupakan fokus Document Flowchart.'
      },
      {
        id: 'tc-system',
        scenario: 'Alur kerja sistem manajemen arsip LMS sekolah secara keseluruhan',
        category: 'system',
        reason: 'Menggambarkan alur kerja sistem secara makro (basis data, berkas, dan keluaran) merupakan System Flowchart.'
      },
      {
        id: 'tc-program',
        scenario: 'Diagram alir rinci modul unggah berkas pada aplikasi web',
        category: 'program',
        reason: 'Merinci langkah internal suatu modul perangkat lunak secara spesifik termasuk Program Flowchart.'
      },
      {
        id: 'tc-process',
        scenario: 'Prosedur pembuatan, peninjauan, dan revisi dokumen flowchart di Lab PPLG',
        category: 'process',
        reason: 'Mengurutkan langkah prosedur kerja operasional atau rekayasa merupakan ciri Process Flowchart.'
      }
    ],

    symbols: [
      {
        id: 'terminator',
        name: 'Terminator',
        shape: 'Oval / Kapsul',
        categoryColor: 'Merah Muda (Rose)',
        functionText: 'Menandai titik awal (Mulai / Start) dan titik akhir (Selesai / End) suatu diagram alir.',
        exampleText: 'MULAI, SELESAI',
        tip: 'Setiap diagram alir wajib diawali satu Terminator MULAI dan ditutup Terminator SELESAI.'
      },
      {
        id: 'flowline',
        name: 'Flowline',
        shape: 'Garis Berpanah',
        categoryColor: 'Gelap / Slate',
        functionText: 'Menghubungkan antar-simbol dan menunjukkan arah urutan aliran proses.',
        exampleText: 'Panah berlabel Ya / Tidak',
        tip: 'Seluruh garis penghubung wajib memiliki kepala panah yang jelas dan tidak saling bersilangan.'
      },
      {
        id: 'process',
        name: 'Process',
        shape: 'Persegi Panjang',
        categoryColor: 'Biru (Blue)',
        functionText: 'Menyatakan satu aktivitas, tindakan, atau pengolahan kerja yang dilakukan.',
        exampleText: 'Buat diagram alir',
        tip: 'Gunakan frasa kata kerja singkat (3–5 kata) untuk menggambarkan satu aktivitas yang dilakukan.'
      },
      {
        id: 'io',
        name: 'Input / Output (Data)',
        shape: 'Jajar Genjang',
        categoryColor: 'Hijau (Emerald)',
        functionText: 'Menyatakan proses masukan (menerima data/bahan) atau keluaran (menampilkan/mengirim hasil).',
        exampleText: 'INPUT draf prosedur',
        tip: 'Bedakan dengan Document: Input/Output dipakai untuk menerima data/bahan atau mengirim hasil secara umum.'
      },
      {
        id: 'decision',
        name: 'Decision',
        shape: 'Belah Ketupat',
        categoryColor: 'Kuning (Amber)',
        functionText: 'Menyatakan titik pemeriksaan/pertanyaan dengan jalur keluar berlabel jelas.',
        exampleText: 'Sesuai standar?',
        tip: 'Wajib memiliki label jalur keluar yang tegas, misalnya Ya dan Tidak.'
      },
      {
        id: 'preparation',
        name: 'Preparation',
        shape: 'Segi Enam (Heksagon)',
        categoryColor: 'Ungu (Violet)',
        functionText: 'Menyatakan langkah persiapan awal, penyiapan perangkat, templat, atau pengaturan awal sebelum aktivitas utama.',
        exampleText: 'Siapkan templat Draw.io',
        tip: 'Jangan memakai persegi panjang Process untuk langkah penyiapan perangkat, templat, atau pengaturan awal.'
      },
      {
        id: 'predefined',
        name: 'Predefined Process',
        shape: 'Persegi Panjang Bergaris Tepi Ganda',
        categoryColor: 'Indigo',
        functionText: 'Merujuk pada prosedur atau sub-diagram terpisah yang langkah detailnya sudah didefinisikan di tempat lain.',
        exampleText: 'Jalankan audit checklist',
        tip: 'Garis vertikal ganda di sisi kiri dan kanan menandakan sub-prosedur yang berdiri sendiri.'
      },
      {
        id: 'document',
        name: 'Document',
        shape: 'Persegi Panjang Berdasar Gelombang',
        categoryColor: 'Teal (Toska)',
        functionText: 'Menyatakan dokumen tunggal (cetak atau berkas PDF/laporan) sebagai masukan atau keluaran.',
        exampleText: 'Cetak dokumen PDF',
        tip: 'Gunakan simbol ini khusus untuk berkas laporan, formulir cetak, atau dokumen PDF akhir.'
      },
      {
        id: 'onpage',
        name: 'On-page Connector',
        shape: 'Lingkaran Kecil Berlabel Huruf',
        categoryColor: 'Oranye (Orange)',
        functionText: 'Menyambungkan aliran diagram yang terpisah pada halaman yang sama agar garis panah tidak panjang atau bersilangan.',
        exampleText: 'A -> A',
        tip: 'Pasangkan dua lingkaran berlabel huruf sama (misal A ke A) agar alur revisi tidak menabrak simbol lain.'
      },
      {
        id: 'offpage',
        name: 'Off-page Connector',
        shape: 'Segilima Mengarah ke Bawah Berlabel Angka',
        categoryColor: 'Oranye (Orange)',
        functionText: 'Menyambungkan aliran diagram yang berlanjut ke halaman berbeda.',
        exampleText: '1 -> 1',
        tip: 'Gunakan label angka (misal 1) saat diagram alir terlalu panjang dan bersambung ke halaman berikutnya.'
      }
    ],

    symbolQuiz: [
      {
        id: 'sq1',
        instruction: 'Siapkan perangkat, templat Draw.io & panduan simbol baku sebelum menggambar',
        answer: 'preparation',
        explain: 'Penyiapan awal, perangkat, templat, atau pengaturan awal sebelum aktivitas utama memakai simbol Preparation (Segi Enam).'
      },
      {
        id: 'sq2',
        instruction: 'Jalankan audit checklist (sub-prosedur terpisah yang detailnya ada di dokumen lain)',
        answer: 'predefined',
        explain: 'Pemanggilan prosedur atau sub-diagram terpisah memakai simbol Predefined Process (persegi panjang bergaris tepi ganda).'
      },
      {
        id: 'sq3',
        instruction: 'Cetak dokumen PDF laporan akhir prosedur',
        answer: 'document',
        explain: 'Keluaran atau masukan berupa dokumen tunggal (cetak/PDF/laporan) memakai simbol Document (berdasar gelombang).'
      },
      {
        id: 'sq4',
        instruction: 'Menyambungkan jalur revisi ke langkah sebelumnya pada halaman yang sama tanpa garis bersilangan',
        answer: 'onpage',
        explain: 'Penyambungan aliran terpisah pada halaman yang sama memakai On-page Connector (lingkaran kecil berlabel huruf).'
      },
      {
        id: 'sq5',
        instruction: 'Menyambungkan aliran diagram yang berlanjut ke halaman dokumen berikutnya',
        answer: 'offpage',
        explain: 'Penyambungan aliran ke halaman berbeda memakai Off-page Connector (segilima mengarah ke bawah berlabel angka).'
      },
      {
        id: 'sq6',
        instruction: 'Sesuai standar? (dengan jalur keluar Ya dan Tidak)',
        answer: 'decision',
        explain: 'Titik pemeriksaan/pertanyaan bercabang memakai simbol Decision (Belah Ketupat).'
      },
      {
        id: 'sq7',
        instruction: 'INPUT draf prosedur dari pengguna',
        answer: 'io',
        explain: 'Penerimaan masukan draf atau pengiriman hasil umum memakai Input / Output (Jajar Genjang).'
      },
      {
        id: 'sq8',
        instruction: 'Menandai titik MULAI dan SELESAI pada diagram alir',
        answer: 'terminator',
        explain: 'Titik awal dan titik akhir diagram selalu ditandai dengan Terminator (Oval / Kapsul).'
      }
    ],

    layoutRules: [
      {
        id: 'flow-dir',
        title: '1. Arah Aliran Standar',
        summary: 'Susun aliran utama dari atas ke bawah (top-to-bottom) atau kiri ke kanan (left-to-right) secara konsisten.',
        badDesc: 'Arah alur bolak-balik acak: kanan, lalu naik ke kiri, lalu turun mendadak tanpa pola.',
        goodDesc: 'Alur utama mengalir konsisten dari atas ke bawah dengan cabang samping yang terstruktur.'
      },
      {
        id: 'no-cross',
        title: '2. Bebas Garis Bersilangan',
        summary: 'Hindari garis Flowline yang menabrak simbol atau saling menyilang. Gunakan On-page Connector (lingkaran berlabel huruf berpasangan) bila perlu kembali ke bagian atas diagram.',
        badDesc: 'Panah kembali ditarik melintang menabrak simbol di atasnya sehingga sulit dilacak.',
        goodDesc: 'Alur revisi menggunakan pasangan On-page Connector berlabel huruf A -> A sehingga bersih tanpa silang.'
      },
      {
        id: 'concise-label',
        title: '3. Label Ringkas dan Jelas (3–5 Kata)',
        summary: 'Tulis instruksi di dalam simbol menggunakan frasa kata kerja singkat (3–5 kata), bukan kalimat panjang berbentuk paragraf.',
        badDesc: 'Paragraf panjang: "Siswa duduk di lab lalu membuka komputer dan menyiapkan lembar kerja..."',
        goodDesc: 'Frasa singkat & jelas: "Siapkan perangkat & panduan" (3–4 kata kerja aktif).'
      },
      {
        id: 'decision-label',
        title: '4. Kejelasan Jalur Keputusan',
        summary: 'Setiap jalur keluar dari simbol Decision wajib diberi label yang tegas (misalnya Ya dan Tidak).',
        badDesc: 'Dua panah keluar dari belah ketupat tanpa tulisan Ya atau Tidak sehingga pembaca menebak-nebak.',
        goodDesc: 'Kedua panah keluar Decision diberi label tegas "Ya" dan "Tidak".'
      },
      {
        id: 'grid-terminator',
        title: '5. Proporsi & Keselarasan Grid',
        summary: 'Gunakan ukuran simbol yang seragam, aktifkan fitur Grid & Snap di Draw.io, serta diawali dan diakhiri dengan simbol Terminator.',
        badDesc: 'Ukuran simbol tidak seragam, miring dari sumbu grid, dan tidak ditutup Terminator SELESAI.',
        goodDesc: 'Simbol seragam sejajar rapi memakai Grid & Snap, dan ditutup Terminator MULAI hingga SELESAI.'
      }
    ],

    layoutQuiz: [
      {
        id: 'lq1',
        caseTitle: 'Kasus A: Teks dalam kotak Process berbunyi: "Siswa duduk di lab lalu membuka komputer dan menyiapkan lembar kerja serta membaca panduan simbol baku flowchart yang dibagikan guru di meja masing-masing."',
        options: [
          { id: 'ok', text: 'Sudah sesuai kaidah tata letak profesional' },
          { id: 'concise', text: 'Melanggar kaidah Label Ringkas dan Jelas (teks berbentuk paragraf, seharusnya 3–5 kata)' },
          { id: 'cross', text: 'Melanggar kaidah Bebas Garis Bersilangan' }
        ],
        correct: 'concise',
        explain: 'Label di dalam simbol wajib ringkas dan jelas (3–5 kata kerja), bukan kalimat panjang berbentuk paragraf.'
      },
      {
        id: 'lq2',
        caseTitle: 'Kasus B: Garis kembali dari langkah "Perbaiki diagram" ditarik panjang ke atas hingga menabrak dan memotong simbol lain di jalur utama.',
        options: [
          { id: 'ok', text: 'Sudah sesuai kaidah tata letak profesional' },
          { id: 'dir', text: 'Melanggar kaidah Arah Aliran Standar' },
          { id: 'cross', text: 'Melanggar kaidah Bebas Garis Bersilangan (seharusnya pakai On-page Connector)' }
        ],
        correct: 'cross',
        explain: 'Gunakan pasangan On-page Connector (lingkaran berlabel huruf) untuk kembali ke bagian atas diagram tanpa menabrak simbol.'
      },
      {
        id: 'lq3',
        caseTitle: 'Kasus C: Simbol Decision "Sesuai standar?" memiliki satu panah ke bawah dan satu panah ke kanan, tetapi keduanya polos tanpa label teks.',
        options: [
          { id: 'decision', text: 'Melanggar kaidah Kejelasan Jalur Keputusan (tidak ada label Ya / Tidak)' },
          { id: 'grid', text: 'Melanggar kaidah Proporsi & Keselarasan Grid' },
          { id: 'ok', text: 'Sudah sesuai kaidah tata letak profesional' }
        ],
        correct: 'decision',
        explain: 'Setiap jalur keluar dari simbol Decision wajib diberi label yang tegas seperti Ya dan Tidak.'
      },
      {
        id: 'lq4',
        caseTitle: 'Kasus D: Diagram alir dimulai dengan Oval "MULAI", mengalir rapi dari atas ke bawah sejajar fitur Grid & Snap, setiap simbol berisi 3 kata, dan ditutup Oval "SELESAI".',
        options: [
          { id: 'concise', text: 'Melanggar kaidah Label Ringkas dan Jelas' },
          { id: 'ok', text: 'Sudah sesuai seluruh kaidah penyusunan profesional' },
          { id: 'decision', text: 'Melanggar kaidah Kejelasan Jalur Keputusan' }
        ],
        correct: 'ok',
        explain: 'Tepat! Diagram sudah memenuhi konsistensi arah atas-ke-bawah, keselarasan Grid & Snap, label 3 kata, dan Terminator lengkap.'
      },
      {
        id: 'lq5',
        caseTitle: 'Kasus E: Diagram memiliki ukuran simbol tidak seragam, miring dari grid, dan berakhir di kotak Process tanpa Terminator SELESAI.',
        options: [
          { id: 'ok', text: 'Sudah sesuai kaidah tata letak profesional' },
          { id: 'grid-term', text: 'Melanggar kaidah Proporsi & Keselarasan Grid serta kelengkapan Terminator SELESAI' },
          { id: 'concise', text: 'Hanya melanggar batas 3–5 kata' }
        ],
        correct: 'grid-term',
        explain: 'Gunakan ukuran simbol seragam, aktifkan Grid & Snap, serta awali dan akhiri diagram dengan simbol Terminator.'
      }
    ],

    clinicViolations: [
      {
        id: 'v1',
        num: 1,
        shortTitle: '1. Tanpa Terminator MULAI/SELESAI',
        title: 'Pelanggaran 1: Awal & Akhir Tanpa Simbol Terminator',
        draftIssue: 'Awal dan akhir diagram tidak menggunakan simbol Terminator (oval/kapsul) sebagai penanda batas mulai dan berakhirnya alur.',
        options: [
          { id: 'a', text: 'Tambahkan simbol Terminator (Oval/Kapsul) MULAI di awal dan SELESAI di akhir diagram.', correct: true },
          { id: 'b', text: 'Tambahkan simbol Document bertuliskan MULAI di paling atas.', correct: false },
          { id: 'c', text: 'Ganti langkah pertama menjadi Off-page Connector angka 1.', correct: false }
        ],
        fixExplain: 'Setiap diagram alir wajib diawali simbol Terminator MULAI dan ditutup Terminator SELESAI sebagai batas resmi alur.'
      },
      {
        id: 'v2',
        num: 2,
        shortTitle: '2. Garis Masuk Mengambang',
        title: 'Pelanggaran 2: Garis Masuk Pertama Mengambang Tanpa Simbol Asal',
        draftIssue: 'Garis penghubung (Flowline) masuk pertama mengambang dari atas tanpa simbol asal yang jelas.',
        options: [
          { id: 'a', text: 'Biarkan garis mengambang di atas selama memiliki kepala panah.', correct: false },
          { id: 'b', text: 'Sambungkan garis masuk pertama dari simbol Terminator MULAI agar asal aliran jelas.', correct: true },
          { id: 'c', text: 'Hapus seluruh garis panah di bagian tengah diagram.', correct: false }
        ],
        fixExplain: 'Flowline tidak boleh mengambang tanpa simbol asal; garis masuk pertama harus berasal jelas dari Terminator MULAI.'
      },
      {
        id: 'v3',
        num: 3,
        shortTitle: '3. Preparation & Paragraf 21 Kata',
        title: 'Pelanggaran 3: Persiapan Pakai Process & Paragraf 21 Kata',
        draftIssue: 'Salah simbol (memakai Process persegi panjang, seharusnya Preparation heksagon) dan teks berbentuk paragraf 21 kata: "Siswa duduk di lab lalu membuka komputer dan menyiapkan lembar kerja serta membaca panduan simbol baku flowchart yang dibagikan guru di meja masing-masing".',
        options: [
          { id: 'a', text: 'Pertahankan simbol Process dan tambahkan lebih banyak kalimat detail.', correct: false },
          { id: 'b', text: 'Ubah menjadi simbol Preparation (Heksagon) dengan label ringkas 3–5 kata: "Siapkan perangkat & panduan".', correct: true },
          { id: 'c', text: 'Ubah menjadi simbol Decision (Belah Ketupat).', correct: false }
        ],
        fixExplain: 'Persiapan perangkat dan panduan wajib memakai simbol Preparation (Heksagon) dengan frasa singkat "Siapkan perangkat & panduan".'
      },
      {
        id: 'v4',
        num: 4,
        shortTitle: '4. Masukan Pakai Process',
        title: 'Pelanggaran 4: "Terima draf narasi prosedur dari guru" Pakai Process',
        draftIssue: 'Langkah "Terima draf narasi prosedur dari guru" memakai simbol Process (persegi panjang), padahal merupakan aktivitas masukan menerima data/bahan.',
        options: [
          { id: 'a', text: 'Ubah menjadi simbol Input/Output (Jajar Genjang) berlabel "INPUT draf prosedur".', correct: true },
          { id: 'b', text: 'Ubah menjadi simbol Terminator berlabel "DRAF".', correct: false },
          { id: 'c', text: 'Ubah menjadi lingkaran On-page Connector.', correct: false }
        ],
        fixExplain: 'Aktivitas menerima masukan data/bahan harus memakai simbol Input/Output (Jajar Genjang) berlabel "INPUT draf prosedur".'
      },
      {
        id: 'v5',
        num: 5,
        shortTitle: '5. Gambar Ulang Pakai I/O',
        title: 'Pelanggaran 5: "Gambar ulang flowchart di aplikasi Draw.io" Pakai I/O',
        draftIssue: 'Langkah "Gambar ulang flowchart di aplikasi Draw.io" justru memakai Input/Output (jajar genjang), padahal merupakan aktivitas pengolahan kerja.',
        options: [
          { id: 'a', text: 'Ubah menjadi simbol Document karena hasilnya diagram.', correct: false },
          { id: 'b', text: 'Ubah menjadi simbol Process (Persegi Panjang) berlabel "Buat diagram alir".', correct: true },
          { id: 'c', text: 'Ubah menjadi simbol Off-page Connector.', correct: false }
        ],
        fixExplain: 'Aktivitas pengolahan kerja langsung wajib menggunakan simbol Process (Persegi Panjang) berlabel ringkas "Buat diagram alir".'
      },
      {
        id: 'v6',
        num: 6,
        shortTitle: '6. Checklist Pakai Process Biasa',
        title: 'Pelanggaran 6: "Flowchart Standards Checklist" Pakai Process Biasa',
        draftIssue: 'Langkah "Jalankan prosedur pemeriksaan standar (Flowchart Standards Checklist)" memakai Process biasa, padahal memanggil prosedur audit terpisah.',
        options: [
          { id: 'a', text: 'Ubah menjadi simbol Predefined Process (garis tepi ganda) berlabel "Jalankan audit checklist".', correct: true },
          { id: 'b', text: 'Ubah menjadi simbol Preparation.', correct: false },
          { id: 'c', text: 'Hapus langkah pemeriksaan agar diagram lebih pendek.', correct: false }
        ],
        fixExplain: 'Pemanggilan prosedur audit terpisah wajib memakai Predefined Process (persegi panjang bergaris tepi ganda).'
      },
      {
        id: 'v7',
        num: 7,
        shortTitle: '7. Decision Polos & Loop Menabrak',
        title: 'Pelanggaran 7: Decision Tanpa Label & Garis Loop Menabrak Simbol',
        draftIssue: 'Jalur keluar Decision ("Apakah sudah sesuai standar?") tidak memiliki label kondisi (Ya/Tidak), dan garis kembali (loop revisi) ditarik melintang menabrak simbol lain.',
        options: [
          { id: 'a', text: 'Biarkan garis menabrak simbol asalkan warnanya merah.', correct: false },
          { id: 'b', text: 'Beri label tegas "Ya" & "Tidak" pada Decision, lalu pakai On-page Connector lingkaran "A" untuk loop revisi.', correct: true },
          { id: 'c', text: 'Ganti Decision dengan Jajar Genjang agar tidak perlu label cabang.', correct: false }
        ],
        fixExplain: 'Decision wajib berlabel Ya/Tidak, dan jalur kembali pada halaman sama harus memakai On-page Connector lingkaran berlabel A.'
      },
      {
        id: 'v8',
        num: 8,
        shortTitle: '8. PDF Pakai Process & Tanpa SELESAI',
        title: 'Pelanggaran 8: "Cetak dokumen PDF Flowchart Final" Pakai Process',
        draftIssue: 'Langkah "Cetak dokumen PDF Flowchart Final" memakai Process biasa (seharusnya Document berdasar gelombang), serta tidak ditutup simbol Terminator SELESAI.',
        options: [
          { id: 'a', text: 'Ubah keluaran PDF menjadi simbol Document (berdasar gelombang) "Cetak dokumen PDF" dan tutup dengan Terminator SELESAI.', correct: true },
          { id: 'b', text: 'Ubah keluaran PDF menjadi simbol Preparation tanpa Terminator.', correct: false },
          { id: 'c', text: 'Tambahkan panah kembali ke MULAI agar diagram terus berputar.', correct: false }
        ],
        fixExplain: 'Keluaran berkas dokumen tunggal memakai simbol Document, dan akhir diagram wajib ditutup Terminator (Oval) SELESAI.'
      }
    ],

    redesignSlots: [
      {
        id: 'slot1',
        label: 'Blok 2 — Persiapan Awal (Heksagon)',
        correct: 'Preparation: Siapkan perangkat & panduan',
        choices: [
          'Preparation: Siapkan perangkat & panduan',
          'Process: Siswa duduk lalu siapkan lembar kerja',
          'Document: Siapkan perangkat & panduan'
        ]
      },
      {
        id: 'slot2',
        label: 'Blok 3 — Masukan Draf (Jajar Genjang)',
        correct: 'Input/Output: INPUT draf prosedur',
        choices: [
          'Process: INPUT draf prosedur',
          'Input/Output: INPUT draf prosedur',
          'Decision: INPUT draf prosedur'
        ]
      },
      {
        id: 'slot3',
        label: 'Blok 5 — Sub-prosedur Cek (Garis Tepi Ganda)',
        correct: 'Predefined Process: Jalankan audit checklist',
        choices: [
          'Process: Jalankan audit checklist',
          'Predefined Process: Jalankan audit checklist',
          'Preparation: Jalankan audit checklist'
        ]
      },
      {
        id: 'slot4',
        label: 'Blok 7 — Penghubung Revisi Halaman Sama',
        correct: 'On-page Connector: A',
        choices: [
          'On-page Connector: A',
          'Off-page Connector: 1',
          'Terminator: SELESAI'
        ]
      },
      {
        id: 'slot5',
        label: 'Blok 8 — Keluaran Berkas PDF (Gelombang)',
        correct: 'Document: Cetak dokumen PDF',
        choices: [
          'Input/Output: Cetak dokumen PDF',
          'Process: Cetak dokumen PDF',
          'Document: Cetak dokumen PDF'
        ]
      }
    ],

    checklistItems: [
      {
        id: 'chk-1',
        num: 1,
        text: 'Diagram memiliki judul jelas dan jenis flowchart sesuai tujuan dokumentasi.',
        highlightNodes: ['title-banner'],
        hint: 'Pastikan judul prosedur & kategori (misal: Process Flowchart) tercantum jelas di bagian atas.'
      },
      {
        id: 'chk-2',
        num: 2,
        text: 'Diawali dan diakhiri dengan simbol Terminator (oval/kapsul).',
        highlightNodes: ['start', 'end'],
        hint: 'Titik MULAI dan SELESAI menggunakan bentuk oval/kapsul.'
      },
      {
        id: 'chk-3',
        num: 3,
        text: 'Simbol Preparation, Input/Output, Process, dan Document digunakan tepat sesuai fungsinya.',
        highlightNodes: ['prep', 'io', 'proc', 'doc'],
        hint: 'Heksagon untuk persiapan, jajar genjang untuk input, persegi panjang untuk proses, gelombang untuk PDF.'
      },
      {
        id: 'chk-4',
        num: 4,
        text: 'Pemanggilan prosedur terpisah menggunakan simbol Predefined Process (garis tepi ganda).',
        highlightNodes: ['predef'],
        hint: 'Langkah "Jalankan audit checklist" memakai persegi panjang bergaris tepi ganda.'
      },
      {
        id: 'chk-5',
        num: 5,
        text: 'Simbol Decision memiliki label arah keluar yang jelas (Ya/Tidak).',
        highlightNodes: ['dec'],
        hint: 'Setiap cabang keluar belah ketupat wajib berlabel Ya dan Tidak.'
      },
      {
        id: 'chk-6',
        num: 6,
        text: 'Seluruh Flowline dilengkapi kepala anak panah yang menyambung rapi tanpa garis putus.',
        highlightNodes: ['start', 'prep', 'io', 'proc', 'predef', 'dec', 'doc', 'end'],
        hint: 'Semua garis penghubung memiliki ujung panah tegas menuju simbol berikutnya.'
      },
      {
        id: 'chk-7',
        num: 7,
        text: 'Tidak ada garis Flowline yang saling bersilangan menabrak simbol (menggunakan On-page Connector bila perlu).',
        highlightNodes: ['conn-in', 'conn-out', 'revisi'],
        hint: 'Jalur revisi kembali menggunakan pasangan lingkaran On-page Connector A.'
      },
      {
        id: 'chk-8',
        num: 8,
        text: 'Arah aliran utama konsisten (atas-ke-bawah atau kiri-ke-kanan).',
        highlightNodes: ['start', 'prep', 'io', 'proc', 'predef', 'dec', 'doc', 'end'],
        hint: 'Tulang punggung prosedur mengalir lurus konsisten dari atas ke bawah.'
      },
      {
        id: 'chk-9',
        num: 9,
        text: 'Teks di dalam setiap simbol singkat, padat (3–5 kata), tidak ambigu, dan mudah terbaca.',
        highlightNodes: ['prep', 'io', 'proc', 'predef', 'dec', 'revisi', 'doc'],
        hint: 'Setiap blok memakai frasa kata kerja singkat 3–5 kata.'
      },
      {
        id: 'chk-10',
        num: 10,
        text: 'Ukuran simbol proporsional, sejajar pada grid, dan berhasil diekspor ke PNG/PDF dengan jelas.',
        highlightNodes: ['start', 'prep', 'io', 'proc', 'predef', 'dec', 'doc', 'end'],
        hint: 'Seluruh simbol seragam, sejajar pada grid, dan siap diekspor ke PNG/PDF dengan jelas.'
      }
    ],

    snippetAuditOptions: [
      {
        id: 'sa-1',
        text: 'Tidak ada simbol Terminator (MULAI dan SELESAI) -> Tambahkan oval/kapsul di awal dan akhir.',
        isViolation: true,
        explain: 'Benar! Diagram langsung masuk ke jajar genjang dan berhenti tanpa Terminator MULAI maupun SELESAI.'
      },
      {
        id: 'sa-2',
        text: 'Jajar genjang (Input/Output) salah dipakai untuk aktivitas menyusun tata letak -> Ganti dengan persegi panjang (Process).',
        isViolation: true,
        explain: 'Benar! Menyusun tata letak simbol adalah aktivitas pengerjaan (Process), bukan Input/Output.'
      },
      {
        id: 'sa-3',
        text: 'Garis penghubung tidak memiliki kepala anak panah -> Gunakan Flowline berpanah.',
        isViolation: true,
        explain: 'Benar! Garis lurus tanpa kepala panah melanggar kaidah kejelasan arah Flowline.'
      },
      {
        id: 'sa-4',
        text: 'Belah ketupat (Decision) salah dipakai untuk keluaran cetak PDF -> Ganti dengan simbol Document.',
        isViolation: true,
        explain: 'Benar! "Cetak PDF Final" adalah keluaran dokumen tunggal sehingga harus memakai simbol Document, bukan Decision.'
      },
      {
        id: 'sa-5',
        text: 'Seharusnya memakai Off-page Connector angka 1 di antara kedua simbol tersebut.',
        isViolation: false,
        explain: 'Bukan pelanggaran yang relevan: kedua langkah berada pada halaman yang sama dan berurutan langsung.'
      },
      {
        id: 'sa-6',
        text: 'Label "Susun tata letak simbol di Draw.io" wajib diperpanjang menjadi satu paragraf lengkap.',
        isViolation: false,
        explain: 'Justru keliru! Kaidah tata letak menganjurkan label singkat 3–5 kata, bukan paragraf panjang.'
      }
    ],

    finalQuiz: [
      {
        id: 'fq1',
        question: '1. Dalam bidang PPLG, manakah yang termasuk tiga fungsi utama flowchart?',
        options: [
          'Menghitung rumus otomatis, menyimpan sandi pengguna, dan mengganti server',
          'Alat dokumentasi visual, media komunikasi tim & stakeholder, dan alat audit prosedur',
          'Compiler kode sumber, basis data relasional, dan antarmuka jaringan',
          'Pengganti desain UI, penguji performa RAM, dan pencetak kode program'
        ],
        correctIndex: 1,
        explain: 'Flowchart berfungsi sebagai alat dokumentasi visual, media komunikasi antar-tim/stakeholder, dan alat audit prosedur sebelum sistem dibangun.'
      },
      {
        id: 'fq2',
        question: '2. Sebuah tim PPLG ingin mendokumentasikan alur perpindahan berkas cetak formulir persetujuan desain antarmuka dari desainer ke koordinator proyek hingga arsip. Jenis flowchart apa yang paling tepat?',
        options: [
          'Program Flowchart',
          'Schematic Flowchart',
          'Document Flowchart',
          'System Flowchart'
        ],
        correctIndex: 2,
        explain: 'Document Flowchart digunakan untuk melacak perpindahan dokumen atau formulir (cetak maupun digital) antar-bagian atau peran.'
      },
      {
        id: 'fq3',
        question: '3. Simbol baku flowchart manakah yang paling tepat untuk langkah "Siapkan perangkat & panduan"?',
        options: [
          'Preparation (Segi enam / Heksagon)',
          'Input / Output (Jajar genjang)',
          'Predefined Process (Persegi panjang garis ganda)',
          'Decision (Belah ketupat)'
        ],
        correctIndex: 0,
        explain: 'Langkah persiapan awal, penyiapan perangkat, templat, atau pengaturan awal sebelum aktivitas utama wajib memakai simbol Preparation (Segi enam).'
      },
      {
        id: 'fq4',
        question: '4. Mengapa langkah "Jalankan audit checklist" pada studi kasus Lab PPLG digambarkan menggunakan persegi panjang bergaris tepi ganda?',
        options: [
          'Karena itu merupakan keluaran berkas PDF final',
          'Karena itu merujuk pada prosedur atau sub-diagram terpisah (Predefined Process)',
          'Karena semua langkah pemeriksaan selalu berbentuk garis tepi ganda',
          'Karena berfungsi menyambung halaman yang berbeda'
        ],
        correctIndex: 1,
        explain: 'Predefined Process (persegi panjang bergaris tepi ganda) merujuk pada prosedur atau sub-diagram terpisah yang langkah detailnya sudah didefinisikan di tempat lain.'
      },
      {
        id: 'fq5',
        question: '5. Pada halaman yang sama, jalur revisi dari "Perbaiki diagram" perlu kembali ke "Jalankan audit checklist" tanpa garis yang menabrak simbol lain. Simbol apa yang digunakan?',
        options: [
          'Off-page Connector (segilima berlabel angka)',
          'Terminator (oval berlabel MULAI)',
          'On-page Connector (lingkaran kecil berlabel huruf berpasangan)',
          'Document (persegi panjang berdasar gelombang)'
        ],
        correctIndex: 2,
        explain: 'On-page Connector (lingkaran kecil berlabel huruf, misal A -> A) menyambungkan alur terpisah pada halaman yang sama agar bebas garis bersilangan.'
      },
      {
        id: 'fq6',
        question: '6. Berapa panjang label teks yang dianjurkan di dalam setiap simbol flowchart menurut kaidah keterbacaan profesional?',
        options: [
          'Minimal 2 kalimat lengkap agar sangat detail',
          'Frasa kata kerja singkat 3–5 kata',
          'Satu paragraf utuh berisi 21 kata',
          'Hanya boleh 1 huruf tanpa kata kerja'
        ],
        correctIndex: 1,
        explain: 'Kaidah tata letak profesional menyarankan penulisan frasa kata kerja singkat (3–5 kata) agar simbol ringkas, jelas, dan mudah terbaca.'
      },
      {
        id: 'fq7',
        question: '7. Pada kasus keluaran akhir berupa berkas "Cetak dokumen PDF", simbol baku flowchart apa yang wajib dipakai sebelum Terminator SELESAI?',
        options: [
          'Process (persegi panjang biasa)',
          'Document (persegi panjang berdasar gelombang)',
          'Preparation (heksagon)',
          'Off-page Connector (segilima)'
        ],
        correctIndex: 1,
        explain: 'Simbol Document (persegi panjang berdasar gelombang) menyatakan dokumen tunggal (cetak/PDF/laporan) sebagai masukan atau keluaran.'
      },
      {
        id: 'fq8',
        question: '8. Manakah pernyataan yang BENAR tentang perbedaan On-page Connector dan Off-page Connector?',
        options: [
          'On-page Connector berbentuk segilima berlabel angka untuk halaman berbeda',
          'Off-page Connector berbentuk lingkaran berlabel huruf untuk halaman yang sama',
          'On-page Connector berbentuk lingkaran berlabel huruf (halaman sama), sedangkan Off-page Connector berbentuk segilima berlabel angka (halaman berbeda)',
          'Keduanya memiliki bentuk persegi panjang bergaris tepi ganda'
        ],
        correctIndex: 2,
        explain: 'Sesuai katalog 10 simbol baku, On-page Connector berupa lingkaran berlabel huruf (halaman sama) dan Off-page Connector berupa segilima mengarah ke bawah berlabel angka (halaman berbeda).'
      }
    ]
  };
})();

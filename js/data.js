(function () {
  'use strict';

  window.FlowLabData = {
    modules: [
      { id: 1, session: 1, duration: '~20 menit', shortTitle: 'Konsep & 5 Jenis', fullTitle: 'Apa Itu Flowchart, Fungsi & 5 Jenisnya' },
      { id: 2, session: 1, duration: '~30 menit', shortTitle: '10 Simbol Baku', fullTitle: 'Katalog 10 Simbol Baku Flowchart' },
      { id: 3, session: 1, duration: '~25 menit', shortTitle: 'Aturan Kerapian', fullTitle: '5 Aturan Kerapian & Tata Letak Flowchart' },
      { id: 4, session: 2, duration: '~25 menit', shortTitle: 'Klinik 8 Kesalahan', fullTitle: 'Temukan & Perbaiki 8 Kesalahan Flowchart (Lab PPLG)' },
      { id: 5, session: 2, duration: '~15 menit', shortTitle: 'Rancang & Simulasi', fullTitle: 'Lengkapi Diagram Baku & Simulasi Alur Kerja' },
      { id: 6, session: 2, duration: '~20 menit', shortTitle: 'Checklist & Cek Mini', fullTitle: 'Checklist 10 Poin & Latihan Cek Potongan Diagram' },
      { id: 7, session: 2, duration: '~15 menit', shortTitle: 'Kuis Akhir', fullTitle: 'Kuis Akhir: Simbol Baku & Aturan Flowchart' }
    ],

    functionsPplg: [
      {
        id: 'fn-doc',
        badge: '1. Alat Dokumentasi Visual',
        title: 'Bahasa Gambar yang Seragam',
        desc: 'Menjadi panduan gambar dengan simbol yang sama, sehingga satu tim pengembang di sekolah atau kerja langsung paham alurnya.'
      },
      {
        id: 'fn-comm',
        badge: '2. Media Komunikasi',
        title: 'Menyamakan Pemahaman Tim',
        desc: 'Membantu analis sistem, desainer tampilan, dan pihak terkait (seperti guru pembimbing, ketua tim, atau klien) berdiskusi tanpa salah paham.'
      },
      {
        id: 'fn-audit',
        badge: '3. Alat Audit Prosedur',
        title: 'Mendeteksi Celah Sejak Awal',
        desc: 'Memudahkan kita mengecek apakah ada langkah yang terlewat, berulang tanpa alasan, atau arah panahnya membingungkan sebelum sistem dibuat.'
      }
    ],

    flowchartTypes: [
      {
        id: 'system',
        name: 'System Flowchart',
        shortTag: 'Gambaran Sistem Besar',
        colorClass: 'type-system',
        focus: 'Menunjukkan cara kerja sistem secara menyeluruh (hubungan antar-perangkat, database, file, dan hasil keluarannya).',
        example: 'Alur kerja sistem arsip LMS sekolah secara keseluruhan.'
      },
      {
        id: 'program',
        name: 'Program Flowchart',
        shortTag: 'Detail Fitur Aplikasi',
        colorClass: 'type-program',
        focus: 'Menjelaskan langkah-langkah detail di dalam satu fitur atau modul aplikasi.',
        example: 'Urutan langkah rinci pada fitur unggah file (file upload) di website.'
      },
      {
        id: 'process',
        name: 'Process Flowchart',
        shortTag: 'Urutan Kerja / SOP',
        colorClass: 'type-process',
        focus: 'Menggambarkan urutan langkah kerja operasional atau prosedur kegiatan (SOP).',
        example: 'Prosedur membuat, mengecek, dan merevisi dokumen flowchart di Lab PPLG.'
      },
      {
        id: 'document',
        name: 'Document Flowchart',
        shortTag: 'Perpindahan Berkas',
        colorClass: 'type-document',
        focus: 'Melacak perpindahan dokumen atau formulir (kertas maupun file digital) dari satu orang/bagian ke bagian lain.',
        example: 'Alur formulir persetujuan desain antarmuka dari desainer ke koordinator proyek sampai diarsipkan.'
      },
      {
        id: 'schematic',
        name: 'Schematic Flowchart',
        shortTag: 'Bagan Alat Fisik',
        colorClass: 'type-schematic',
        focus: 'Menggabungkan simbol flowchart dengan gambar perangkat fisik agar orang awam pun mudah memahaminya.',
        example: 'Bagan hubungan perangkat PC, proyektor, dan printer di laboratorium komputer.'
      }
    ],

    typeClassificationItems: [
      {
        id: 'tc-schematic',
        scenario: 'Bagan perangkat PC, proyektor, dan printer di laboratorium',
        category: 'schematic',
        reason: 'Menggambarkan hubungan alat fisik (PC, proyektor, printer) agar mudah dipahami sehingga termasuk Schematic Flowchart.'
      },
      {
        id: 'tc-document',
        scenario: 'Perpindahan formulir persetujuan desain dari desainer ke koordinator proyek',
        category: 'document',
        reason: 'Melacak perjalanan berkas/formulir antar-peran dari desainer sampai arsip adalah Document Flowchart.'
      },
      {
        id: 'tc-system',
        scenario: 'Alur kerja sistem manajemen arsip LMS sekolah secara menyeluruh',
        category: 'system',
        reason: 'Membahas gambaran besar sistem LMS beserta database dan berkasnya termasuk System Flowchart.'
      },
      {
        id: 'tc-program',
        scenario: 'Langkah detail internal modul unggah berkas di aplikasi web',
        category: 'program',
        reason: 'Merinci langkah di dalam satu fitur aplikasi (unggah berkas) termasuk Program Flowchart.'
      },
      {
        id: 'tc-process',
        scenario: 'SOP pembuatan, peninjauan, dan revisi flowchart di Lab PPLG',
        category: 'process',
        reason: 'Berisi urutan langkah kerja operasional (SOP) di lab termasuk Process Flowchart.'
      }
    ],

    symbols: [
      {
        id: 'terminator',
        name: 'Terminator',
        shape: 'Oval / Kapsul',
        categoryColor: 'Merah Muda (Rose)',
        functionText: 'Menandai titik awal (Mulai / Start) dan titik akhir (Selesai / End) pada sebuah diagram alir.',
        exampleText: 'MULAI, SELESAI',
        tip: 'Tips ingat: Bentuknya bulat memanjang seperti kapsul obat—selalu ada di paling atas (MULAI) dan paling bawah (SELESAI).'
      },
      {
        id: 'flowline',
        name: 'Flowline',
        shape: 'Garis Berpanah',
        categoryColor: 'Gelap / Slate',
        functionText: 'Menghubungkan satu simbol ke simbol lain dan menunjukkan ke mana arah langkah selanjutnya berjalan.',
        exampleText: 'Panah berlabel Ya / Tidak',
        tip: 'Tips ingat: Anggap seperti rambu penunjuk jalan—wajib punya kepala panah supaya pembaca tidak bingung arah alurnya.'
      },
      {
        id: 'process',
        name: 'Process',
        shape: 'Persegi Panjang',
        categoryColor: 'Biru (Blue)',
        functionText: 'Menunjukkan satu aktivitas, pekerjaan, atau tindakan yang sedang dilakukan.',
        exampleText: 'Buat diagram alir',
        tip: 'Tips ingat: Kotak biasa untuk aktivitas kerja nyata. Tulis pakai 3–5 kata kerja singkat.'
      },
      {
        id: 'io',
        name: 'Input / Output (Data)',
        shape: 'Jajar Genjang',
        categoryColor: 'Hijau (Emerald)',
        functionText: 'Menunjukkan aktivitas menerima masukan (data/bahan) atau mengirim keluaran (hasil secara umum).',
        exampleText: 'INPUT draf prosedur',
        tip: 'Tips ingat: Kotaknya miring! Dipakai untuk data atau bahan yang masuk/keluar, bukan file cetak PDF (itu pakai Document).'
      },
      {
        id: 'decision',
        name: 'Decision',
        shape: 'Belah Ketupat',
        categoryColor: 'Kuning (Amber)',
        functionText: 'Menunjukkan titik pertanyaan atau pengecekan yang punya cabang jawaban berbeda.',
        exampleText: 'Sesuai standar?',
        tip: 'Tips ingat: Bentuk wajik berisi pertanyaan singkat (pakai tanda tanya ?). Setiap panah keluarnya wajib diberi label Ya / Tidak.'
      },
      {
        id: 'preparation',
        name: 'Preparation',
        shape: 'Segi Enam (Heksagon)',
        categoryColor: 'Ungu (Violet)',
        functionText: 'Menunjukkan langkah persiapan awal sebelum pekerjaan inti dimulai (misalnya menyiapkan alat, templat, atau aturan).',
        exampleText: 'Siapkan perangkat & panduan',
        tip: 'Tips ingat: Jangan pakai kotak Process untuk persiapan awal! Bentuk segi enam ini khusus untuk langkah "siap-siap".'
      },
      {
        id: 'predefined',
        name: 'Predefined Process',
        shape: 'Persegi Panjang Bergaris Tepi Ganda',
        categoryColor: 'Indigo',
        functionText: 'Memanggil prosedur atau sub-diagram lain yang rincian langkahnya sudah dijelaskan terpisah di dokumen lain.',
        exampleText: 'Jalankan audit checklist',
        tip: 'Tips ingat: Ada garis rangkap di kiri-kanan kotak, tandanya langkah ini merujuk ke prosedur detail di tempat lain.'
      },
      {
        id: 'document',
        name: 'Document',
        shape: 'Persegi Panjang Berdasar Gelombang',
        categoryColor: 'Teal (Toska)',
        functionText: 'Menunjukkan satu dokumen khusus (kertas cetak, formulir, laporan, atau file PDF) sebagai masukan atau hasil.',
        exampleText: 'Cetak dokumen PDF',
        tip: 'Tips ingat: Bagian bawahnya bergelombang seperti kertas sobekan—pakai ini kalau hasilnya berupa laporan atau file PDF!'
      },
      {
        id: 'onpage',
        name: 'On-page Connector',
        shape: 'Lingkaran Kecil Berlabel Huruf',
        categoryColor: 'Oranye (Orange)',
        functionText: 'Menyambungkan alur diagram yang letaknya berjauhan di halaman yang sama supaya garis panah tidak panjang dan saling menabrak.',
        exampleText: 'A -> A',
        tip: 'Tips ingat: Lingkaran kecil berlabel HURUF (seperti A ke A). Dipakai di halaman yang sama sebagai "pintu teleport" biar garis nggak ruwet.'
      },
      {
        id: 'offpage',
        name: 'Off-page Connector',
        shape: 'Segilima Mengarah ke Bawah Berlabel Angka',
        categoryColor: 'Oranye (Orange)',
        functionText: 'Menyambungkan alur diagram yang terpaksa pindah ke halaman kertas atau lembar kerja berikutnya.',
        exampleText: '1 -> 1',
        tip: 'Tips ingat: Bentuknya seperti kantong/panah ke bawah berlabel ANGKA (1 -> 1) untuk nyambung ke halaman lain.'
      }
    ],

    symbolQuiz: [
      {
        id: 'sq1',
        instruction: 'Menerima masukan draf prosedur dari guru sebelum digambar',
        answer: 'io',
        choices: ['io', 'process', 'document', 'preparation'],
        explain: 'Menerima bahan atau masukan data memakai Input / Output (Jajar Genjang).'
      },
      {
        id: 'sq2',
        instruction: 'Mengecek "Sesuai standar?" dengan dua arah jalur Ya dan Tidak',
        answer: 'decision',
        choices: ['decision', 'process', 'terminator', 'onpage'],
        explain: 'Titik pertanyaan atau pengecekan bercabang Ya/Tidak memakai simbol Decision (Belah Ketupat).'
      },
      {
        id: 'sq3',
        instruction: 'Siapkan perangkat komputer, templat Draw.io & panduan sebelum mulai',
        answer: 'preparation',
        choices: ['preparation', 'process', 'io', 'predefined'],
        explain: 'Langkah persiapan awal sebelum pekerjaan inti dimulai memakai simbol Preparation (Segi Enam).'
      },
      {
        id: 'sq4',
        instruction: 'Memanggil prosedur "Jalankan audit checklist" yang detailnya ada di dokumen terpisah',
        answer: 'predefined',
        choices: ['predefined', 'process', 'preparation', 'decision'],
        explain: 'Memanggil sub-prosedur terpisah memakai Predefined Process (persegi panjang bergaris tepi ganda).'
      },
      {
        id: 'sq5',
        instruction: 'Mencetak hasil akhir berupa satu file "Cetak dokumen PDF"',
        answer: 'document',
        choices: ['document', 'io', 'process', 'terminator'],
        explain: 'Keluaran berupa satu dokumen cetak atau file PDF memakai simbol Document (berdasar gelombang).'
      },
      {
        id: 'sq6',
        instruction: 'Menyambungkan panah revisi ke langkah atas di halaman yang sama agar garis tidak bersilangan',
        answer: 'onpage',
        choices: ['onpage', 'offpage', 'decision', 'terminator'],
        explain: 'Menyambung alur di halaman yang sama memakai On-page Connector (lingkaran berlabel huruf, bukan Off-page).'
      }
    ],

    layoutRules: [
      {
        id: 'flow-dir',
        title: '1. Arah Aliran Konsisten',
        summary: 'Susun alur utama secara konsisten dari atas ke bawah (top-to-bottom) atau dari kiri ke kanan (left-to-right), jangan bolak-balik acak.',
        badDesc: 'Arah panahnya loncat-loncat: ke kanan, lalu turun, lalu balik ke kiri dan naik lagi tanpa pola.',
        goodDesc: 'Alur utama mengalir lurus dan rapi dari atas ke bawah sehingga langsung mudah diikuti mata.'
      },
      {
        id: 'no-cross',
        title: '2. Bebas Garis Bersilangan',
        summary: 'Jangan biarkan garis panah menabrak simbol atau saling menyilang. Pakai On-page Connector (lingkaran huruf berpasangan) kalau perlu kembali ke atas di halaman yang sama.',
        badDesc: 'Panah kembali ditarik memotong dan menabrak simbol lain di jalur utama sehingga terlihat ruwet.',
        goodDesc: 'Jalur kembali memakai pasangan lingkaran On-page Connector A -> A sehingga diagram tetap bersih.'
      },
      {
        id: 'concise-label',
        title: '3. Tulisan Singkat & Jelas (3–5 Kata)',
        summary: 'Tulis perintah di dalam simbol memakai kalimat kerja singkat (3–5 kata), jangan menulis cerita panjang berbentuk paragraf.',
        badDesc: 'Isinya panjang seperti paragraf: "Siswa duduk di lab lalu membuka komputer dan menyiapkan lembar kerja..."',
        goodDesc: 'Cukup ditulis padat dan jelas: "Siapkan perangkat & panduan" (3–4 kata).'
      },
      {
        id: 'decision-label',
        title: '4. Label Cabang Decision Jelas',
        summary: 'Setiap panah yang keluar dari simbol Decision (belah ketupat) wajib diberi tulisan penjelas yang tegas, seperti "Ya" dan "Tidak".',
        badDesc: 'Dua panah keluar dari belah ketupat dibiarkan polos tanpa tulisan Ya atau Tidak.',
        goodDesc: 'Kedua panah keluar diberi label tegas "Ya" dan "Tidak" agar pembaca tahu jalurnya.'
      },
      {
        id: 'grid-terminator',
        title: '5. Ukuran Seragam, Grid & Terminator',
        summary: 'Pakai ukuran simbol yang seragam, aktifkan fitur Grid & Snap di Draw.io biar lurus sejajar, serta selalu awali dan akhiri dengan Terminator.',
        badDesc: 'Ukuran kotaknya beda-beda, posisinya miring tidak sejajar, dan tidak ada penutup SELESAI.',
        goodDesc: 'Semua simbol seragam, lurus sejajar memakai Grid & Snap, dan lengkap dari MULAI sampai SELESAI.'
      }
    ],

    layoutQuiz: [
      {
        id: 'lq1',
        caseTitle: 'Kasus 1: Kotak Process diisi kalimat 21 kata: "Siswa duduk di lab lalu membuka komputer dan menyiapkan lembar kerja serta membaca panduan simbol baku..."',
        options: [
          { id: 'ok', text: 'Sudah rapi karena menjelaskan langkah kerja secara lengkap dan rinci bagi pembaca' },
          { id: 'concise', text: 'Melanggar aturan tulisan singkat karena teks terlalu panjang berbentuk paragraf' },
          { id: 'cross', text: 'Melanggar aturan bebas garis bersilangan karena kotak Process terlalu lebar' }
        ],
        correct: 'concise',
        explain: 'Tulisan di dalam simbol sebaiknya singkat dan jelas (3–5 kata kerja), bukan paragraf panjang.'
      },
      {
        id: 'lq2',
        caseTitle: 'Kasus 2: Panah kembali dari "Perbaiki diagram" ditarik panjang ke atas hingga memotong dan menabrak 3 simbol di jalur utama.',
        options: [
          { id: 'dir', text: 'Melanggar aturan arah aliran karena panah revisi selalu dilarang mengarah ke atas' },
          { id: 'ok', text: 'Sudah sesuai aturan asalkan garis panah revisi dibedakan memakai warna merah' },
          { id: 'cross', text: 'Melanggar aturan bebas garis bersilangan sehingga perlu diganti On-page Connector' }
        ],
        correct: 'cross',
        explain: 'Supaya garis tidak menabrak simbol lain di halaman yang sama, gunakan pasangan lingkaran On-page Connector.'
      },
      {
        id: 'lq3',
        caseTitle: 'Kasus 3: Dari belah ketupat "Sesuai standar?" ada 2 panah keluar, tapi keduanya polos tanpa label tulisan.',
        options: [
          { id: 'decision', text: 'Melanggar aturan kejelasan cabang karena panah Decision belum diberi label Ya/Tidak' },
          { id: 'grid', text: 'Melanggar aturan keselarasan grid karena posisi belah ketupat tidak simetris di tengah' },
          { id: 'ok', text: 'Sudah sesuai aturan karena pembaca bisa menebak sendiri arah cabang dari simbol berikutnya' }
        ],
        correct: 'decision',
        explain: 'Setiap jalur keluar dari belah ketupat Decision wajib diberi label yang tegas (Ya dan Tidak).'
      }
    ],

    clinicViolations: [
      {
        id: 'v1',
        num: 1,
        shortTitle: '1. Tanpa MULAI & SELESAI',
        title: 'Kesalahan 1: Awal & Akhir Tanpa Simbol Terminator',
        draftIssue: 'Bagian paling atas dan paling bawah tidak memakai simbol Terminator (oval/kapsul) sebagai penanda batas mulai dan selesai.',
        options: [
          { id: 'a', text: 'Tambahkan Terminator (Oval) MULAI di awal dan SELESAI di akhir.', correct: true },
          { id: 'b', text: 'Tambahkan simbol Document bertuliskan MULAI di atas.', correct: false },
          { id: 'c', text: 'Ganti langkah pertama dengan Off-page Connector angka 1.', correct: false }
        ],
        fixExplain: 'Betul! Setiap flowchart wajib dibuka dengan Terminator MULAI dan ditutup dengan Terminator SELESAI.'
      },
      {
        id: 'v2',
        num: 2,
        shortTitle: '2. Garis Masuk Mengambang',
        title: 'Kesalahan 2: Garis Masuk Pertama Mengambang dari Atas',
        draftIssue: 'Garis panah (Flowline) paling atas mengambang dari atas tanpa simbol asal yang jelas.',
        options: [
          { id: 'a', text: 'Biarkan mengambang asal sudah ada kepala panahnya.', correct: false },
          { id: 'b', text: 'Sambungkan garis masuk pertama dari simbol Terminator MULAI.', correct: true },
          { id: 'c', text: 'Hapus semua garis panah di bagian tengah.', correct: false }
        ],
        fixExplain: 'Tepat! Flowline tidak boleh mengambang tanpa asal; garis pertama harus keluar dari Terminator MULAI.'
      },
      {
        id: 'v3',
        num: 3,
        shortTitle: '3. Persiapan & Teks 21 Kata',
        title: 'Kesalahan 3: Persiapan Pakai Process & Paragraf 21 Kata',
        draftIssue: 'Langkah persiapan memakai kotak Process (seharusnya Preparation heksagon) dan teksnya 21 kata: "Siswa duduk di lab lalu membuka komputer dan menyiapkan lembar kerja serta membaca panduan simbol baku flowchart yang dibagikan guru di meja masing-masing".',
        options: [
          { id: 'a', text: 'Tetap pakai kotak Process dan tambah kalimat penjelasan.', correct: false },
          { id: 'b', text: 'Ubah ke Preparation (Segi Enam) dengan teks singkat: "Siapkan perangkat & panduan".', correct: true },
          { id: 'c', text: 'Ubah ke simbol Decision (Belah Ketupat).', correct: false }
        ],
        fixExplain: 'Keren! Persiapan awal memakai Preparation (Segi Enam) dengan frasa singkat 3–5 kata.'
      },
      {
        id: 'v4',
        num: 4,
        shortTitle: '4. Terima Draf Pakai Process',
        title: 'Kesalahan 4: "Terima draf narasi prosedur" Pakai Process',
        draftIssue: 'Menerima draf narasi prosedur dari guru digambar memakai Process, padahal ini aktivitas masukan (input).',
        options: [
          { id: 'a', text: 'Ubah ke Input/Output (Jajar Genjang): "INPUT draf prosedur".', correct: true },
          { id: 'b', text: 'Ubah ke Terminator bertuliskan "DRAF".', correct: false },
          { id: 'c', text: 'Ubah ke lingkaran On-page Connector.', correct: false }
        ],
        fixExplain: 'Benar! Menerima masukan data atau bahan memakai simbol Input/Output (Jajar Genjang).'
      },
      {
        id: 'v5',
        num: 5,
        shortTitle: '5. Gambar Ulang Pakai I/O',
        title: 'Kesalahan 5: "Gambar ulang di Draw.io" Pakai Jajar Genjang',
        draftIssue: 'Aktivitas menggambar ulang di Draw.io justru memakai Jajar Genjang (Input/Output), padahal ini pengolahan kerja nyata.',
        options: [
          { id: 'a', text: 'Ubah ke simbol Document karena hasilnya gambar.', correct: false },
          { id: 'b', text: 'Ubah ke Process (Persegi Panjang): "Buat diagram alir".', correct: true },
          { id: 'c', text: 'Ubah ke Off-page Connector.', correct: false }
        ],
        fixExplain: 'Tepat! Aktivitas pengerjaan langsung wajib memakai kotak Process (Persegi Panjang).'
      },
      {
        id: 'v6',
        num: 6,
        shortTitle: '6. Checklist Pakai Process Biasa',
        title: 'Kesalahan 6: "Flowchart Standards Checklist" Pakai Process Biasa',
        draftIssue: 'Langkah pemeriksaan standar memakai Process biasa, padahal memanggil prosedur audit terpisah.',
        options: [
          { id: 'a', text: 'Ubah ke Predefined Process (garis tepi ganda): "Jalankan audit checklist".', correct: true },
          { id: 'b', text: 'Ubah ke simbol Preparation (Segi Enam).', correct: false },
          { id: 'c', text: 'Hapus langkah pengecekan supaya lebih pendek.', correct: false }
        ],
        fixExplain: 'Mantap! Pemanggilan prosedur terpisah memakai Predefined Process (garis tepi ganda).'
      },
      {
        id: 'v7',
        num: 7,
        shortTitle: '7. Decision Polos & Garis Nabrak',
        title: 'Kesalahan 7: Decision Tanpa Label & Loop Revisi Menabrak',
        draftIssue: 'Cabang Decision ("Apakah sudah sesuai standar?") tanpa label Ya/Tidak, dan panah balik revisi menabrak simbol di atasnya.',
        options: [
          { id: 'a', text: 'Biarkan menabrak asalkan garisnya berwarna merah.', correct: false },
          { id: 'b', text: 'Beri label "Ya" & "Tidak", lalu pakai On-page Connector "A" untuk loop revisi.', correct: true },
          { id: 'c', text: 'Ubah Decision jadi Jajar Genjang tanpa label.', correct: false }
        ],
        fixExplain: 'Sempurna! Decision wajib berlabel Ya/Tidak, dan loop revisi di halaman sama memakai On-page Connector A.'
      },
      {
        id: 'v8',
        num: 8,
        shortTitle: '8. Cetak PDF Pakai Process',
        title: 'Kesalahan 8: "Cetak PDF Flowchart Final" Pakai Process & Tanpa SELESAI',
        draftIssue: 'Keluaran PDF memakai Process biasa (seharusnya Document berdasar gelombang) dan berhenti tanpa Terminator SELESAI.',
        options: [
          { id: 'a', text: 'Ubah ke simbol Document "Cetak dokumen PDF" dan tutup dengan Terminator SELESAI.', correct: true },
          { id: 'b', text: 'Ubah ke Preparation tanpa Terminator SELESAI.', correct: false },
          { id: 'c', text: 'Tarik panah dari cetak PDF kembali ke MULAI.', correct: false }
        ],
        fixExplain: 'Betul! Keluaran dokumen tunggal memakai Document, dan di bagian akhir ditutup Terminator SELESAI.'
      }
    ],

    redesignSlots: [
      {
        id: 'slot1',
        label: 'Kotak 2 — Persiapan Awal (Segi Enam)',
        correct: 'Preparation: Siapkan perangkat & panduan',
        choices: [
          'Preparation: Siapkan perangkat & panduan',
          'Process: Siswa duduk lalu siapkan lembar kerja',
          'Document: Siapkan perangkat & panduan'
        ]
      },
      {
        id: 'slot3',
        label: 'Kotak 5 — Panggil Prosedur Cek (Garis Tepi Ganda)',
        correct: 'Predefined Process: Jalankan audit checklist',
        choices: [
          'Process: Jalankan audit checklist',
          'Predefined Process: Jalankan audit checklist',
          'Preparation: Jalankan audit checklist'
        ]
      },
      {
        id: 'slot4',
        label: 'Kotak 7 — Penyambung Revisi di Halaman Sama',
        correct: 'On-page Connector: A',
        choices: [
          'On-page Connector: A',
          'Off-page Connector: 1',
          'Terminator: SELESAI'
        ]
      }
    ],

    checklistItems: [
      {
        id: 'chk-1',
        num: 1,
        text: 'Diagram punya judul jelas dan jenis flowchart-nya sesuai kebutuhan.',
        highlightNodes: ['title-banner'],
        hint: 'Pastikan judul kegiatan & jenis flowchart (misal: Process Flowchart) ditulis jelas di atas.'
      },
      {
        id: 'chk-2',
        num: 2,
        text: 'Diawali dan diakhiri dengan simbol Terminator (oval/kapsul).',
        highlightNodes: ['start', 'end'],
        hint: 'Bagian awal (MULAI) dan akhir (SELESAI) wajib berbentuk oval/kapsul.'
      },
      {
        id: 'chk-3',
        num: 3,
        text: 'Simbol Preparation, Input/Output, Process, dan Document dipakai sesuai fungsinya.',
        highlightNodes: ['prep', 'io', 'proc', 'doc'],
        hint: 'Segi enam untuk persiapan, jajar genjang untuk input, persegi panjang untuk proses, gelombang untuk PDF.'
      },
      {
        id: 'chk-4',
        num: 4,
        text: 'Langkah yang memanggil prosedur terpisah memakai Predefined Process (garis tepi ganda).',
        highlightNodes: ['predef'],
        hint: 'Langkah "Jalankan audit checklist" memakai kotak persegi panjang bergaris tepi ganda.'
      },
      {
        id: 'chk-5',
        num: 5,
        text: 'Semua cabang keluar dari simbol Decision sudah punya label jelas (Ya/Tidak).',
        highlightNodes: ['dec'],
        hint: 'Pastikan panah keluar dari belah ketupat ada label Ya dan Tidak.'
      },
      {
        id: 'chk-6',
        num: 6,
        text: 'Seluruh garis penghubung (Flowline) punya kepala panah yang menyambung rapi.',
        highlightNodes: ['start', 'prep', 'io', 'proc', 'predef', 'dec', 'doc', 'end'],
        hint: 'Cek semua garis: jangan sampai ada yang putus atau lupa kepala panahnya.'
      },
      {
        id: 'chk-7',
        num: 7,
        text: 'Tidak ada garis panah bersilangan/menabrak simbol (pakai On-page Connector bila perlu).',
        highlightNodes: ['conn-in', 'conn-out', 'revisi'],
        hint: 'Jalur balik revisi memakai pasangan lingkaran On-page Connector A supaya rapi.'
      },
      {
        id: 'chk-8',
        num: 8,
        text: 'Arah aliran utama konsisten (dari atas ke bawah atau dari kiri ke kanan).',
        highlightNodes: ['start', 'prep', 'io', 'proc', 'predef', 'dec', 'doc', 'end'],
        hint: 'Alur utama mengalir lurus dari atas ke bawah, tidak loncat-loncat.'
      },
      {
        id: 'chk-9',
        num: 9,
        text: 'Tulisan di dalam simbol singkat, padat (3–5 kata), dan gampang dibaca.',
        highlightNodes: ['prep', 'io', 'proc', 'predef', 'dec', 'revisi', 'doc'],
        hint: 'Pakai kata kerja singkat 3–5 kata, hindari menulis kalimat panjang seperti paragraf.'
      },
      {
        id: 'chk-10',
        num: 10,
        text: 'Ukuran simbol seragam, lurus sejajar di grid, dan berhasil diekspor ke PNG/PDF dengan jelas.',
        highlightNodes: ['start', 'prep', 'io', 'proc', 'predef', 'dec', 'doc', 'end'],
        hint: 'Aktifkan Grid & Snap di Draw.io agar rapi, lalu cek hasil ekspor PNG/PDF-nya tetap tajam.'
      }
    ],

    snippetAuditOptions: [
      {
        id: 'sa-1',
        text: 'Tidak ada simbol Terminator (MULAI & SELESAI) -> Tambah oval di awal dan akhir.',
        isViolation: true,
        explain: 'Benar! Potongan diagram langsung masuk ke jajar genjang dan berhenti tanpa MULAI maupun SELESAI.'
      },
      {
        id: 'sa-2',
        text: 'Jajar genjang (I/O) salah dipakai untuk menyusun tata letak -> Ganti ke Process.',
        isViolation: true,
        explain: 'Benar! Menyusun tata letak simbol adalah aktivitas kerja (Process), bukan menerima/mengirim data.'
      },
      {
        id: 'sa-3',
        text: 'Garis penghubung tidak punya kepala anak panah -> Pakai Flowline berpanah.',
        isViolation: true,
        explain: 'Benar! Garis lurus tanpa panah bikin pembaca tidak tahu ke mana arah urutan langkahnya.'
      },
      {
        id: 'sa-4',
        text: 'Belah ketupat (Decision) salah dipakai untuk cetak PDF -> Ganti ke simbol Document.',
        isViolation: true,
        explain: 'Benar! "Cetak PDF Final" adalah hasil dokumen cetak, bukan pertanyaan bercabang.'
      },
      {
        id: 'sa-5',
        text: 'Harusnya ditambah Off-page Connector angka 1 di antara kedua kotak tersebut.',
        isViolation: false,
        explain: 'Keliru: kedua langkah berada di halaman yang sama dan berurutan langsung.'
      },
      {
        id: 'sa-6',
        text: 'Tulisan "Susun tata letak simbol di Draw.io" wajib dipanjangkan jadi satu paragraf.',
        isViolation: false,
        explain: 'Justru terbalik! Aturan kerapian menganjurkan tulisan singkat 3–5 kata saja.'
      }
    ],

    finalQuiz: [
      {
        id: 'fq1',
        question: '1. Dalam bidang PPLG, manakah tiga fungsi utama dari flowchart?',
        options: [
          'Menghitung rumus otomatis, menyimpan password siswa, dan mengganti server',
          'Alat dokumentasi visual, media komunikasi tim & pihak terkait, dan alat mengecek (audit) prosedur',
          'Mengubah kode jadi aplikasi, menyimpan database, dan mengatur jaringan Wi-Fi',
          'Menggantikan desain antarmuka, menguji kecepatan RAM, dan mencetak kode program'
        ],
        correctIndex: 1,
        explain: 'Flowchart berfungsi sebagai alat dokumentasi visual dengan simbol seragam, media komunikasi tim, dan alat audit untuk menemukan langkah yang kurang tepat sebelum sistem dibuat.'
      },
      {
        id: 'fq2',
        question: '2. Sebuah tim siswa PPLG ingin menggambarkan perjalanan berkas formulir persetujuan desain dari desainer ke ketua proyek hingga diarsipkan. Jenis flowchart apa yang paling tepat?',
        options: [
          'Program Flowchart',
          'Schematic Flowchart',
          'Document Flowchart',
          'System Flowchart'
        ],
        correctIndex: 2,
        explain: 'Document Flowchart digunakan untuk melacak perpindahan dokumen atau formulir (baik kertas cetak maupun file digital) antar-orang atau antar-bagian.'
      },
      {
        id: 'fq3',
        question: '3. Simbol baku flowchart mana yang paling tepat untuk langkah persiapan "Siapkan perangkat & panduan"?',
        options: [
          'Preparation (Segi enam / Heksagon)',
          'Input / Output (Jajar genjang)',
          'Predefined Process (Persegi panjang garis ganda)',
          'Decision (Belah ketupat)'
        ],
        correctIndex: 0,
        explain: 'Langkah persiapan awal (menyiapkan perangkat, templat, atau panduan) sebelum kegiatan inti selalu memakai simbol Preparation (Segi enam).'
      },
      {
        id: 'fq4',
        question: '4. Mengapa langkah "Jalankan audit checklist" pada kasus Lab PPLG digambar memakai kotak persegi panjang bergaris tepi ganda?',
        options: [
          'Karena itu hasil cetakan file PDF akhir',
          'Karena langkah itu memanggil sub-prosedur terpisah yang detailnya sudah dijelaskan di tempat lain (Predefined Process)',
          'Karena semua langkah pemeriksaan wajib punya garis ganda',
          'Karena berfungsi menyambung gambar ke halaman kertas berikutnya'
        ],
        correctIndex: 1,
        explain: 'Predefined Process (kotak bergaris tepi ganda) dipakai ketika kita memanggil prosedur lain yang langkah detailnya sudah dibuat terpisah.'
      },
      {
        id: 'fq5',
        question: '5. Pada halaman yang sama, jalur revisi dari "Perbaiki diagram" perlu kembali ke "Jalankan audit checklist" tanpa garis yang menabrak kotak lain. Simbol apa yang dipakai?',
        options: [
          'Off-page Connector (segilima berlabel angka)',
          'Terminator (oval berlabel MULAI)',
          'On-page Connector (lingkaran kecil berlabel huruf berpasangan)',
          'Document (kotak berdasar gelombang)'
        ],
        correctIndex: 2,
        explain: 'On-page Connector (lingkaran kecil berlabel huruf, misal A -> A) menyambungkan alur di halaman yang sama supaya tidak ada garis panjang yang menabrak simbol.'
      },
      {
        id: 'fq6',
        question: '6. Berapa panjang tulisan yang ideal di dalam setiap simbol flowchart agar rapi dan mudah dibaca?',
        options: [
          'Minimal 2 kalimat lengkap agar sangat detail',
          'Frasa kata kerja singkat 3–5 kata',
          'Satu paragraf utuh berisi 21 kata',
          'Hanya boleh 1 huruf tanpa kata kerja'
        ],
        correctIndex: 1,
        explain: 'Aturan kerapian diagram menyarankan memakai frasa kata kerja singkat sekitar 3–5 kata saja agar langsung terbaca.'
      },
      {
        id: 'fq7',
        question: '7. Kalau hasil akhir suatu alur adalah mencetak berkas "Cetak dokumen PDF", simbol apa yang wajib dipakai sebelum Terminator SELESAI?',
        options: [
          'Process (persegi panjang biasa)',
          'Document (persegi panjang berdasar gelombang)',
          'Preparation (segi enam)',
          'Off-page Connector (segilima)'
        ],
        correctIndex: 1,
        explain: 'Simbol Document (persegi panjang dengan bagian bawah bergelombang) digunakan khusus untuk masukan atau keluaran berupa dokumen tunggal seperti laporan atau file PDF.'
      },
      {
        id: 'fq8',
        question: '8. Mana pernyataan yang BENAR tentang perbedaan On-page Connector dan Off-page Connector?',
        options: [
          'On-page Connector berbentuk segilima berlabel angka untuk pindah halaman',
          'Off-page Connector berbentuk lingkaran berlabel huruf untuk halaman yang sama',
          'On-page Connector berbentuk lingkaran berlabel huruf (untuk halaman yang sama), sedangkan Off-page Connector berbentuk segilima berlabel angka (untuk pindah halaman)',
          'Keduanya berbentuk persegi panjang bergaris tepi ganda'
        ],
        correctIndex: 2,
        explain: 'On-page Connector adalah lingkaran kecil berlabel huruf untuk menyambung di halaman yang sama, sedangkan Off-page Connector adalah segilima mengarah ke bawah berlabel angka untuk lanjut ke halaman berbeda.'
      }
    ]
  };
})();

(function () {
  'use strict';

  window.FlowLabData = {
    modules: [
      { id: 1, shortTitle: 'Konsep & 5 Jenis', fullTitle: 'Apa Itu Flowchart, Fungsi & 5 Jenisnya' },
      { id: 2, shortTitle: '10 Simbol Baku', fullTitle: 'Katalog 10 Simbol Baku Flowchart' },
      { id: 3, shortTitle: 'Aturan Kerapian', fullTitle: '5 Aturan Kerapian & Tata Letak Flowchart' },
      { id: 4, shortTitle: 'Klinik 8 Kesalahan', fullTitle: 'Temukan & Perbaiki 8 Kesalahan Flowchart (Lab PPLG)' },
      { id: 5, shortTitle: 'Rancang & Simulasi', fullTitle: 'Lengkapi Diagram Baku & Simulasi Alur Kerja' },
      { id: 6, shortTitle: 'Checklist & Cek Mini', fullTitle: 'Checklist 10 Poin & Latihan Cek Potongan Diagram' },
      { id: 7, shortTitle: 'Kuis Akhir', fullTitle: 'Kuis Akhir: Simbol Baku & Aturan Flowchart' }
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
        scenario: 'Bagan alur perangkat PC, proyektor, dan printer di laboratorium',
        category: 'schematic',
        reason: 'Karena menggambarkan hubungan alat fisik (PC, proyektor, printer) agar mudah dipahami, jenis yang paling pas adalah Schematic Flowchart.'
      },
      {
        id: 'tc-document',
        scenario: 'Alur perpindahan berkas cetak formulir persetujuan desain antarmuka dari desainer ke koordinator proyek hingga arsip',
        category: 'document',
        reason: 'Karena melacak perjalanan berkas/formulir dari satu peran ke peran lain, ini termasuk Document Flowchart.'
      },
      {
        id: 'tc-system',
        scenario: 'Alur kerja sistem manajemen arsip LMS sekolah secara keseluruhan',
        category: 'system',
        reason: 'Karena membahas gambaran besar seluruh sistem LMS beserta database dan berkasnya, ini adalah System Flowchart.'
      },
      {
        id: 'tc-program',
        scenario: 'Diagram alir rinci modul unggah berkas pada aplikasi web',
        category: 'program',
        reason: 'Karena membahas langkah detail di dalam satu fitur aplikasi (unggah berkas), ini termasuk Program Flowchart.'
      },
      {
        id: 'tc-process',
        scenario: 'Prosedur pembuatan, peninjauan, dan revisi dokumen flowchart di Lab PPLG',
        category: 'process',
        reason: 'Karena berisi urutan langkah kerja operasional (SOP) di lab, ini termasuk Process Flowchart.'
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
        instruction: 'Siapkan perangkat komputer, templat Draw.io & panduan simbol sebelum mulai menggambar',
        answer: 'preparation',
        explain: 'Ini adalah langkah persiapan awal sebelum aktivitas inti, jadi memakai simbol Preparation (Segi Enam).'
      },
      {
        id: 'sq2',
        instruction: 'Jalankan audit checklist (memanggil daftar pengecekan terpisah yang rinciannya ada di dokumen lain)',
        answer: 'predefined',
        explain: 'Memanggil sub-prosedur yang detailnya sudah ditulis di tempat lain memakai simbol Predefined Process (kotak bergaris tepi ganda).'
      },
      {
        id: 'sq3',
        instruction: 'Cetak dokumen PDF laporan akhir prosedur',
        answer: 'document',
        explain: 'Hasil akhir berupa satu dokumen cetak atau file PDF memakai simbol Document (bagian bawah bergelombang).'
      },
      {
        id: 'sq4',
        instruction: 'Menyambungkan panah revisi ke langkah bagian atas di halaman yang sama supaya garis tidak menabrak simbol lain',
        answer: 'onpage',
        explain: 'Penyambung di halaman yang sama memakai On-page Connector (lingkaran kecil berlabel huruf, misalnya A).'
      },
      {
        id: 'sq5',
        instruction: 'Menyambungkan alur diagram yang lanjut ke halaman dokumen berikutnya',
        answer: 'offpage',
        explain: 'Penyambung ke halaman berbeda memakai Off-page Connector (segilima ke bawah berlabel angka, misalnya 1).'
      },
      {
        id: 'sq6',
        instruction: 'Sesuai standar? (punya cabang jalur Ya dan Tidak)',
        answer: 'decision',
        explain: 'Titik pertanyaan atau pengecekan yang bercabang memakai simbol Decision (Belah Ketupat).'
      },
      {
        id: 'sq7',
        instruction: 'INPUT draf prosedur yang diterima dari guru atau pengguna',
        answer: 'io',
        explain: 'Menerima bahan atau masukan data memakai simbol Input / Output (Jajar Genjang).'
      },
      {
        id: 'sq8',
        instruction: 'Menandai titik MULAI dan SELESAI pada diagram alir',
        answer: 'terminator',
        explain: 'Titik awal dan titik akhir diagram selalu memakai simbol Terminator (Oval / Kapsul).'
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
        caseTitle: 'Kasus A: Teks di dalam kotak Process tertulis panjang seperti ini: "Siswa duduk di lab lalu membuka komputer dan menyiapkan lembar kerja serta membaca panduan simbol baku flowchart yang dibagikan guru di meja masing-masing."',
        options: [
          { id: 'ok', text: 'Sudah rapi dan sesuai aturan' },
          { id: 'concise', text: 'Melanggar aturan Tulisan Singkat & Jelas (terlalu panjang seperti paragraf, seharusnya 3–5 kata)' },
          { id: 'cross', text: 'Melanggar aturan Bebas Garis Bersilangan' }
        ],
        correct: 'concise',
        explain: 'Tulisan di dalam simbol sebaiknya singkat dan jelas (3–5 kata kerja), bukan paragraf panjang.'
      },
      {
        id: 'lq2',
        caseTitle: 'Kasus B: Panah kembali dari kotak "Perbaiki diagram" ditarik panjang ke atas sampai memotong dan menabrak simbol lain di jalur tengah.',
        options: [
          { id: 'ok', text: 'Sudah rapi dan sesuai aturan' },
          { id: 'dir', text: 'Melanggar aturan Arah Aliran Konsisten' },
          { id: 'cross', text: 'Melanggar aturan Bebas Garis Bersilangan (seharusnya pakai On-page Connector)' }
        ],
        correct: 'cross',
        explain: 'Supaya garis tidak menabrak simbol lain di halaman yang sama, gunakan pasangan lingkaran On-page Connector.'
      },
      {
        id: 'lq3',
        caseTitle: 'Kasus C: Dari belah ketupat "Sesuai standar?" ada satu panah ke bawah dan satu panah ke kanan, tapi keduanya kosong tanpa tulisan Ya atau Tidak.',
        options: [
          { id: 'decision', text: 'Melanggar aturan Label Cabang Decision (tidak ada label Ya / Tidak)' },
          { id: 'grid', text: 'Melanggar aturan Ukuran Seragam & Grid' },
          { id: 'ok', text: 'Sudah rapi dan sesuai aturan' }
        ],
        correct: 'decision',
        explain: 'Setiap jalur keluar dari belah ketupat Decision wajib diberi label yang tegas (misalnya Ya dan Tidak).'
      },
      {
        id: 'lq4',
        caseTitle: 'Kasus D: Diagram diawali Oval "MULAI", alurnya lurus dari atas ke bawah sejajar pakai Grid & Snap, tiap simbol berisi 3 kata, dan ditutup Oval "SELESAI".',
        options: [
          { id: 'concise', text: 'Melanggar aturan Tulisan Singkat & Jelas' },
          { id: 'ok', text: 'Sudah rapi dan memenuhi semua aturan tata letak' },
          { id: 'decision', text: 'Melanggar aturan Label Cabang Decision' }
        ],
        correct: 'ok',
        explain: 'Mantap! Diagram tersebut sudah rapi: alurnya konsisten dari atas ke bawah, sejajar Grid & Snap, singkat 3 kata, dan lengkap pakai Terminator.'
      },
      {
        id: 'lq5',
        caseTitle: 'Kasus E: Ukuran kotak-kotaknya ada yang besar sekali dan ada yang kecil, posisinya miring tidak sejajar, lalu berhenti di kotak Process tanpa Oval SELESAI.',
        options: [
          { id: 'ok', text: 'Sudah rapi dan sesuai aturan' },
          { id: 'grid-term', text: 'Melanggar aturan Ukuran Seragam, Grid & Snap, serta tidak ditutup Terminator SELESAI' },
          { id: 'concise', text: 'Hanya melanggar batas 3–5 kata' }
        ],
        correct: 'grid-term',
        explain: 'Simbol harus seragam, sejajar memakai Grid & Snap, serta selalu diawali dan diakhiri dengan simbol Terminator.'
      }
    ],

    clinicViolations: [
      {
        id: 'v1',
        num: 1,
        shortTitle: '1. Tanpa MULAI & SELESAI',
        title: 'Kesalahan 1: Awal & Akhir Tidak Pakai Terminator',
        draftIssue: 'Di bagian paling atas dan paling bawah tidak ada simbol Terminator (oval/kapsul), jadi pembaca tidak tahu di mana alur mulai dan berakhir.',
        options: [
          { id: 'a', text: 'Tambahkan simbol Terminator (Oval/Kapsul) bertuliskan MULAI di atas dan SELESAI di bawah.', correct: true },
          { id: 'b', text: 'Tambahkan simbol Document bertuliskan MULAI di paling atas.', correct: false },
          { id: 'c', text: 'Ganti langkah pertama menjadi Off-page Connector angka 1.', correct: false }
        ],
        fixExplain: 'Betul! Setiap flowchart wajib dibuka dengan Terminator MULAI dan ditutup dengan Terminator SELESAI.'
      },
      {
        id: 'v2',
        num: 2,
        shortTitle: '2. Garis Masuk Mengambang',
        title: 'Kesalahan 2: Garis Masuk Pertama Mengambang dari Atas',
        draftIssue: 'Garis panah (Flowline) paling atas terlihat mengambang begitu saja tanpa jelas berasal dari simbol mana.',
        options: [
          { id: 'a', text: 'Biarkan mengambang di atas asal sudah ada kepala panahnya.', correct: false },
          { id: 'b', text: 'Sambungkan garis masuk pertama langsung dari simbol Terminator MULAI.', correct: true },
          { id: 'c', text: 'Hapus semua garis panah di bagian tengah diagram.', correct: false }
        ],
        fixExplain: 'Tepat! Garis tidak boleh mengambang tanpa asal; garis pertama harus tersambung rapi dari simbol MULAI.'
      },
      {
        id: 'v3',
        num: 3,
        shortTitle: '3. Persiapan & Teks 21 Kata',
        title: 'Kesalahan 3: Langkah Persiapan Pakai Process & Paragraf 21 Kata',
        draftIssue: 'Langkah persiapan memakai kotak Process (seharusnya Preparation segi enam) dan tulisannya sepanjang 21 kata: "Siswa duduk di lab lalu membuka komputer dan menyiapkan lembar kerja serta membaca panduan simbol baku flowchart yang dibagikan guru di meja masing-masing".',
        options: [
          { id: 'a', text: 'Biarkan kotak Process dan tambahkan lebih banyak kalimat penjelasan.', correct: false },
          { id: 'b', text: 'Ganti ke simbol Preparation (Segi Enam) dan singkat teksnya jadi 3–5 kata: "Siapkan perangkat & panduan".', correct: true },
          { id: 'c', text: 'Ganti ke simbol Decision (Belah Ketupat).', correct: false }
        ],
        fixExplain: 'Keren! Persiapan alat dan panduan harus memakai Preparation (Segi Enam) dengan kalimat singkat "Siapkan perangkat & panduan".'
      },
      {
        id: 'v4',
        num: 4,
        shortTitle: '4. Terima Draf Pakai Process',
        title: 'Kesalahan 4: "Terima draf narasi prosedur dari guru" Pakai Process',
        draftIssue: 'Aktivitas menerima draf narasi dari guru digambar memakai persegi panjang Process, padahal ini kegiatan menerima masukan (input).',
        options: [
          { id: 'a', text: 'Ganti ke simbol Input/Output (Jajar Genjang) dengan teks "INPUT draf prosedur".', correct: true },
          { id: 'b', text: 'Ganti ke simbol Terminator bertuliskan "DRAF".', correct: false },
          { id: 'c', text: 'Ganti ke lingkaran On-page Connector.', correct: false }
        ],
        fixExplain: 'Benar! Menerima masukan data atau bahan harus memakai simbol Input/Output (Jajar Genjang).'
      },
      {
        id: 'v5',
        num: 5,
        shortTitle: '5. Gambar Ulang Pakai I/O',
        title: 'Kesalahan 5: "Gambar ulang flowchart di aplikasi Draw.io" Pakai Jajar Genjang',
        draftIssue: 'Kegiatan menggambar ulang di Draw.io malah memakai simbol Jajar Genjang (Input/Output), padahal ini aktivitas kerja nyata.',
        options: [
          { id: 'a', text: 'Ganti ke simbol Document karena hasilnya berupa gambar.', correct: false },
          { id: 'b', text: 'Ganti ke simbol Process (Persegi Panjang) dengan teks singkat "Buat diagram alir".', correct: true },
          { id: 'c', text: 'Ganti ke simbol Off-page Connector.', correct: false }
        ],
        fixExplain: 'Tepat! Aktivitas pengerjaan langsung seperti membuat diagram alir wajib memakai kotak Process (Persegi Panjang).'
      },
      {
        id: 'v6',
        num: 6,
        shortTitle: '6. Checklist Pakai Process Biasa',
        title: 'Kesalahan 6: "Flowchart Standards Checklist" Pakai Process Biasa',
        draftIssue: 'Langkah "Jalankan prosedur pemeriksaan standar (Flowchart Standards Checklist)" memakai kotak Process biasa, padahal ia memanggil daftar prosedur pengecekan terpisah.',
        options: [
          { id: 'a', text: 'Ganti ke simbol Predefined Process (bergaris tepi ganda) dengan teks "Jalankan audit checklist".', correct: true },
          { id: 'b', text: 'Ganti ke simbol Preparation (Segi Enam).', correct: false },
          { id: 'c', text: 'Hapus saja langkah pengecekan supaya diagram lebih pendek.', correct: false }
        ],
        fixExplain: 'Mantap! Kalau memanggil prosedur lain yang rinciannya sudah dibuat terpisah, simbolnya adalah Predefined Process (garis tepi ganda).'
      },
      {
        id: 'v7',
        num: 7,
        shortTitle: '7. Decision Polos & Garis Nabrak',
        title: 'Kesalahan 7: Belah Ketupat Tanpa Label & Garis Revisi Menabrak',
        draftIssue: 'Panah keluar dari belah ketupat ("Apakah sudah sesuai standar?") tidak ada tulisan Ya/Tidak, dan panah balik untuk revisi ditarik melintang menabrak kotak-kotak di atasnya.',
        options: [
          { id: 'a', text: 'Biarkan garis menabrak kotak lain asalkan warnanya merah.', correct: false },
          { id: 'b', text: 'Tambahkan label "Ya" dan "Tidak" pada Decision, lalu pakai On-page Connector lingkaran "A" untuk jalur revisi.', correct: true },
          { id: 'c', text: 'Ubah belah ketupat jadi Jajar Genjang supaya tidak perlu label.', correct: false }
        ],
        fixExplain: 'Sempurna! Decision wajib berlabel Ya/Tidak, dan jalur kembali di halaman sama pakai On-page Connector huruf A agar tidak menabrak simbol lain.'
      },
      {
        id: 'v8',
        num: 8,
        shortTitle: '8. Cetak PDF Pakai Process',
        title: 'Kesalahan 8: "Cetak dokumen PDF Flowchart Final" Pakai Process Biasa',
        draftIssue: 'Keluaran berupa file PDF memakai kotak Process biasa (seharusnya simbol Document yang bawahnya bergelombang), lalu diagram berhenti begitu saja tanpa penutup SELESAI.',
        options: [
          { id: 'a', text: 'Ganti ke simbol Document (berdasar gelombang) "Cetak dokumen PDF" dan tutup dengan Terminator SELESAI.', correct: true },
          { id: 'b', text: 'Ganti ke simbol Preparation tanpa Terminator SELESAI.', correct: false },
          { id: 'c', text: 'Tarik panah dari cetak PDF kembali ke MULAI.', correct: false }
        ],
        fixExplain: 'Betul! Keluaran berbentuk file PDF/dokumen cetak memakai simbol Document, dan di bagian akhir ditutup dengan Terminator SELESAI.'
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
        id: 'slot2',
        label: 'Kotak 3 — Terima Draf (Jajar Genjang)',
        correct: 'Input/Output: INPUT draf prosedur',
        choices: [
          'Process: INPUT draf prosedur',
          'Input/Output: INPUT draf prosedur',
          'Decision: INPUT draf prosedur'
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
      },
      {
        id: 'slot5',
        label: 'Kotak 8 — Hasil File PDF (Dasar Gelombang)',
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
        text: 'Diagram sudah punya judul jelas dan jenis flowchart-nya sesuai kebutuhan.',
        highlightNodes: ['title-banner'],
        hint: 'Pastikan judul kegiatan & jenis flowchart (misal: Process Flowchart) ditulis jelas di bagian atas.'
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
        hint: 'Segi enam untuk persiapan, jajar genjang untuk input, persegi panjang untuk proses, gelombang untuk file PDF.'
      },
      {
        id: 'chk-4',
        num: 4,
        text: 'Langkah yang memanggil prosedur terpisah sudah memakai simbol Predefined Process (garis tepi ganda).',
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
        text: 'Tidak ada garis panah yang saling bersilangan atau menabrak simbol (pakai On-page Connector bila perlu).',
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
        text: 'Tulisan di dalam setiap simbol singkat, padat (3–5 kata), dan gampang dibaca.',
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
        text: 'Tidak ada simbol Terminator (MULAI dan SELESAI) -> Tambahkan oval/kapsul di awal dan akhir.',
        isViolation: true,
        explain: 'Benar! Potongan diagram langsung masuk ke jajar genjang dan berhenti tanpa Terminator MULAI maupun SELESAI.'
      },
      {
        id: 'sa-2',
        text: 'Jajar genjang (Input/Output) salah dipakai untuk aktivitas menyusun tata letak -> Ganti dengan persegi panjang (Process).',
        isViolation: true,
        explain: 'Benar! Menyusun tata letak simbol adalah aktivitas kerja (Process), bukan menerima/mengirim data.'
      },
      {
        id: 'sa-3',
        text: 'Garis penghubung tidak memiliki kepala anak panah -> Gunakan Flowline berpanah.',
        isViolation: true,
        explain: 'Benar! Garis lurus tanpa panah bikin pembaca tidak tahu ke mana arah urutan langkahnya.'
      },
      {
        id: 'sa-4',
        text: 'Belah ketupat (Decision) salah dipakai untuk keluaran cetak PDF -> Ganti dengan simbol Document.',
        isViolation: true,
        explain: 'Benar! "Cetak PDF Final" bukan pertanyaan bercabang, melainkan hasil dokumen cetak—seharusnya pakai simbol Document.'
      },
      {
        id: 'sa-5',
        text: 'Harusnya ditambahkan Off-page Connector angka 1 di antara kedua kotak tersebut.',
        isViolation: false,
        explain: 'Keliru: kedua langkah berada di halaman yang sama dan berurutan langsung, tidak butuh penyambung antar-halaman.'
      },
      {
        id: 'sa-6',
        text: 'Tulisan "Susun tata letak simbol di Draw.io" wajib dipanjangkan menjadi satu paragraf penuh.',
        isViolation: false,
        explain: 'Justru terbalik! Aturan kerapian menganjurkan tulisan singkat 3–5 kata saja, bukan paragraf panjang.'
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

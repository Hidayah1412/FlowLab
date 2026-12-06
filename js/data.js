(function () {
  'use strict';

  window.FlowLabData = {
    modules: [
      { id: 1, shortTitle: 'Konsep IPO', fullTitle: 'Konsep Dasar: Input–Process–Output (IPO)' },
      { id: 2, shortTitle: '5 Simbol Baku', fullTitle: 'Lima Simbol Standar Flowchart' },
      { id: 3, shortTitle: 'Alur Sekuensial', fullTitle: 'Alur Sekuensial (Kasir Reguler)' },
      { id: 4, shortTitle: 'Percabangan Decision', fullTitle: 'Percabangan Logika Bertingkat' },
      { id: 5, shortTitle: 'Trace Table', fullTitle: 'Pengujian Logika dengan Trace Table' },
      { id: 6, shortTitle: 'Lab Debugging 5 Bug', fullTitle: 'Lima Kesalahan Umum (Bug) Flowchart' },
      { id: 7, shortTitle: 'Koperasi & Evaluasi', fullTitle: 'Studi Kasus Koperasi & Kuis Akhir' }
    ],

    ipoItems: [
      {
        id: 'ipo-harga',
        label: 'harga (harga satuan menu)',
        category: 'input',
        reason: 'harga merupakan data mentah yang dimasukkan kasir sebelum transaksi dihitung.'
      },
      {
        id: 'ipo-jumlah',
        label: 'jumlah (banyak item dibeli)',
        category: 'input',
        reason: 'jumlah adalah data mentah masukan pengguna dari transaksi pembelian.'
      },
      {
        id: 'ipo-subtotal',
        label: 'subtotal (nominal belanja awal)',
        category: 'input',
        reason: 'Pada kasus promo diskon, subtotal adalah data masukan awal sebelum cek promo.'
      },
      {
        id: 'ipo-uang',
        label: 'uangBayar (uang tunai pembeli)',
        category: 'input',
        reason: 'uangBayar diterima sistem dari pengguna saat proses pembayaran.'
      },
      {
        id: 'ipo-cek-promo',
        label: 'Mengecek syarat promo subtotal >= 50.000',
        category: 'process',
        reason: 'Pengujian logika kondisi termasuk tahap Process (pengolahan keputusan).'
      },
      {
        id: 'ipo-hitung-diskon',
        label: 'Menghitung diskon = subtotal * 0.20',
        category: 'process',
        reason: 'Perhitungan rumus diskon mengolah data masukan menjadi nilai baru.'
      },
      {
        id: 'ipo-hitung-total',
        label: 'Menghitung totalBayar = subtotal - diskon',
        category: 'process',
        reason: 'Penetapan nilai totalBayar merupakan bagian dari pengolahan data.'
      },
      {
        id: 'ipo-struk',
        label: 'Struk berisi subtotal, diskon, totalBayar, kembalian',
        category: 'output',
        reason: 'Struk transaksi adalah informasi hasil akhir yang ditampilkan kepada pengguna.'
      }
    ],

    symbols: [
      {
        id: 'terminator',
        name: 'Terminator',
        shape: 'Oval',
        colorLabel: 'Putih / Merah Muda',
        functionText: 'Menandai titik awal dan akhir algoritma.',
        exampleText: 'MULAI, SELESAI',
        tagClass: 'tag-terminator',
        tip: 'Setiap flowchart wajib diawali satu Terminator MULAI dan diakhiri Terminator SELESAI.'
      },
      {
        id: 'io',
        name: 'Input / Output',
        shape: 'Jajar Genjang',
        colorLabel: 'Hijau',
        functionText: 'Menerima data masukan atau menampilkan hasil.',
        exampleText: 'INPUT subtotal, TAMPILKAN totalBayar',
        tagClass: 'tag-io',
        tip: 'Gunakan kata kerja jelas seperti INPUT / BACA untuk masukan, dan TAMPILKAN / CETAK untuk keluaran.'
      },
      {
        id: 'process',
        name: 'Process',
        shape: 'Persegi Panjang',
        colorLabel: 'Biru',
        functionText: 'Melakukan perhitungan rumus atau penetapan nilai.',
        exampleText: 'diskon = subtotal * 0.20',
        tagClass: 'tag-process',
        tip: 'Semua operasi aritmetika dan assignment variabel ditulis di dalam persegi panjang.'
      },
      {
        id: 'decision',
        name: 'Decision',
        shape: 'Belah Ketupat',
        colorLabel: 'Kuning',
        functionText: 'Menguji syarat kondisi yang bercabang ke jalur Ya (True) dan Tidak (False).',
        exampleText: 'subtotal >= 50000?',
        tagClass: 'tag-decision',
        tip: 'Selalu memiliki minimal 2 cabang keluar yang diberi label Ya dan Tidak secara tegas.'
      },
      {
        id: 'flowline',
        name: 'Flowline',
        shape: 'Garis Panah',
        colorLabel: 'Hitam / Gelap',
        functionText: 'Menunjukkan arah urutan eksekusi algoritma.',
        exampleText: 'Panah berlabel Ya / Tidak',
        tagClass: 'tag-process',
        tip: 'Panah memperjelas alur eksekusi sehingga pembaca tidak bingung menentukan langkah berikutnya.'
      }
    ],

    symbolQuiz: [
      {
        id: 'sq1',
        instruction: 'MULAI dan SELESAI',
        answer: 'terminator',
        explain: 'Titik awal dan akhir algoritma selalu memakai simbol Terminator (Oval).'
      },
      {
        id: 'sq2',
        instruction: 'INPUT subtotal dan TAMPILKAN totalBayar',
        answer: 'io',
        explain: 'Menerima masukan maupun menampilkan hasil keluaran memakai Input / Output (Jajar Genjang).'
      },
      {
        id: 'sq3',
        instruction: 'diskon = subtotal * 0.20',
        answer: 'process',
        explain: 'Perhitungan rumus atau penetapan nilai variabel memakai simbol Process (Persegi Panjang).'
      },
      {
        id: 'sq4',
        instruction: 'subtotal >= 50000?',
        answer: 'decision',
        explain: 'Pengujian kondisi Ya/Tidak memakai simbol Decision (Belah Ketupat).'
      },
      {
        id: 'sq5',
        instruction: 'Penghubung arah eksekusi berlabel Ya / Tidak',
        answer: 'flowline',
        explain: 'Arah urutan eksekusi dan label cabang ditunjukkan oleh Flowline (Garis Panah).'
      }
    ],

    sequentialSteps: [
      {
        id: 'seq-1',
        order: 1,
        type: 'terminator',
        typeLabel: 'Terminator (Oval)',
        tagClass: 'tag-terminator',
        text: 'MULAI'
      },
      {
        id: 'seq-2',
        order: 2,
        type: 'io',
        typeLabel: 'Input / Output',
        tagClass: 'tag-io',
        text: 'INPUT harga, jumlah, uangBayar'
      },
      {
        id: 'seq-3',
        order: 3,
        type: 'process',
        typeLabel: 'Process',
        tagClass: 'tag-process',
        text: 'totalBayar = harga * jumlah'
      },
      {
        id: 'seq-4',
        order: 4,
        type: 'process',
        typeLabel: 'Process',
        tagClass: 'tag-process',
        text: 'kembalian = uangBayar - totalBayar'
      },
      {
        id: 'seq-5',
        order: 5,
        type: 'io',
        typeLabel: 'Input / Output',
        tagClass: 'tag-io',
        text: 'TAMPILKAN totalBayar, kembalian'
      },
      {
        id: 'seq-6',
        order: 6,
        type: 'terminator',
        typeLabel: 'Terminator (Oval)',
        tagClass: 'tag-terminator',
        text: 'SELESAI'
      }
    ],

    traceDiscountCases: [
      {
        no: 1,
        subtotal: 20000,
        reason: 'Di bawah batas 10%',
        expectedDiskon: 0,
        expectedTotal: 20000,
        pathText: 'subtotal >= 50.000? (Tidak) -> subtotal >= 25.000? (Tidak) -> diskon = 0 -> totalBayar = Rp20.000'
      },
      {
        no: 2,
        subtotal: 24500,
        reason: 'Tepat di bawah batas 10%',
        expectedDiskon: 0,
        expectedTotal: 24500,
        pathText: 'subtotal >= 50.000? (Tidak) -> subtotal >= 25.000? (Tidak) -> diskon = 0 -> totalBayar = Rp24.500'
      },
      {
        no: 3,
        subtotal: 25000,
        reason: 'Tepat pada batas 10%',
        expectedDiskon: 2500,
        expectedTotal: 22500,
        pathText: 'subtotal >= 50.000? (Tidak) -> subtotal >= 25.000? (Ya) -> diskon = 25.000 * 0.10 = Rp2.500 -> totalBayar = Rp22.500'
      },
      {
        no: 4,
        subtotal: 49500,
        reason: 'Tepat di bawah batas 20%',
        expectedDiskon: 4950,
        expectedTotal: 44550,
        pathText: 'subtotal >= 50.000? (Tidak) -> subtotal >= 25.000? (Ya) -> diskon = 49.500 * 0.10 = Rp4.950 -> totalBayar = Rp44.550'
      },
      {
        no: 5,
        subtotal: 50000,
        reason: 'Tepat pada batas 20%',
        expectedDiskon: 10000,
        expectedTotal: 40000,
        pathText: 'subtotal >= 50.000? (Ya) -> diskon = 50.000 * 0.20 = Rp10.000 -> totalBayar = Rp40.000'
      },
      {
        no: 6,
        subtotal: 60000,
        reason: 'Di atas batas 20%',
        expectedDiskon: 12000,
        expectedTotal: 48000,
        pathText: 'subtotal >= 50.000? (Ya) -> diskon = 60.000 * 0.20 = Rp12.000 -> totalBayar = Rp48.000'
      }
    ],

    tracePaymentCases: [
      {
        id: 'pay-1',
        totalBayar: 40000,
        uangBayar: 35000,
        expectedCond: 'False',
        expectedStatus: 'Uang Kurang',
        expectedAmount: 5000
      },
      {
        id: 'pay-2',
        totalBayar: 40000,
        uangBayar: 40000,
        expectedCond: 'True',
        expectedStatus: 'Kembalian',
        expectedAmount: 0
      },
      {
        id: 'pay-3',
        totalBayar: 40000,
        uangBayar: 50000,
        expectedCond: 'True',
        expectedStatus: 'Kembalian',
        expectedAmount: 10000
      }
    ],

    bugCases: [
      {
        id: 'bug-1',
        shortTitle: '1. Urutan proses terbalik',
        title: 'Bug 1: Urutan proses terbalik',
        testDesc: 'Uji dengan subtotal = Rp50.000 (seharusnya mendapat diskon 20% = Rp10.000).',
        buggyOutput: 'diskon = Rp10.000, tetapi totalBayar = Rp50.000!',
        expectedOutput: 'diskon = Rp10.000 dan totalBayar = Rp40.000',
        impact: 'Dampak: Pembeli tetap membayar penuh karena totalBayar dihitung sebelum diskon bernilai (masih 0).',
        options: [
          {
            id: 'a',
            text: 'Letakkan perhitungan totalBayar = subtotal - diskon setelah penggabungan cabang diskon.',
            correct: true
          },
          {
            id: 'b',
            text: 'Ubah rumus diskon menjadi subtotal * 0.25.',
            correct: false
          },
          {
            id: 'c',
            text: 'Pindahkan INPUT subtotal ke bagian paling akhir sebelum SELESAI.',
            correct: false
          }
        ],
        fixExplain: 'Tepat! totalBayar bergantung pada nilai diskon, sehingga wajib dihitung setelah semua cabang diskon digabungkan kembali.'
      },
      {
        id: 'bug-2',
        shortTitle: '2. Urutan syarat terbalik',
        title: 'Bug 2: Urutan syarat terbalik',
        testDesc: 'Uji dengan subtotal = Rp60.000 (seharusnya masuk promo >= 50.000 dengan diskon 20%).',
        buggyOutput: 'diskon = Rp6.000 (10%), totalBayar = Rp54.000!',
        expectedOutput: 'diskon = Rp12.000 (20%), totalBayar = Rp48.000',
        impact: 'Dampak: Belanja Rp60.000 terjebak di syarat pertama (>= 25.000) dan hanya mendapat diskon 10%.',
        options: [
          {
            id: 'a',
            text: 'Hapus syarat subtotal >= 25.000 dari diagram.',
            correct: false
          },
          {
            id: 'b',
            text: 'Urutkan syarat percabangan dari batas tertinggi (>= 50.000) ke terendah (>= 25.000).',
            correct: true
          },
          {
            id: 'c',
            text: 'Ganti simbol Decision menjadi Process.',
            correct: false
          }
        ],
        fixExplain: 'Benar! Pada percabangan bertingkat, nilai batas tertinggi (>= 50.000) harus diuji lebih dulu agar tidak tertangkap oleh syarat yang lebih rendah.'
      },
      {
        id: 'bug-3',
        shortTitle: '3. Salah operator batas',
        title: 'Bug 3: Salah operator batas (> vs >=)',
        testDesc: 'Uji tepat pada nilai batas subtotal = Rp50.000 (aturan: minimal belanja Rp50.000 diskon 20%).',
        buggyOutput: 'diskon = Rp5.000 (10%), totalBayar = Rp45.000!',
        expectedOutput: 'diskon = Rp10.000 (20%), totalBayar = Rp40.000',
        impact: 'Dampak: Belanja tepat Rp50.000 gagal memenuhi syarat "> 50000" sehingga turun ke diskon 10%.',
        options: [
          {
            id: 'a',
            text: 'Gunakan operator >= (subtotal >= 50000?) untuk kata "minimal" atau "paling sedikit".',
            correct: true
          },
          {
            id: 'b',
            text: 'Gunakan operator == agar hanya Rp50.000 yang mendapat diskon.',
            correct: false
          },
          {
            id: 'c',
            text: 'Ubah angka 50000 menjadi 40000 tanpa mengganti operator.',
            correct: false
          }
        ],
        fixExplain: 'Tepat! Kata kunci "minimal" atau "paling sedikit" berarti nilai batas ikut masuk, sehingga wajib memakai operator >=.'
      },
      {
        id: 'bug-4',
        shortTitle: '4. Cabang tidak saling meniadakan',
        title: 'Bug 4: Cabang tidak saling meniadakan',
        testDesc: 'Uji dengan subtotal = Rp50.000 pada diagram di mana panah Ya dari Decision 1 masih mengalir ke Decision 2.',
        buggyOutput: 'diskon awal Rp10.000 lalu tertimpa menjadi Rp5.000 (10%)!',
        expectedOutput: 'diskon = Rp10.000 (20%) dan totalBayar = Rp40.000',
        impact: 'Dampak: Diskon 20% yang sudah dihitung tertimpa oleh proses diskon 10% di bawahnya.',
        options: [
          {
            id: 'a',
            text: 'Arahkan panah keluar dari diskon = subtotal * 0.20 langsung ke titik penggabungan akhir (sebelum totalBayar).',
            correct: true
          },
          {
            id: 'b',
            text: 'Tambahkan proses baru untuk mengalikan diskon dua kali.',
            correct: false
          },
          {
            id: 'c',
            text: 'Gabungkan kedua belah ketupat menjadi satu teks tanpa panah.',
            correct: false
          }
        ],
        fixExplain: 'Benar! Cabang IF–ELSE IF–ELSE harus saling meniadakan (mutually exclusive): setelah memilih satu cabang, alur langsung menuju titik penggabungan akhir.'
      },
      {
        id: 'bug-5',
        shortTitle: '5. Panah True/False tertukar',
        title: 'Bug 5: Panah Ya (True) dan Tidak (False) tertukar',
        testDesc: 'Uji transaksi dengan totalBayar = Rp40.000 dan uangBayar = Rp35.000 (uang kurang).',
        buggyOutput: 'Masuk jalur hitung kembalian: "Kembalian Rp-5.000"!',
        expectedOutput: 'Masuk jalur Tidak: "Uang Kurang Rp5.000"',
        impact: 'Dampak: Transaksi dengan uang kurang malah lolos dianggap cukup dan menghasilkan kembalian negatif.',
        options: [
          {
            id: 'a',
            text: 'Hapus pengecekan uangBayar >= totalBayar?.',
            correct: false
          },
          {
            id: 'b',
            text: 'Telusuri ulang dan tukar kembali label/arah panah Ya (kembalian) dan Tidak (Uang Kurang) dari Decision.',
            correct: true
          },
          {
            id: 'c',
            text: 'Ubah teks SELESAI menjadi MULAI.',
            correct: false
          }
        ],
        fixExplain: 'Tepat! Ketika uangBayar >= totalBayar bernilai Ya (True), barulah kembalian dihitung; jika Tidak (False), sistem menghitung kekurangan.'
      }
    ],

    koperasiSlots: [
      {
        id: 'slot1',
        label: 'Blok Decision 1 (Syarat Promo Tertinggi)',
        correct: 'subtotal >= 40000?',
        choices: [
          'subtotal >= 40000?',
          'subtotal >= 20000?',
          'subtotal > 40000?'
        ]
      },
      {
        id: 'slot2',
        label: 'Blok Process Cabang Ya (Promo 1)',
        correct: 'diskon = subtotal * 0.15',
        choices: [
          'diskon = subtotal * 0.15',
          'diskon = subtotal * 0.05',
          'diskon = subtotal * 0.20'
        ]
      },
      {
        id: 'slot3',
        label: 'Blok Decision 2 (Syarat Promo Kedua)',
        correct: 'subtotal >= 20000?',
        choices: [
          'subtotal >= 20000?',
          'subtotal >= 40000?',
          'subtotal < 20000?'
        ]
      },
      {
        id: 'slot4',
        label: 'Blok Process Cabang Ya (Promo 2)',
        correct: 'diskon = subtotal * 0.05',
        choices: [
          'diskon = subtotal * 0.05',
          'diskon = subtotal * 0.15',
          'diskon = 0'
        ]
      }
    ],

    finalQuiz: [
      {
        id: 'fq1',
        question: '1. Dalam pemetaan IPO kasus Kasir Kantin Sekolah, manakah yang termasuk komponen Process?',
        options: [
          'harga satuan dan jumlah barang yang dibeli',
          'Menghitung diskon = subtotal * 0.20 dan menguji syarat promo',
          'Struk berisi subtotal, diskon, totalBayar, dan kembalian',
          'Uang tunai yang diserahkan pembeli'
        ],
        correctIndex: 1,
        explain: 'Menghitung rumus dan menguji syarat kondisi termasuk Process, sedangkan harga/jumlah/uangBayar adalah Input dan struk adalah Output.'
      },
      {
        id: 'fq2',
        question: '2. Simbol flowchart apa yang digunakan untuk menguji kondisi subtotal >= 50000? dengan cabang Ya dan Tidak?',
        options: [
          'Terminator (Oval)',
          'Input / Output (Jajar Genjang)',
          'Process (Persegi Panjang)',
          'Decision (Belah Ketupat)'
        ],
        correctIndex: 3,
        explain: 'Decision (Belah Ketupat) digunakan untuk menguji syarat kondisi bercabang Ya (True) dan Tidak (False).'
      },
      {
        id: 'fq3',
        question: '3. Mengapa pada alur sekuensial kasir reguler langkah kembalian = uangBayar - totalBayar tidak boleh diletakkan di atas totalBayar = harga * jumlah?',
        options: [
          'Karena kembalian harus dihitung sebelum input dibaca',
          'Karena variabel totalBayar belum memiliki nilai sebelum dihitung lebih dulu',
          'Karena simbol Process tidak boleh berdekatan',
          'Karena warna simbol Input berbeda dengan Process'
        ],
        correctIndex: 1,
        explain: 'Variabel harus sudah memiliki nilai dari Input atau Process sebelumnya sebelum dipakai pada perhitungan lain.'
      },
      {
        id: 'fq4',
        question: '4. Pada kasus Promo Diskon Kantin (>= Rp50.000 diskon 20%, >= Rp25.000 diskon 10%), berapa diskon dan totalBayar untuk subtotal = Rp50.000?',
        options: [
          'Diskon Rp5.000, totalBayar Rp45.000',
          'Diskon Rp10.000, totalBayar Rp40.000',
          'Diskon Rp0, totalBayar Rp50.000',
          'Diskon Rp15.000, totalBayar Rp35.000'
        ],
        correctIndex: 1,
        explain: 'Rp50.000 tepat memenuhi batas >= Rp50.000 sehingga mendapat diskon 20% (Rp10.000) dan totalBayar menjadi Rp40.000.'
      },
      {
        id: 'fq5',
        question: '5. Jika seorang siswa membuat syarat >= 25.000 di atas syarat >= 50.000, kesalahan apa yang terjadi ketika pembeli berbelanja Rp60.000?',
        options: [
          'Pembeli tetap mendapat diskon 20%',
          'Pembeli tidak mendapat diskon sama sekali',
          'Pembeli terjebak di cabang pertama dan hanya mendapat diskon 10%',
          'Program berhenti di simbol Terminator'
        ],
        correctIndex: 2,
        explain: 'Ini adalah Bug Urutan Syarat Terbalik: Rp60.000 memenuhi >= 25.000 lebih dulu sehingga langsung masuk cabang diskon 10%.'
      },
      {
        id: 'fq6',
        question: '6. Pada studi kasus Koperasi Sekolah (minimal Rp40.000 diskon 15%, minimal Rp20.000 diskon 5%), jika subtotal = Rp40.000 dan uangBayar = Rp30.000, apa output akhirnya?',
        options: [
          'Diskon Rp6.000, totalBayar Rp34.000 -> "Uang Kurang Rp4.000"',
          'Diskon Rp2.000, totalBayar Rp38.000 -> "Uang Kurang Rp8.000"',
          'Diskon Rp6.000, totalBayar Rp34.000 -> "Kembalian Rp4.000"',
          'Diskon Rp0, totalBayar Rp40.000 -> "Uang Kurang Rp10.000"'
        ],
        correctIndex: 0,
        explain: 'Subtotal Rp40.000 mendapat diskon 15% = Rp6.000 sehingga totalBayar = Rp34.000. Karena uangBayar Rp30.000 < Rp34.000, hasilnya "Uang Kurang Rp4.000".'
      }
    ]
  };
})();

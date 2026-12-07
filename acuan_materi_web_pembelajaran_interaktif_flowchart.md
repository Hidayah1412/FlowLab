# Acuan Materi Web Pembelajaran Interaktif: Flowchart (Simbol Baku & Kaidah Penyusunan)

Dokumen ini berisi rangkuman inti materi **Flowchart (Diagram Alir)** berdasarkan modul ajar terbaru yang berfokus eksklusif pada **konsep, jenis, 10 simbol baku flowchart, dan kaidah baku penyusunan diagram alir**. Konten ini siap digunakan sebagai acuan pembuatan fitur materi, simulasi, audit diagram (*debugging*), dan kuis pada web pembelajaran interaktif.

> **Batasan Fokus Materi:** Modul dan web berfokus 100% pada representasi visual alur kerja dan prosedur melalui diagram alir (*flowchart*). Implementasi struktur kontrol ke dalam sintaks kode pemrograman (seperti penulisan kode percabangan `IF-ELSE`, sintaks perulangan `FOR`/`WHILE`, deklarasi variabel, tipe data, operator aritmatika/logika, maupun penelusuran nilai variabel/*tracing*) tidak dibahas dalam unit ini.

## 1. Pengertian dan Fungsi Flowchart

**Flowchart (Diagram Alir)** adalah representasi grafis yang menggambarkan tahapan suatu prosedur, sistem, atau aliran dokumen menggunakan simbol-simbol geometris baku yang dihubungkan oleh garis berpanah (*flowline*).

Dalam bidang Pengembangan Perangkat Lunak dan Gim (PPLG), flowchart memiliki tiga fungsi utama:

1. **Alat Dokumentasi Visual:** Menyediakan bahasa visual yang seragam dan mudah dipahami oleh seluruh tim pengembang.
2. **Media Komunikasi:** Menjembatani pemahaman antara analis sistem, desainer, dan pemangku kepentingan (*stakeholder*).
3. **Alat Audit Prosedur:** Memudahkan deteksi langkah yang hilang, berulang tanpa perlu, atau tidak jelas arah alurnya sebelum sistem dibangun.

## 2. Lima Jenis Flowchart

Peserta didik perlu memahami perbedaan penggunaan kelima jenis flowchart berikut sesuai konteks dokumentasinya:

| No | Jenis Flowchart | Fokus Utama | Contoh Penerapan di Bidang PPLG |
| :--- | :--- | :--- | :--- |
| 1 | **System Flowchart** | Menggambarkan alur kerja sistem secara makro (hubungan antar-perangkat, basis data, berkas, dan keluaran). | Alur kerja sistem manajemen arsip LMS sekolah secara keseluruhan. |
| 2 | **Program Flowchart** | Menggambarkan rincian langkah internal suatu modul perangkat lunak secara terperinci. | Diagram alir rinci modul unggah berkas (*file upload*) pada aplikasi web. |
| 3 | **Process Flowchart** | Menggambarkan urutan langkah prosedur kerja operasional atau rekayasa. | Prosedur pembuatan, peninjauan, dan revisi dokumen flowchart di Lab PPLG. |
| 4 | **Document Flowchart** | Melacak perpindahan dokumen/formulir (cetak maupun digital) antar-bagian atau peran. | Alur formulir persetujuan rancangan antarmuka dari desainer ke koordinator proyek hingga arsip. |
| 5 | **Schematic Flowchart** | Memadukan simbol standar flowchart dengan ikon/gambar perangkat fisik agar mudah dipahami orang awam. | Bagan alur perangkat PC, proyektor, dan printer di laboratorium komputer. |

## 3. Katalog 10 Simbol Baku Flowchart

Setiap elemen dalam diagram alir wajib menggunakan konvensi simbol baku serta label aksesibilitas yang jelas:

| No | Nama Simbol | Bentuk Visual | Fungsi Standar dalam Diagram Alir | Contoh Label Teks |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Terminator** | Oval / Kapsul | Menandai titik awal (*Mulai / Start*) dan titik akhir (*Selesai / End*) suatu diagram alir. | `MULAI`, `SELESAI` |
| 2 | **Flowline** | Garis berpanah | Menghubungkan antar-simbol dan menunjukkan arah urutan aliran proses. | Panah berlabel `Ya` / `Tidak` |
| 3 | **Process** | Persegi panjang | Menyatakan satu aktivitas, tindakan, atau pengolahan kerja yang dilakukan. | `Buat diagram alir` |
| 4 | **Input / Output (Data)** | Jajar genjang | Menyatakan proses masukan (menerima data/bahan) atau keluaran (menampilkan/mengirim hasil). | `INPUT draf prosedur` |
| 5 | **Decision** | Belah ketupat | Menyatakan titik pemeriksaan/pertanyaan dengan jalur keluar berlabel jelas. | `Sesuai standar?` |
| 6 | **Preparation** | Segi enam (Heksagon) | Menyatakan langkah persiapan awal, penyiapan perangkat, templat, atau pengaturan awal sebelum aktivitas utama. | `Siapkan templat Draw.io` |
| 7 | **Predefined Process** | Persegi panjang bergaris tepi ganda | Merujuk pada prosedur atau sub-diagram terpisah yang langkah detailnya sudah didefinisikan di tempat lain. | `Jalankan audit checklist` |
| 8 | **Document** | Persegi panjang berdasar gelombang | Menyatakan dokumen tunggal (cetak atau berkas PDF/laporan) sebagai masukan atau keluaran. | `Cetak dokumen PDF` |
| 9 | **On-page Connector** | Lingkaran kecil berlabel huruf | Menyambungkan aliran diagram yang terpisah pada **halaman yang sama** agar garis panah tidak panjang atau bersilangan. | `A` $\rightarrow$ `A` |
| 10 | **Off-page Connector** | Segilima mengarah ke bawah berlabel angka | Menyambungkan aliran diagram yang berlanjut ke **halaman berbeda**. | `1` $\rightarrow$ `1` |

## 4. Kaidah Penyusunan & Keterbacaan Flowchart Profesional

Acuan aturan tata letak (*layout*) yang dapat dijadikan validasi otomatis di dalam web interaktif:

1. **Arah Aliran Standar:** Susun aliran utama dari atas ke bawah (*top-to-bottom*) atau kiri ke kanan (*left-to-right*) secara konsisten.
2. **Bebas Garis Bersilangan:** Hindari garis *Flowline* yang menabrak simbol atau saling menyilang. Gunakan **On-page Connector** (lingkaran berlabel huruf berpasangan) bila perlu kembali ke bagian atas diagram.
3. **Label Ringkas dan Jelas:** Tulis instruksi di dalam simbol menggunakan frasa kata kerja singkat (**3–5 kata**), bukan kalimat panjang berbentuk paragraf.
4. **Kejelasan Jalur Keputusan:** Setiap jalur keluar dari simbol *Decision* wajib diberi label yang tegas (misalnya `Ya` dan `Tidak`).
5. **Proporsi & Keselarasan Grid:** Gunakan ukuran simbol yang seragam, aktifkan fitur *Grid & Snap* di Draw.io, serta diawali dan diakhiri dengan simbol *Terminator*.

## 5. Studi Kasus Utama: Audit & Perancangan Ulang Prosedur Dokumen

Studi kasus autentik yang digunakan untuk simulasi audit dan perancangan diagram alir adalah **"Prosedur Pembuatan, Peninjauan, dan Revisi Dokumen Flowchart di Lab PPLG"** (termasuk kategori *Process Flowchart*).

### A. Draf Flowchart Bermasalah (Bahan Fitur *Audit / Flowchart Clinic*)

Pengguna diminta menemukan **8 pelanggaran kaidah baku diagram alir** pada draf mentah berikut:

1. **Awal dan akhir diagram:** Tidak menggunakan simbol *Terminator* (oval/kapsul) sebagai penanda batas mulai dan berakhirnya alur.
2. **Garis masuk pertama:** Garis penghubung (*Flowline*) mengambang dari atas tanpa simbol asal yang jelas.
3. **Langkah persiapan perangkat dan panduan:** Salah simbol (memakai *Process* persegi panjang, seharusnya *Preparation* heksagon) dan teks terlalu panjang berbentuk paragraf 21 kata (*"Siswa duduk di lab lalu membuka komputer dan menyiapkan lembar kerja serta membaca panduan simbol baku flowchart yang dibagikan guru di meja masing-masing"*).
4. **Langkah *"Terima draf narasi prosedur dari guru"*:** Salah simbol (aktivitas masukan menerima data/bahan memakai *Process* persegi panjang, seharusnya *Input/Output* jajar genjang).
5. **Langkah *"Gambar ulang flowchart di aplikasi Draw.io"*:** Salah simbol (aktivitas pengolahan kerja memakai *Input/Output* jajar genjang, seharusnya *Process* persegi panjang).
6. **Langkah *"Jalankan prosedur pemeriksaan standar (Flowchart Standards Checklist)"*:** Salah simbol (pemanggilan prosedur audit terpisah memakai *Process* biasa, seharusnya *Predefined Process* persegi panjang bergaris tepi ganda).
7. **Simbol belah ketupat & garis kembali (*loop* revisi):** Jalur keluar *Decision* (`Apakah sudah sesuai standar?`) tidak memiliki label kondisi (`Ya`/`Tidak`), dan garis kembali ditarik melintang menabrak simbol lain (seharusnya memakai *On-page Connector* lingkaran berlabel `A`).
8. **Langkah *"Cetak dokumen PDF Flowchart Final"*:** Salah simbol (keluaran berkas dokumen memakai *Process* biasa, seharusnya simbol *Document* persegi panjang berdasar gelombang), serta tidak ditutup simbol *Terminator* (`SELESAI`).

### B. Alur Simbol Baku Flowchart yang Benar (Kunci Validasi Web)

1. **Terminator (Oval):** `MULAI`
2. **Preparation (Heksagon):** `Siapkan perangkat & panduan`
3. **Input/Output (Jajar Genjang):** `INPUT draf prosedur`
4. **Process (Persegi Panjang):** `Buat diagram alir`
5. **Predefined Process (Garis Tepi Ganda):** `Jalankan audit checklist` *(Terhubung dengan On-page Connector `A` untuk titik masuk revisi)*
6. **Decision (Belah Ketupat):** `Sesuai standar?`
   * Jalur **Tidak:** Menuju **Process** `Perbaiki diagram` $\rightarrow$ menuju **On-page Connector** `A` (kembali ke langkah `Jalankan audit checklist` tanpa garis bersilangan).
   * Jalur **Ya:** Menuju **Document** `Cetak dokumen PDF`.
7. **Terminator (Oval):** `SELESAI`

## 6. Kriteria *Checklist* Audit Standar (10 Poin Validasi)

Dapat diimplementasikan sebagai fitur *Self-Audit Checklist* interaktif di akhir aktivitas merancang flowchart:

1. Diagram memiliki judul jelas dan jenis flowchart sesuai tujuan dokumentasi.
2. Diawali dan diakhiri dengan simbol *Terminator* (oval/kapsul).
3. Simbol *Preparation*, *Input/Output*, *Process*, dan *Document* digunakan tepat sesuai fungsinya.
4. Pemanggilan prosedur terpisah menggunakan simbol *Predefined Process* (garis tepi ganda).
5. Simbol *Decision* memiliki label arah keluar yang jelas (`Ya`/`Tidak`).
6. Seluruh *Flowline* dilengkapi kepala anak panah yang menyambung rapi tanpa garis putus.
7. Tidak ada garis *Flowline* yang saling bersilangan menabrak simbol (menggunakan *On-page Connector* bila perlu).
8. Arah aliran utama konsisten (atas-ke-bawah atau kiri-ke-kanan).
9. Teks di dalam setiap simbol singkat, padat (3–5 kata), tidak ambigu, dan mudah terbaca.
10. Ukuran simbol proporsional, sejajar pada *grid*, dan berhasil diekspor ke PNG/PDF dengan jelas.

## 7. Bank Soal Latihan & Tantangan Interaktif

### A. Latihan Klasifikasi 5 Jenis Flowchart (Tantangan Pengayaan)

Cocokkan skenario dokumentasi PPLG berikut ke jenis flowchart yang tepat:

* **Bagan alur perangkat PC, proyektor, dan printer di laboratorium** $\rightarrow$ *Schematic Flowchart*
* **Alur perpindahan berkas cetak formulir persetujuan desain antarmuka dari desainer ke koordinator proyek hingga arsip** $\rightarrow$ *Document Flowchart*
* **Alur kerja sistem manajemen arsip LMS sekolah secara keseluruhan** $\rightarrow$ *System Flowchart*
* **Diagram alir rinci modul unggah berkas pada aplikasi web** $\rightarrow$ *Program Flowchart*
* **Prosedur pembuatan, peninjauan, dan revisi dokumen flowchart di Lab PPLG** $\rightarrow$ *Process Flowchart*

### B. Latihan Audit Potongan Diagram

* **Kasus:** *"Diagram dimulai langsung dari simbol jajar genjang bertuliskan 'Susun tata letak simbol di Draw.io', lalu dihubungkan garis lurus tanpa kepala panah menuju simbol belah ketupat bertuliskan 'Cetak PDF Final', lalu berhenti."*
* **4 Temuan Pelanggaran:**
  1. Tidak ada simbol *Terminator* (`MULAI` dan `SELESAI`) $\rightarrow$ Tambahkan oval/kapsul di awal dan akhir.
  2. Jajar genjang (*Input/Output*) salah dipakai untuk aktivitas menyusun tata letak $\rightarrow$ Ganti dengan persegi panjang (*Process*).
  3. Garis penghubung tidak memiliki kepala anak panah $\rightarrow$ Gunakan *Flowline* berpanah.
  4. Belah ketupat (*Decision*) salah dipakai untuk keluaran cetak PDF $\rightarrow$ Ganti dengan simbol *Document*.
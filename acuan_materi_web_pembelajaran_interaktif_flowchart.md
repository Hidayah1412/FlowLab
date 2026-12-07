# Acuan Materi Web Pembelajaran Interaktif: Flowchart Standar ISO 5807

Dokumen ini berisi rangkuman inti materi **Flowchart (Diagram Alir)** berdasarkan modul ajar terbaru yang berfokus eksklusif pada **dokumentasi teknis standar ISO 5807:1985**. Konten ini siap digunakan sebagai acuan pembuatan fitur materi, simulasi, audit diagram (*debugging*), dan kuis pada web pembelajaran interaktif.

> **Batasan Fokus Materi:** Materi berfokus murni pada konsep visualisasi prosedur, klasifikasi jenis diagram alir, katalog 10 simbol standar ISO 5807, serta kaidah tata letak dan audit diagram. Materi pemrograman (seperti percabangan logika `IF-ELSE`, variabel, operator aritmatika, atau *Trace Table*) tidak termasuk dalam cakupan ini.

---

## 1. Pengertian dan Fungsi Flowchart

**Flowchart (Diagram Alir)** adalah representasi grafis yang menggambarkan tahapan suatu prosedur, sistem, atau aliran dokumen menggunakan simbol-simbol geometris standar yang dihubungkan oleh garis berpanah (*flowline*).

Dalam bidang Pengembangan Perangkat Lunak dan Gim (PPLG), flowchart memiliki tiga fungsi utama:
1. **Alat Dokumentasi Standar:** Menyediakan bahasa visual yang seragam dan mudah dipahami oleh seluruh tim pengembang.
2. **Media Komunikasi:** Menjembatani pemahaman antara analis sistem, desainer, dan pemangku kepentingan (*stakeholder*).
3. **Alat Audit Prosedur:** Memudahkan deteksi langkah yang hilang, berulang tanpa perlu, atau tidak jelas arah alurnya sebelum sistem dibangun.

---

## 2. Lima Jenis Flowchart

Peserta didik perlu memahami perbedaan penggunaan kelima jenis flowchart berikut sesuai konteks dokumentasinya:

| No | Jenis Flowchart | Fokus Utama | Contoh Penerapan di Bidang PPLG |
| :--- | :--- | :--- | :--- |
| 1 | **System Flowchart** | Menggambarkan alur kerja sistem secara makro (hubungan antar-perangkat, basis data, berkas, dan keluaran). | Alur kerja sistem manajemen arsip LMS sekolah secara keseluruhan. |
| 2 | **Program Flowchart** | Menggambarkan rincian langkah internal suatu modul perangkat lunak secara terperinci. | Diagram alir rinci modul unggah berkas (*file upload*) pada aplikasi web. |
| 3 | **Process Flowchart** | Menggambarkan urutan langkah prosedur kerja operasional atau rekayasa. | Prosedur pembuatan, peninjauan, dan revisi dokumen flowchart di Lab PPLG. |
| 4 | **Document Flowchart** | Melacak perpindahan dokumen/formulir (cetak maupun digital) antar-bagian atau peran. | Alur formulir persetujuan rancangan antarmuka dari desainer ke koordinator proyek hingga arsip. |
| 5 | **Schematic Flowchart** | Memadukan simbol standar flowchart dengan ikon/gambar perangkat fisik agar mudah dipahami orang awam. | Bagan alur hubungan fisik PC, proyektor, dan printer di laboratorium komputer. |

---

## 3. Katalog 10 Simbol Standar ISO 5807:1985

Setiap elemen dalam diagram alir wajib menggunakan bentuk baku ISO 5807 serta label aksesibilitas yang jelas:

| No | Nama Simbol | Bentuk Visual | Fungsi Standar ISO 5807 | Contoh Label Teks |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Terminator** | Oval / Kapsul | Menandai titik awal (*Start*) dan titik akhir (*End*) suatu diagram alir. | `MULAI`, `SELESAI` |
| 2 | **Flowline** | Garis berpanah | Menghubungkan antar-simbol dan menunjukkan arah urutan aliran proses. | Panah berlabel `Ya` / `Tidak` |
| 3 | **Process** | Persegi panjang | Menyatakan satu aktivitas, tindakan, atau pengolahan kerja langsung. | `Buat diagram alir` |
| 4 | **Input / Output (Data)** | Jajar genjang | Menyatakan proses masukan (menerima data/bahan) atau keluaran (menampilkan/mengirim hasil). | `INPUT draf prosedur` |
| 5 | **Decision** | Belah ketupat | Menyatakan titik pemeriksaan/pertanyaan dengan jalur keluar berlabel jelas. | `Sesuai standar?` |
| 6 | **Preparation** | Segi enam (Heksagon) | Menyatakan langkah persiapan awal, penyiapan perangkat, templat, atau pengaturan sebelum aktivitas utama. | `Siapkan templat Draw.io` |
| 7 | **Predefined Process** | Persegi panjang bergaris tepi ganda | Merujuk pada prosedur atau sub-diagram terpisah yang langkah detailnya sudah didefinisikan di tempat lain. | `Jalankan audit checklist` |
| 8 | **Document** | Persegi panjang berdasar gelombang | Menyatakan dokumen tunggal (cetak atau berkas PDF/laporan) sebagai masukan atau keluaran. | `Cetak dokumen PDF` |
| 9 | **On-page Connector** | Lingkaran kecil berlabel huruf | Menyambungkan aliran diagram yang terpisah pada **halaman yang sama** agar garis panah tidak panjang atau bersilangan. | `A` $\rightarrow$ `A` |
| 10 | **Off-page Connector** | Segilima mengarah ke bawah berlabel angka | Menyambungkan aliran diagram yang berlanjut ke **halaman berbeda**. | `1` $\rightarrow$ `1` |

---

## 4. Kaidah Penyusunan & Keterbacaan Flowchart Profesional

Acuan aturan tata letak (*layout*) yang dapat dijadikan validasi otomatis di dalam web interaktif:

1. **Arah Aliran Konsisten:** Susun aliran utama dari atas ke bawah (*top-to-bottom*) atau kiri ke kanan (*left-to-right*) secara seragam.
2. **Bebas Garis Bersilangan:** Hindari garis *Flowline* yang menabrak simbol atau saling menyilang. Gunakan **On-page Connector** (lingkaran berlabel huruf berpasangan) bila alur perlu kembali ke langkah sebelumnya di halaman yang sama.
3. **Label Ringkas dan Padat:** Tulis instruksi di dalam simbol menggunakan frasa kata kerja singkat (**3–5 kata**), bukan kalimat panjang berbentuk paragraf.
4. **Kejelasan Jalur Keputusan:** Setiap jalur keluar dari simbol *Decision* wajib diberi label tegas (misalnya `Ya` dan `Tidak`).
5. **Proporsi & Keselarasan Grid:** Gunakan ukuran simbol yang proporsional, sejajar pada *grid*, serta diawali dan diakhiri dengan simbol *Terminator*.

---

## 5. Studi Kasus Utama: Audit & Perancangan Ulang Prosedur Dokumen

Studi kasus autentik yang digunakan untuk simulasi audit dan perancangan diagram alir adalah **"Prosedur Pembuatan, Peninjauan, dan Revisi Dokumen Flowchart di Lab PPLG"** (termasuk kategori *Process Flowchart*).

### A. Draf Flowchart Bermasalah (Bahan Fitur *Audit / Flowchart Clinic*)
Pengguna diminta menemukan **8 pelanggaran standar ISO 5807** pada draf mentah berikut:
1. Tidak diawali simbol *Terminator* (`MULAI`).
2. Garis penghubung tidak memiliki kepala anak panah (*Flowline* tidak jelas arahnya).
3. Aktivitas persiapan (*"Siswa duduk di lab lalu membuka komputer dan menyiapkan lembar kerja serta membaca panduan standar ISO 5807..."*) memakai simbol *Process* (seharusnya *Preparation*) dan teksnya terlalu panjang seperti paragraf.
4. Penerimaan draf narasi prosedur memakai simbol *Process* (seharusnya *Input/Output* jajar genjang).
5. Aktivitas menggambar ulang di Draw.io memakai simbol *Input/Output* jajar genjang (seharusnya *Process* persegi panjang).
6. Pemanggilan prosedur pemeriksaan standar (*Checklist ISO 5807*) memakai simbol *Process* biasa (seharusnya *Predefined Process* persegi panjang bergaris tepi ganda).
7. Jalur keluar simbol *Decision* (`Apakah sudah sesuai standar?`) tidak memiliki label arah (`Ya` / `Tidak`), dan panah kembali dari langkah perbaikan ditarik melintang menabrak 3 simbol di atasnya (seharusnya memakai *On-page Connector*).
8. Keluaran berkas PDF memakai simbol *Process* (seharusnya *Document*), serta diagram berhenti begitu saja tanpa ditutup simbol *Terminator* (`SELESAI`).

### B. Alur Standar ISO 5807 yang Benar (Kunci Validasi Web)
1. **Terminator (Oval):** `MULAI`
2. **Preparation (Heksagon):** `Siapkan templat & panduan`
3. **Input/Output (Jajar Genjang):** `INPUT draf prosedur`
4. **Process (Persegi Panjang):** `Buat diagram alir`
5. **Predefined Process (Garis Tepi Ganda):** `Jalankan audit checklist` *(Terhubung dengan On-page Connector `A` untuk titik masuk revisi)*
6. **Decision (Belah Ketupat):** `Sesuai standar?`
   * Jalur **Tidak:** Menuju **Process** `Perbaiki diagram` $\rightarrow$ menuju **On-page Connector** `A` (kembali ke langkah `Jalankan audit checklist` tanpa garis bersilangan).
   * Jalur **Ya:** Menuju **Document** `Cetak dokumen PDF`.
7. **Terminator (Oval):** `SELESAI`

---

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
10. Ukuran simbol proporsional, sejajar pada *grid*, dan siap diekspor ke format PNG/PDF.

---

## 7. Bank Soal Latihan & Tantangan Interaktif

### A. Latihan Klasifikasi 5 Jenis Flowchart (Tantangan Pengayaan)
Cocokkan skenario dokumentasi PPLG berikut ke jenis flowchart yang tepat:
* **Alur instalasi topologi jaringan PC, switch, dan proyektor lab** $\rightarrow$ *Schematic Flowchart*
* **Alur perpindahan formulir cetak peminjaman alat lab dari siswa ke laboran** $\rightarrow$ *Document Flowchart*
* **Arsitektur alur kerja sistem LMS sekolah beserta basis datanya** $\rightarrow$ *System Flowchart*
* **Rincian langkah internal modul unggah berkas pada aplikasi** $\rightarrow$ *Program Flowchart*
* **Prosedur standar operasional pembuatan dan revisi dokumen** $\rightarrow$ *Process Flowchart*

### B. Latihan Audit Potongan Diagram
* **Kasus:** *"Dimulai langsung dari kotak jajar genjang bertuliskan 'Susun tata letak simbol di Draw.io', lalu dihubungkan garis tanpa panah ke belah ketupat bertuliskan 'Cetak PDF Final', lalu berhenti."*
* **4 Temuan Pelanggaran:**
  1. Tidak ada simbol *Terminator* (`MULAI` dan `SELESAI`).
  2. Simbol jajar genjang (*Input/Output*) keliru dipakai untuk aktivitas *Process* (`Susun tata letak simbol`).
  3. Garis penghubung tidak memiliki kepala anak panah (*Flowline*).
  4. Simbol belah ketupat (*Decision*) keliru dipakai untuk keluaran berkas *Document* (`Cetak PDF Final`).
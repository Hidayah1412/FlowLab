# Acuan Materi Web Pembelajaran Interaktif: Flowchart (Diagram Alir)

Dokumen ini berisi rangkuman inti materi **Flowchart (Diagram Alir)** yang dirancang sebagai referensi konten untuk membangun web pembelajaran interaktif. Fokus utama materi adalah pemecahan masalah algoritma menggunakan studi kasus **Kasir Kantin Sekolah**.

---

## 1. Konsep Dasar: Input–Process–Output (IPO)

Sebelum menggambar flowchart, masalah nyata harus dipetakan ke dalam tiga komponen utama:
* **Input (Masukan):** Data mentah yang diterima sistem dari pengguna (contoh: `harga`, `jumlah`, `subtotal`, `uangBayar`).
* **Process (Pengolahan):** Langkah perhitungan atau pengujian logika terhadap data masukan (contoh: menghitung diskon, menghitung total bayar, mengecek syarat promo).
* **Output (Keluaran):** Informasi hasil akhir yang ditampilkan ke pengguna (contoh: struk berisi `subtotal`, `diskon`, `totalBayar`, `kembalian`).

---

## 2. Lima Simbol Standar Flowchart

Setiap aktivitas dalam algoritma wajib menggunakan simbol baku agar mudah dibaca secara universal:

| Simbol | Bentuk | Rekomendasi Warna UI | Fungsi Utama | Contoh Teks di Dalam Simbol |
| :--- | :--- | :--- | :--- | :--- |
| **Terminator** | Oval | Putih / Merah Muda | Menandai titik awal dan akhir algoritma. | `MULAI`, `SELESAI` |
| **Input / Output** | Jajar Genjang | Hijau | Menerima data masukan atau menampilkan hasil. | `INPUT subtotal`, `TAMPILKAN totalBayar` |
| **Process** | Persegi Panjang | Biru | Melakukan perhitungan rumus atau penetapan nilai. | `diskon = subtotal * 0.20` |
| **Decision** | Belah Ketupat | Kuning | Menguji syarat kondisi yang bercabang ke jalur **Ya (*True*)** dan **Tidak (*False*)**. | `subtotal >= 50000?` |
| **Flowline** | Garis Panah | Hitam / Gelap | Menunjukkan arah urutan eksekusi algoritma. | Panah berlabel `Ya` / `Tidak` |

---

## 3. Alur Sekuensial (Berurutan)

Alur sekuensial mengeksekusi perintah satu per satu secara berurutan dari atas ke bawah tanpa percabangan.

* **Aturan Utama:** Proses yang saling bergantung tidak boleh tertukar urutannya. Variabel harus memiliki nilai (dari *Input* atau *Process* sebelumnya) sebelum digunakan dalam perhitungan lain.
* **Contoh Kasus (Kasir Reguler Tanpa Diskon):**
  1. `MULAI` *(Oval)*
  2. `INPUT harga, jumlah, uangBayar` *(Jajar Genjang)*
  3. `totalBayar = harga * jumlah` *(Persegi Panjang)*
  4. `kembalian = uangBayar - totalBayar` *(Persegi Panjang)*
  5. `TAMPILKAN totalBayar, kembalian` *(Jajar Genjang)*
  6. `SELESAI` *(Oval)*

---

## 4. Percabangan Logika Bertingkat (*Decision*)

Digunakan ketika sistem harus memilih satu jalur eksekusi dari beberapa kondisi berbeda (setara dengan struktur `IF – ELSE IF – ELSE`).

### Studi Kasus Utama: Promo Diskon Kasir Kantin
Aturan promo yang harus diterjemahkan ke dalam flowchart:
1. Jika `subtotal` $\ge \text{Rp}50.000 \rightarrow$ Diskon $20\%$ (`diskon = subtotal * 0.20`)
2. Selain itu, jika `subtotal` $\ge \text{Rp}25.000 \rightarrow$ Diskon $10\%$ (`diskon = subtotal * 0.10`)
3. Selain itu (`subtotal` $< \text{Rp}25.000$) $\rightarrow$ Diskon $0\%$ (`diskon = 0`)
4. Setelah cabang digabungkan kembali: `totalBayar = subtotal - diskon`, lalu tampilkan hasil.

* **Prinsip Penting:** Syarat harus diurutkan dari **batas tertinggi** ($\ge 50.000$ lebih dulu daripada $\ge 25.000$) dan jalur cabang harus **saling meniadakan** agar satu transaksi hanya mendapat satu jenis diskon.

### Studi Kasus Lanjutan (Tantangan Tambahan)
Menambahkan pengecekan kecukupan uang bayar setelah `totalBayar` dihitung:
* `INPUT uangBayar`
* Cek kondisi `uangBayar >= totalBayar?`
  * **Ya (*True*):** `kembalian = uangBayar - totalBayar` $\rightarrow$ Tampilkan `"Kembalian"` + nominalnya.
  * **Tidak (*False*):** `kurang = totalBayar - uangBayar` $\rightarrow$ Tampilkan `"Uang Kurang"` + nominal kekurangannya.

---

## 5. Pengujian Logika dengan *Trace Table*

*Trace Table* adalah teknik penelusuran manual (*dry-run*) untuk menguji apakah alur flowchart sudah menghasilkan keluaran yang akurat, khususnya pada **nilai batas (*boundary value testing*)**.

### Data Uji 6 Nilai Batas (Kasus Promo Diskon)

| No | Input `subtotal` | Alasan Pengujian | Harapan `diskon` | Harapan `totalBayar` |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Rp20.000 | Di bawah batas $10\%$ | Rp0 | Rp20.000 |
| 2 | Rp24.500 | Tepat di bawah batas $10\%$ | Rp0 | Rp24.500 |
| 3 | Rp25.000 | Tepat pada batas $10\%$ | Rp2.500 | Rp22.500 |
| 4 | Rp49.500 | Tepat di bawah batas $20\%$ | Rp4.950 | Rp44.550 |
| 5 | Rp50.000 | Tepat pada batas $20\%$ | Rp10.000 | Rp40.000 |
| 6 | Rp60.000 | Di atas batas $20\%$ | Rp12.000 | Rp48.000 |

### Data Uji Tambahan (Kasus Kecukupan Uang Bayar)
Asumsi `totalBayar = Rp40.000`:
* `uangBayar = Rp35.000` $\rightarrow$ *False* $\rightarrow$ `"Uang Kurang Rp5.000"`
* `uangBayar = Rp40.000` $\rightarrow$ *True* $\rightarrow$ `"Kembalian Rp0"`
* `uangBayar = Rp50.000` $\rightarrow$ *True* $\rightarrow$ `"Kembalian Rp10.000"`

---

## 6. Lima Kesalahan Umum (*Bug*) pada Flowchart

Materi ini sangat cocok dijadikan fitur latihan *debugging* interaktif di dalam web:

| No | Jenis Kesalahan (*Bug*) | Contoh Keliru | Dampak Kesalahan | Cara Memperbaiki |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Urutan proses terbalik** | `totalBayar = subtotal - diskon` diletakkan sebelum hitung `diskon`. | Pembeli tetap membayar penuh karena `diskon` masih bernilai $0$. | Letakkan perhitungan `totalBayar` setelah penggabungan cabang diskon. |
| 2 | **Urutan syarat terbalik** | Syarat $\ge 25.000$ diletakkan di atas $\ge 50.000$. | Belanja Rp60.000 terjebak di cabang pertama dan hanya mendapat diskon $10\%$. | Urutkan syarat percabangan dari batas tertinggi ke terendah. |
| 3 | **Salah operator batas** | Menggunakan tanda $>$ alih-alih $\ge$ untuk aturan "minimal". | Belanja tepat Rp50.000 gagal mendapat diskon $20\%$ (turun ke $10\%$). | Gunakan operator $\ge$ untuk kata "minimal" atau "paling sedikit". |
| 4 | **Cabang tidak saling meniadakan** | Panah *True* dari Decision 1 tetap masuk ke Decision 2. | Diskon $20\%$ tertimpa oleh perhitungan diskon $10\%$ di bawahnya. | Arahkan panah *True* langsung ke titik penggabungan akhir. |
| 5 | **Panah *True/False* tertukar** | Label `Ya` dan `Tidak` terbalik arahnya. | Belanja Rp20.000 malah mendapat diskon, atau transaksi uang kurang lolos dengan kembalian negatif. | Telusuri ulang arah setiap panah keluar dari simbol *Decision*. |

---

## 7. Contoh Kasus Latihan Mandiri (Untuk Fitur Kuis / Tantangan Web)

Sebagai variasi soal agar pengguna tidak hanya terpaku pada satu kasus kantin, dapat ditambahkan studi kasus **Koperasi Sekolah**:
* **Aturan Promo:** Minimal belanja Rp40.000 diskon $15\%$, minimal Rp20.000 diskon $5\%$, selain itu $0\%$.
* **Aturan Bayar:** Dilanjutkan `INPUT uangBayar` untuk menampilkan `"Kembalian"` atau `"Uang Kurang"`.
* **Contoh Uji:** `subtotal = Rp40.000` dan `uangBayar = Rp30.000` $\rightarrow$ Diskon Rp6.000, `totalBayar` Rp34.000 $\rightarrow$ Output: `"Uang Kurang Rp4.000"`.
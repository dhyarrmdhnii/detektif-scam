# Detektif Scam – Jilid 1 (versi 2, desain final)

Buku digital interaktif anti-penipuan online untuk pelajar SMP, SMA/SMK, dan masyarakat umum.
Case Project Multimedia, Kelompok 5, Sistem Informasi Universitas Sriwijaya. Metodologi Luther-Sutopo.
Dibuat dengan HTML, CSS, dan JavaScript tanpa framework. Tampilan mengikuti desain final di Figma (halaman "Desain Final v2").

## Struktur folder

```
index.html              Halaman utama
css/style.css           Warna, font, tata letak, dan animasi
js/data.js              SEMUA ISI: cerita 4 kasus, bukti, kuis, 10 soal tes, FAQ, tautan lapor, info kelompok
js/art.js               Ilustrasi Dito, Nara, dan lencana (SVG)
js/app.js               Logika layar S01–S39, pop-up, progres, suara, skor, pengiriman data
apps-script/Code.gs     Penerima data penelitian untuk Google Sheet
sw.js                   Mode offline (aktif saat dihosting di https)
manifest.webmanifest    Supaya bisa "Tambahkan ke layar utama"
assets/audio/           Rekaman voice over (MP3), nama file sesuai naskah VO
```

Untuk mengubah teks, soal, atau cerita, cukup edit `js/data.js`.
Isi juga `info.kontak` (email kelompok) dan `info.formSurvei` (tautan Google Form) di bagian atas `data.js`.

## Peta layar

| Alamat | Layar |
| --- | --- |
| `#/sampul` | S01 Sampul |
| `#/data` | S02 Data diri |
| `#/panduan` | S03 Kenalan dengan Dito & Nara |
| `#/tes/awal/0` … `/9` | S04 Tes awal |
| `#/tesSelesai` | S05 Tes awal selesai |
| `#/beranda` | S06 / S33 Beranda (berubah sesuai progres) |
| `#/cerita/1` … `/4` | Cerita kasus (chat) |
| `#/panggilan`, `#/telepon` | S20–S21 Simulasi telepon Kasus #03 |
| `#/latihan/1` … `/4` | Latihan cari bukti (#01–#03), susun langkah (#04) |
| `#/kuis/<kasus>/<0-2>` | Kuis 3 soal per kasus |
| `#/selesai/<kasus>` | Kasus terpecahkan |
| `#/tes/akhir/0` … `/9` | S34 Tes akhir (soal dan pilihan diacak) |
| `#/hasil` | S35 Hasil & lencana |
| `#/lapor` | S36 Pusat lapor |
| `#/profil`, `#/faq`, `#/tentang` | S37–S39 |

## Suara

Semua rekaman voice over kelompok (71 baris) sudah dipotong per baris dan disimpan di `assets/audio/` dengan nama file sesuai naskah VO
(misalnya `s03-dito-01.mp3`, `s07-penjual-01.mp3`, `s21-rani-01.mp3`, `s08-bukti-1.mp3`, `kuis-benar.mp3`, `s09-jelas.mp3`).
Untuk mengganti satu baris, cukup timpa file dengan nama yang sama.

Efek suara rekaman: `sfx-notif.mp3` (chat masuk), `sfx-benar.mp3`, `sfx-salah.mp3`, `sfx-dering.mp3` (telepon masuk, diulang sampai diangkat).
Bunyi klik, stempel, dan jingle sukses dibuat langsung di kode dengan Web Audio.

## Menjalankan di komputer

Buka folder ini di VS Code, pasang ekstensi **Live Server**, lalu klik kanan `index.html` → *Open with Live Server*.
Untuk melihat tampilan HP, tekan F12 lalu pilih mode perangkat (mis. iPhone 12 Pro).

## Publikasi gratis lewat GitHub Pages

1. Buat repository baru bernama `detektif-scam` (Public) di github.com.
2. **Add file → Upload files**, seret semua isi folder ini (bukan foldernya), lalu **Commit changes**.
3. **Settings → Pages** → *Deploy from a branch*, branch **main**, folder **/ (root)** → **Save**.
4. Tunggu 1–2 menit. Alamatnya `https://<username>.github.io/detektif-scam/`. Buat kode QR dari alamat itu untuk beta tester.

Setiap kali isi aplikasi diubah, naikkan `VERSI` di `sw.js` supaya pengguna mendapat versi terbaru.

## Bagikan lencana (layar Hasil)

- **WhatsApp** membuka WhatsApp (wa.me) dengan pesan ajakan yang sudah terisi.
- **Story** membuat gambar lencana ukuran story 1080 × 1920 lalu membuka menu bagikan HP. Dari menu itu siswa memilih Instagram, TikTok, atau WhatsApp (Status). Di laptop atau browser yang tidak punya menu bagikan, gambar diunduh dan teks ajakan disalin.
- **Simpan** mengunduh gambar lencana 1080 × 1350.
- **Salin tautan** menyalin kalimat ajakan dan tautan aplikasi.

Tautan yang dibagikan diatur di `js/data.js` bagian `linkApp`. Ganti dengan alamat GitHub Pages setelah aplikasi dipublikasikan.

## Data penelitian (otomatis ke Google Sheet)

Siswa tidak melihat tombol apa pun. Data dikirim otomatis ke Google Sheet kelompok setiap kali peserta menyelesaikan tes awal, satu kasus, dan tes akhir. Setiap peserta menjadi 1 baris yang terus diperbarui (kolom `id`).

Kolom yang tercatat: id, waktu masuk dan update terakhir, nama panggilan, jenjang, kelas, persetujuan, nilai tes awal, nilai tes akhir, kenaikan, jumlah kasus selesai, kuis benar per kasus, bukti per kasus, jawaban simulasi telepon, salah urut Kasus #04, jawaban tes per soal, durasi, dan jenis perangkat.

Cara memasang penerima data (sekali saja, sekitar 5 menit):

1. Buka Google Drive akun kelompok, buat Google Sheet baru bernama "Data Detektif Scam".
2. Di Sheet itu buka **Ekstensi → Apps Script**. Hapus isi `Code.gs`, tempel seluruh isi file `apps-script/Code.gs` dari folder ini, lalu simpan.
3. Klik **Terapkan → Deployment baru**, pilih jenis **Aplikasi web**. Isi *Jalankan sebagai*: **Saya**, *Yang memiliki akses*: **Siapa saja**. Klik Terapkan dan izinkan akses.
4. Salin **URL aplikasi web** (berakhiran `/exec`), tempel ke `js/data.js` bagian `endpointData`, lalu unggah ulang website ke GitHub Pages.
5. Uji: kerjakan tes awal di HP, lalu cek tab "Data" di Google Sheet. Baris baru akan muncul.

Kalau peserta sedang offline, data disimpan dulu di HP-nya dan dikirim otomatis saat aplikasi dibuka lagi dengan internet.
Data hanya dikirim kalau peserta mencentang persetujuan di layar Data diri.

## Catatan

- Progres tersimpan di browser (localStorage). Menu → Ulangi dari awal untuk menghapusnya.
- Semua nama toko, akun, orang, dan nomor bersifat fiktif.
- Periksa ulang tautan resmi (iasc.ojk.go.id, Kontak OJK 157, patrolisiber.id) sebelum rilis.
- Bagian kode dan isi yang dibuat dengan bantuan AI dideklarasikan di Lampiran F laporan.

/* Detektif Scam Jilid 1 — semua isi aplikasi ada di file ini.
   Ubah teks, soal, atau cerita di sini tanpa menyentuh app.js.
   Semua nama toko, akun, orang, dan nomor bersifat FIKTIF. */

window.DS = {
  info: {
    kelompok: 'Kelompok 5',
    kampus: 'Universitas Sriwijaya',
    prodi: 'Sistem Informasi',
    anggota: ['Dhiya Rizki Ramadhani', 'Intan Juvita Maharani', 'Dwi Putri Ramadhani', 'Rafael Antasena Dwianto Gultom', 'Valensius Ronward Suseno Sinaga'],
    dosen: 'Mukhlis Febriady, S.SI., M.Kom.',
    kontak: '',            // isi email/kontak kelompok, mis. 'kelompok5@email.com'
    formSurvei: '',        // isi tautan Google Form kuesioner
    endpointData: 'https://script.google.com/macros/s/AKfycbwMGzMriYyuz844BIx7OXkDJdDkVhZS3JV04KRD8EdAdPss2ebi4QgU_OsbLIXiX6CHCQ/exec',      // tempel URL Web App Google Apps Script (lihat apps-script/Code.gs)
    linkApp: 'https://claude.ai/artifact/Ri39PtSqdK6szw2vrcvCeH',   // ganti dengan alamat GitHub Pages setelah dipublikasikan
    efekSuara: 'Notifikasi chat, benar, salah, dan dering telepon: [isi sumber & lisensi]'
  },

  /* Panduan awal (S03) */
  intro: [
    { who: 'DITO', s: 'dito', text: 'Hai! Aku Dito, detektif scam. Tugasku membongkar modus penipuan online.', audio: 's03-dito-01' },
    { who: 'NARA', s: 'nara', text: 'Aku Nara! Aku sering belanja dan main game online, jadi aku mau belajar biar nggak ketipu.', audio: 's03-nara-01' },
    { who: 'DITO', s: 'dito', text: 'Sebelum mulai, jawab 10 soal singkat dulu ya. Bukan ujian, santai aja!', audio: 's03-dito-02' }
  ],
  caraPakai: ['Baca cerita kasusnya', 'Cari dan ketuk tanda bahaya', 'Jawab kuis di akhir kasus', 'Kumpulkan lencana detektif'],

  /* Tes awal (S04) dan tes akhir (S34): 10 soal yang sama, kunci a = indeks 0..3 */
  tes: [
    { tag: 'Belanja online', konteks: null, q: 'Kamu lihat iklan HP keluaran terbaru seharga Rp900 ribu, padahal di toko resmi Rp12 juta. Apa artinya?',
      o: ['Rezeki, harus cepat dibeli', 'Harga yang jauh di bawah pasaran adalah tanda bahaya penipuan', 'Toko itu pasti sedang cuci gudang', 'Wajar, karena belanja online selalu lebih murah'], a: 1 },
    { tag: 'Belanja online', konteks: null, q: 'Cara bayar paling aman saat belanja di marketplace adalah...',
      o: ['Transfer ke rekening penjual supaya lebih cepat', 'Kirim uang lewat dompet digital ke nomor penjual', 'Bayar lewat fitur pembayaran resmi marketplace', 'Bayar setengah dulu, setengah lagi setelah barang datang'], a: 2 },
    { tag: 'Belanja online', konteks: { dari: 'Pesan masuk dari @hp.murah.official', isi: '"HP terbaru diskon 70%! Biar lebih murah, bayarnya transfer langsung ke rekening admin, jangan lewat marketplace ya."' }, q: 'Apa langkah paling aman?',
      o: ['Langsung transfer sebelum stoknya habis', 'Tolak, lalu beli lewat marketplace atau toko resmi', 'Minta foto barangnya dulu, lalu transfer', 'Transfer setengah dulu sebagai uang muka'], a: 1 },
    { tag: 'File jebakan', konteks: null, q: 'Teman sekelas yang jarang chat tiba-tiba mengirim file "Undangan_Ultah.apk". Apa yang sebaiknya kamu lakukan?',
      o: ['Jangan dibuka, lalu tanya temanmu lewat jalur lain apakah dia benar mengirimnya', 'Buka saja karena dari teman sendiri', 'Teruskan ke grup kelas supaya semua tahu', 'Unduh dulu, nanti dihapus kalau aneh'], a: 0 },
    { tag: 'Link palsu', konteks: { dari: 'SMS masuk', isi: '"Akun bank Anda diblokir. Login di bnk-verifikasi.xyz untuk membuka."' }, q: 'Ciri yang paling mencurigakan adalah...',
      o: ['Pesannya memakai bahasa formal', 'Pesannya dikirim lewat SMS', 'Pesannya menyebut kata "bank"', 'Alamat situsnya bukan situs resmi bank'], a: 3 },
    { tag: 'Kode OTP', konteks: { dari: 'SMS masuk dari nomor tak dikenal', isi: '"Kak, tadi ada kode 6 digit salah kirim ke nomor kakak. Tolong kirim balik ke saya ya, penting banget."' }, q: 'Apa langkah paling aman?',
      o: ['Kirim saja, kasihan kalau penting', 'Kirim setengah kodenya dulu', 'Jangan kirim, abaikan, dan blokir nomornya', 'Tanya dulu itu kode untuk apa, lalu kirim'], a: 2 },
    { tag: 'Ngaku kenal', konteks: null, q: 'Nomor baru mengaku om kamu, bilang HP-nya hilang, lalu minta pulsa Rp100 ribu. Tanda bahaya utamanya adalah...',
      o: ['Om kamu jarang chat', 'Pulsanya terlalu sedikit', 'Chatnya memakai bahasa sopan', 'Nomor baru mengaku kenal lalu langsung minta uang'], a: 3 },
    { tag: 'Ngaku kenal', konteks: null, q: 'Ada yang menelepon dengan suara mirip kakakmu dan minta transfer mendadak. Cara memastikan yang paling tepat adalah...',
      o: ['Menelepon balik ke nomor lama kakakmu atau bertanya ke keluarga', 'Menanyakan nama hewan peliharaan kalian', 'Percaya saja karena suaranya mirip', 'Meminta dia mengirim foto KTP'], a: 0 },
    { tag: 'Sudah kena', konteks: null, q: 'Kamu baru sadar sudah transfer ke penjual palsu. Apa yang harus dilakukan pertama kali?',
      o: ['Menunggu beberapa hari, siapa tahu barangnya datang', 'Berhenti mengirim uang atau kode apa pun, lalu simpan semua bukti', 'Menghapus chat supaya tidak malu', 'Membalas penipu dengan marah-marah'], a: 1 },
    { tag: 'Cara lapor', konteks: null, q: 'Ke mana sebaiknya kamu melapor penipuan transfer uang online?',
      o: ['Ke kolom komentar akun penipu', 'Cukup ke grup kelas', 'Ke bank kamu dan Indonesia Anti-Scam Centre (iasc.ojk.go.id)', 'Tidak perlu lapor kalau jumlahnya kecil'], a: 2 }
  ],

  /* Empat kasus. Pesan chat: k = 'them' | 'me' | 'note' (catatan Dito) */
  kasus: [
    {
      id: 1, no: '#01', vo: { cerita: 's07', latihan: 's08', kuis: ['s09', 's10', 's11'], baris: ['penjual-01', 'nara-01', 'penjual-02', 'dito-01', 'penjual-03', 'dito-02'] }, judul: 'Belanja online murah', menit: 5, label: 'NARASI',
      narasi: 'Pulang sekolah, Nara lagi scroll Instagram. Tiba-tiba ada DM dari olshop sneakers. Yuk, kita ikuti!',
      kontak: { nama: 'sneakers.ori.sale', sub: 'Akun baru, 3 hari lalu', ikon: 'toko' },
      chat: [
        { k: 'them', text: 'Halo kak! Sneakers original lagi diskon 85%, dari Rp1,4 juta jadi Rp199 ribu aja' },
        { k: 'me', text: 'Hah serius? Ukuran 39 masih ada?' },
        { k: 'them', text: 'Ada kak! Tapi transfer langsung ke rekening pribadi admin ya, jangan lewat marketplace biar nggak kena potongan' },
        { k: 'note', text: 'Diskon 85% untuk barang original itu nggak masuk akal. Terus kenapa harus keluar dari marketplace?' },
        { k: 'them', text: 'Cepet ya kak, stok tinggal 2. Kalau 10 menit belum transfer, aku kasih ke yang lain' },
        { k: 'note', text: 'Didesak buru-buru itu taktik penipu. Ayo kita periksa tanda bahayanya!' }
      ],
      bukti: {
        urut: ['akun', 'harga', 'rek', 'desak'],
        nama: { akun: 'Akun baru dibuat', harga: 'Harga nggak masuk akal', rek: 'Bayar di luar marketplace', desak: 'Didesak waktu' },
        jelas: {
          akun: 'Toko asli punya riwayat panjang dan ulasan. Akun 3 hari belum bisa dipercaya.',
          harga: 'Diskon 85% untuk barang original hampir pasti palsu atau umpan.',
          rek: 'Di luar marketplace uangmu tidak dilindungi, dan rekening pribadi sulit dilacak.',
          desak: 'Penipu sengaja bikin panik supaya kamu tidak sempat berpikir.'
        },
        pesan: [
          { id: 'harga', me: false, text: 'Halo kak! Sneakers original lagi diskon 85%, dari Rp1,4 juta jadi Rp199 ribu aja' },
          { id: 'aman', me: true, text: 'Hah serius? Ukuran 39 masih ada?' },
          { id: 'rek', me: false, text: 'Ada kak! Tapi transfer langsung ke rekening pribadi admin ya, jangan lewat marketplace' },
          { id: 'desak', me: false, text: 'Cepet ya kak, stok tinggal 2. Kalau 10 menit belum transfer, aku kasih ke yang lain' }
        ]
      },
      kuis: [
        { q: 'Kenapa Nara sebaiknya tidak transfer ke rekening pribadi admin?', o: ['Karena transfer bank biayanya lebih mahal', 'Karena uangnya tidak dilindungi kalau barang tidak dikirim', 'Karena adminnya belum membalas chat'], a: 1,
          e: 'Bayar lewat fitur marketplace. Kalau barang tidak datang, uangmu bisa dikembalikan. Transfer ke rekening pribadi tidak punya perlindungan itu.' },
        { q: 'Sneakers original didiskon 85%. Sikap paling tepat adalah...', o: ['Bandingkan dengan harga di toko resmi, lalu curigai kalau terlalu jauh', 'Langsung beli sebelum kehabisan', 'Beli dua sekaligus mumpung murah'], a: 0,
          e: 'Harga jauh di bawah pasaran adalah umpan paling umum. Selalu bandingkan dengan harga di toko resmi.' },
        { q: 'Penjual minta bayar di luar marketplace. Apa yang sebaiknya kamu lakukan?', o: ['Ikuti saja supaya lebih murah', 'Transfer dulu, lalu lapor ke CS marketplace', 'Tetap bayar lewat marketplace. Kalau penjual menolak, batalkan'], a: 2,
          e: 'Perlindungan pembeli hanya berlaku kalau kamu membayar lewat sistem marketplace.' }
      ],
      selesai: 'Kamu berhasil membongkar modus olshop palsu.'
    },
    {
      id: 2, no: '#02', vo: { cerita: 's13', latihan: 's14', kuis: ['s15', 's16', 's17'], baris: ['kurir-01', 'nara-01', 'kurir-02', 'dito-01', 'kurir-03', 'dito-02'] }, judul: 'Link & file jebakan', menit: 5, label: 'NARASI',
      narasi: 'Nara dapat chat dari nomor yang mengaku kurir paket. Padahal Nara nggak pesan apa-apa. Hmm…',
      kontak: { nama: 'Kurir Paket', sub: '+62 813-xxxx, nomor tak dikenal', ikon: 'paket' },
      chat: [
        { k: 'them', text: 'Selamat siang kak, paket kakak tertahan di gudang. Cek foto resinya di sini ya: Resi_Paket.apk' },
        { k: 'me', text: 'Paket apa ya? Aku lagi nggak pesan apa-apa' },
        { k: 'them', text: 'Buka aja kak filenya. Nanti ada kode 6 digit masuk SMS, kirim ke saya buat konfirmasi' },
        { k: 'note', text: 'Foto resi kok bentuknya .apk? File .apk itu aplikasi, bisa diam-diam mencuri isi HP.' },
        { k: 'them', text: 'Cepat ya kak, kalau 30 menit nggak ada konfirmasi, paket dikembalikan dan kena denda' },
        { k: 'note', text: 'Kode 6 digit itu OTP. Siapa pun yang minta OTP-mu sedang mencoba membobol akunmu!' }
      ],
      bukti: {
        urut: ['akun', 'harga', 'rek', 'desak'],
        nama: { akun: 'Nomor tak dikenal', harga: 'File .apk mencurigakan', rek: 'Minta kode OTP', desak: 'Ancaman denda & waktu' },
        jelas: {
          akun: 'Kurir asli biasanya memakai aplikasi resmi, bukan nomor pribadi acak.',
          harga: 'Foto resi seharusnya gambar. File .apk adalah aplikasi yang bisa mencuri data HP-mu.',
          rek: 'OTP itu kunci akunmu. Jangan pernah kirim ke siapa pun, termasuk yang mengaku petugas.',
          desak: 'Ancaman denda dan batas waktu dibuat supaya kamu panik.'
        },
        pesan: [
          { id: 'harga', me: false, text: 'Selamat siang kak, paket kakak tertahan di gudang. Cek foto resinya di sini ya: Resi_Paket.apk' },
          { id: 'aman', me: true, text: 'Paket apa ya? Aku lagi nggak pesan apa-apa' },
          { id: 'rek', me: false, text: 'Buka aja kak filenya. Nanti ada kode 6 digit masuk SMS, kirim ke saya buat konfirmasi' },
          { id: 'desak', me: false, text: 'Cepat ya kak, kalau 30 menit nggak ada konfirmasi, paket dikembalikan dan kena denda' }
        ]
      },
      kuis: [
        { q: 'Apa yang sebaiknya Nara lakukan dengan file Resi_Paket.apk?', o: ['Buka saja, siapa tahu memang paketnya', 'Jangan dibuka, hapus chatnya, lalu blokir dan laporkan nomornya', 'Teruskan ke teman untuk dicek dulu'], a: 1,
          e: 'File .apk dari nomor asing bisa memasang aplikasi jahat yang membaca SMS, termasuk OTP. Cek paket hanya lewat aplikasi resmi kurir.' },
        { q: 'File mana yang paling berbahaya kalau dikirim orang asing lewat chat?', o: ['Foto berformat .jpg', 'File berformat .apk', 'Stiker WhatsApp'], a: 1,
          e: 'File .apk adalah pemasang aplikasi Android. Aplikasi jahat bisa membaca SMS, termasuk kode OTP.' },
        { q: 'Ada yang minta kode OTP untuk "konfirmasi paket". Jawaban yang tepat?', o: ['Jangan pernah berikan OTP ke siapa pun', 'Kirim saja, cuma 6 angka', 'Kirim kalau orangnya sopan'], a: 0,
          e: 'OTP adalah kunci rahasia akunmu. Kurir, bank, dan marketplace tidak pernah meminta OTP.' }
      ],
      selesai: 'Kamu berhasil membongkar modus file .apk dan pencurian OTP.'
    },
    {
      id: 3, no: '#03', vo: { cerita: 's19', latihan: 's22', kuis: ['s23', 's24', 's25'], baris: ['rani-01', 'nara-01', 'rani-02', 'dito-01', 'rani-03', 'dito-02'] }, judul: 'Ngaku-ngaku orang dikenal', menit: 5, label: 'NARASI', telepon: true,
      narasi: 'Malam-malam, ada chat dari nomor baru. Katanya sih, ini Kak Rani, kakak sepupu Nara.',
      kontak: { nama: 'Kak Rani (nomor baru)', sub: 'Belum tersimpan di kontak', ikon: 'orang' },
      chat: [
        { k: 'them', text: 'Dek, ini Kak Rani. Ganti nomor ya, HP kakak rusak' },
        { k: 'me', text: 'Oh Kak Rani? Ada apa kak?' },
        { k: 'them', text: 'Kakak lagi butuh pinjam 500 ribu buat bayar kos. Transfer ke rekening teman kakak ya, a.n. Dimas. Nanti sore kakak ganti' },
        { k: 'note', text: 'Kok pinjam uang tapi rekeningnya atas nama orang lain? Dan kenapa tidak telepon saja?' },
        { k: 'them', text: 'Jangan bilang Mama ya dek, kakak malu. Cepetan ya, ditunggu ibu kos' },
        { k: 'note', text: 'Minta dirahasiakan dan didesak? Cek dulu lewat nomor lama Kak Rani atau tanya keluarga.' }
      ],
      telp: {
        nama: 'Kak Rani (nomor baru)', nomor: '+62 857-xxxx-xxxx', inisial: 'KR',
        bisik: 'Ada telepon dari nomor yang mengaku Kak Rani. Coba angkat, lalu dengarkan baik-baik.',
        bisikTolak: 'Menolak telepon dari nomor asing itu langkah aman! Tapi untuk latihan ini, coba angkat dulu ya.',
        kalimat: [
          { text: '"Halo dek, ini Kak Rani. Suara kakak serak, lagi flu."', audio: 's21-rani-01' },
          { text: '"Dek, kakak butuh transfer 500 ribu sekarang. Nanti sore kakak ganti."', audio: 's21-rani-02' },
          { text: '"Jangan bilang Mama ya. Cepetan, dek!"', audio: 's21-rani-03' }
        ],
        pilihan: ['Iya kak, aku transfer sekarang.', 'Kak, aku telepon balik ke nomor lama kakak dulu, ya.', 'Suaranya kok beda? Ya udah deh, aku kirim.'],
        benar: 1,
        ok: 'Tepat! Memastikan lewat nomor lama yang kamu kenal adalah cara paling aman.',
        no: 'Hati-hati! Suara bisa ditiru, bahkan pakai AI. Pastikan dulu lewat nomor lama Kak Rani.'
      },
      bukti: {
        urut: ['akun', 'harga', 'rek', 'desak'],
        nama: { akun: 'Nomor baru ngaku kenal', harga: 'Tiba-tiba pinjam uang', rek: 'Rekening atas nama lain', desak: 'Minta dirahasiakan' },
        jelas: {
          akun: 'Penipu sering mengaku ganti nomor supaya kamu tidak bisa mengecek.',
          harga: 'Permintaan uang mendadak lewat chat perlu dipastikan dulu lewat telepon.',
          rek: 'Kalau benar kakakmu, kenapa uangnya ke rekening orang lain?',
          desak: 'Penipu minta dirahasiakan supaya kamu tidak bertanya ke orang lain.'
        },
        pesan: [
          { id: 'harga', me: false, text: 'Kakak lagi butuh pinjam 500 ribu buat bayar kos.' },
          { id: 'aman', me: true, text: 'Oh Kak Rani? Ada apa kak?' },
          { id: 'rek', me: false, text: 'Transfer ke rekening teman kakak ya, a.n. Dimas. Nanti sore kakak ganti' },
          { id: 'desak', me: false, text: 'Jangan bilang Mama ya dek, kakak malu. Cepetan ya, ditunggu ibu kos' }
        ]
      },
      kuis: [
        { q: 'Cara paling aman memastikan itu benar Kak Rani adalah...', o: ['Tanya hal pribadi lewat chat yang sama', 'Telepon nomor lama Kak Rani atau tanya keluarga langsung', 'Transfer sedikit dulu untuk mengetes'], a: 1,
          e: 'Penipu bisa menjawab pertanyaan pribadi dari info di medsos. Konfirmasi lewat jalur lain yang sudah kamu kenal, seperti nomor lama atau keluarga.' },
        { q: 'Kenapa penipu minta Nara merahasiakan dari Mama?', o: ['Karena dia malu', 'Supaya Mama tidak ikut khawatir', 'Supaya Nara tidak sempat mengecek ke orang lain'], a: 2,
          e: 'Penipu ingin korbannya sendirian. Cerita ke orang terdekat adalah cara paling ampuh untuk membongkarnya.' },
        { q: 'Ternyata Kak Rani asli tidak ganti nomor. Apa yang dilakukan ke nomor penipu?', o: ['Blokir, laporkan, dan kabari keluarga supaya tidak ikut tertipu', 'Balas dengan marah-marah', 'Diamkan saja'], a: 0,
          e: 'Memblokir dan melapor melindungi kamu dan orang lain. Kabari keluarga karena penipu bisa menghubungi mereka juga.' }
      ],
      selesai: 'Kamu berhasil membongkar penipu yang ngaku-ngaku kakak.'
    },
    {
      id: 4, no: '#04', vo: { cerita: 's27', latihan: 's28', kuis: ['s29', 's30', 's31'], baris: ['nara-01', 'dito-01', 'nara-02', 'dito-02', 'dito-03', 'dito-04'] }, judul: 'Sudah kena, terus gimana?', menit: 4, label: 'PENGANDAIAN',
      narasi: 'Bayangkan kalau waktu itu Nara sudah terlanjur transfer ke olshop sneakers. Apa yang harus dilakukan?',
      kontak: { nama: 'Dito', sub: 'Detektif andalanmu', ikon: 'dito' },
      chat: [
        { k: 'me', text: 'Dito... aku udah transfer 199 ribu ke olshop sneakers itu. Barangnya nggak datang, akunnya juga hilang' },
        { k: 'them', text: 'Tenang dulu, Nara. Kamu bukan satu-satunya, penipu memang licik.' },
        { k: 'me', text: 'Terus aku harus gimana? Malu mau cerita ke Mama' },
        { k: 'them', text: 'Justru cerita ke orang tua itu penting. Makin cepat bertindak, makin besar peluang uangnya bisa diselamatkan.' },
        { k: 'note', text: 'Menurut OJK, sebagian besar korban baru melapor lebih dari 12 jam setelah kejadian. Padahal tiap jam berharga!' },
        { k: 'them', text: 'Yuk, kita susun langkah daruratnya bareng-bareng.' }
      ],
      langkah: [
        { t: 'Berhenti transfer dan jangan kirim OTP', pendek: 'Berhenti transfer, jangan kirim OTP', why: 'Hentikan kerugian dulu sebelum hal lain.' },
        { t: 'Simpan bukti: screenshot chat, rekening, bukti transfer', pendek: 'Simpan bukti', why: 'Bukti dibutuhkan bank dan polisi. Simpan sebelum akun penipu hilang.' },
        { t: 'Cerita ke orang tua atau guru', pendek: 'Cerita ke orang tua atau guru', why: 'Orang dewasa bisa membantu menghubungi bank dan melapor.' },
        { t: 'Hubungi bank untuk blokir rekening tujuan', pendek: 'Hubungi bank', why: 'Makin cepat, makin besar peluang uangnya bisa ditahan.' },
        { t: 'Lapor ke iasc.ojk.go.id atau patrolisiber.id', pendek: 'Lapor ke IASC OJK / Patroli Siber', why: 'Laporan membantu menindak penipu dan melindungi korban lain.' }
      ],
      acak: [3, 0, 4, 2, 1],
      kuis: [
        { q: 'Nara mau melaporkan penipuan transfer ini. Ke mana tempat yang tepat?', o: ['Komentar di akun olshop penipu itu', 'Bank Nara dan Indonesia Anti-Scam Centre (iasc.ojk.go.id)', 'Cukup cerita di grup kelas'], a: 1,
          e: 'Bank bisa memblokir rekening tujuan, dan IASC OJK menangani laporan penipuan keuangan. Kamu juga bisa menelepon Kontak OJK 157.' },
        { q: 'Bukti apa yang perlu disimpan setelah tertipu?', o: ['Tidak perlu, sudah terlanjur', 'Screenshot chat, nomor rekening tujuan, dan bukti transfer', 'Cukup nama akun penjualnya'], a: 1,
          e: 'Bank dan polisi butuh bukti lengkap. Simpan sebelum akun penipu menghilang.' },
        { q: 'Kenapa harus cepat menghubungi bank?', o: ['Supaya rekening penipu segera diblokir dan uang berpeluang ditahan', 'Karena bank pasti mengganti uangmu', 'Supaya dapat hadiah dari bank'], a: 0,
          e: 'Makin cepat dilaporkan, makin besar peluang dana bisa ditahan sebelum dipindahkan penipu.' }
      ],
      selesai: 'Kamu sudah tahu langkah darurat kalau terlanjur kena.'
    }
  ],

  /* Pusat lapor (S36) */
  lapor: [
    { ikon: 'bank', judul: 'Bank kamu', isi: 'Telepon call center di aplikasi bank atau di balik kartu ATM. Minta rekening tujuan diblokir.', catatan: 'Nomor resmi ada di aplikasi bank atau kartu ATM' },
    { ikon: 'tameng', judul: 'Indonesia Anti-Scam Centre (OJK)', isi: 'Tempat lapor penipuan transaksi keuangan online.', tombol: 'Buka iasc.ojk.go.id', url: 'https://iasc.ojk.go.id' },
    { ikon: 'telepon', judul: 'Kontak OJK 157', isi: 'Telepon untuk tanya atau lapor masalah keuangan.', tombol: 'Telepon 157', url: 'tel:157' },
    { ikon: 'globe', judul: 'Patroli Siber Polri', isi: 'Lapor penipuan dan kejahatan siber lainnya.', tombol: 'Buka patrolisiber.id', url: 'https://patrolisiber.id' }
  ],
  template: 'Saya ingin melaporkan penipuan online. Pada tanggal [tanggal], saya mentransfer [jumlah] ke rekening [nama bank, nomor rekening, nama pemilik] untuk membeli [barang] dari akun [nama akun]. Barang tidak dikirim dan akun tidak bisa dihubungi. Bukti terlampir.',

  /* Panduan & tanya jawab (S38) */
  faq: [
    { t: 'main', q: 'Bagaimana cara bermainnya?', a: 'Setiap kasus punya 3 bagian: baca cerita lewat chat, cari tanda bahaya di latihan, lalu jawab 3 soal kuis. Setelah 4 kasus selesai, kerjakan tes akhir untuk dapat lencana.' },
    { t: 'main', q: 'Apa arti tanda di beranda?', a: 'Setiap kasus diberi tanda supaya kamu tahu posisinya.', legend: true },
    { t: 'main', q: 'Apakah kasus harus dikerjakan berurutan?', a: 'Tidak. Kasus #01 sampai #04 boleh dibuka dengan urutan bebas. Hanya tes akhir yang terkunci sampai keempat kasus selesai.' },
    { t: 'latihan', q: 'Bagaimana cara mengerjakan latihan?', a: 'Ketuk bagian chat yang bergaris putus-putus kalau menurutmu mencurigakan. Bukti yang benar akan masuk ke papan bukti. Di Kasus #04, ketuk langkah darurat sesuai urutan.' },
    { t: 'kuis', q: 'Kalau jawaban kuis salah bagaimana?', a: 'Tidak apa-apa! Dito akan menjelaskan jawaban yang benar, dan kamu bisa mencoba lagi. Progres kasus tetap tersimpan.' },
    { t: 'kuis', q: 'Kenapa ada tes awal dan tes akhir?', a: 'Supaya kamu bisa melihat seberapa jauh kemampuanmu naik setelah belajar. Hasilnya muncul di halaman Hasil penyelidikan.' },
    { t: 'lain', q: 'Apakah progresku tersimpan?', a: 'Ya, tersimpan otomatis di perangkat ini. Jangan hapus data browser supaya progresmu tidak hilang.' },
    { t: 'lain', q: 'Bagaimana mengatur suara dan ukuran teks?', a: 'Buka Menu di kanan atas beranda, lalu atur efek suara, narasi, dan ukuran teks.' }
  ]
};

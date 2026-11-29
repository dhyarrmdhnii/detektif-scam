/**
 * Detektif Scam – penerima data penelitian.
 * Setiap peserta = 1 baris (kolom "id"). Baris diperbarui setiap kali peserta
 * menyelesaikan tes awal, satu kasus, atau tes akhir.
 *
 * Cara pasang (sekali saja):
 * 1. Buat Google Sheet baru di akun kelompok, beri nama "Data Detektif Scam".
 * 2. Menu Ekstensi > Apps Script. Hapus isi Code.gs, tempel seluruh file ini, simpan.
 * 3. Klik Terapkan (Deploy) > Deployment baru > pilih jenis "Aplikasi web".
 *    - Jalankan sebagai: Saya
 *    - Yang memiliki akses: Siapa saja
 * 4. Klik Terapkan, izinkan akses, lalu salin "URL aplikasi web" (berakhiran /exec).
 * 5. Tempel URL itu ke js/data.js bagian endpointData, lalu unggah ulang website.
 */
const SHEET = 'Data';
const KOLOM = ['id', 'pertama_masuk', 'terakhir_update', 'tahap_terakhir', 'nama', 'jenjang', 'kelas', 'setuju',
  'tes_awal', 'tes_akhir', 'kenaikan', 'kasus_selesai',
  'kuis_k1', 'kuis_k2', 'kuis_k3', 'kuis_k4', 'bukti_k1', 'bukti_k2', 'bukti_k3', 'bukti_k4',
  'telepon_k3', 'salah_urut_k4', 'jawaban_awal', 'jawaban_akhir', 'mulai', 'durasi_menit', 'perangkat'];

function lembar_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) sh = ss.insertSheet(SHEET);
  if (sh.getLastRow() === 0) { sh.appendRow(KOLOM); sh.setFrozenRows(1); sh.getRange(1, 1, 1, KOLOM.length).setFontWeight('bold'); }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d.id) return keluar_({ ok: false, error: 'tanpa id' });
    const sh = lembar_();
    const ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(r => r[0]) : [];
    const idx = ids.indexOf(d.id);
    const now = new Date();
    const lama = idx >= 0 ? sh.getRange(idx + 2, 1, 1, KOLOM.length).getValues()[0] : null;
    const baris = KOLOM.map((k, i) => {
      if (k === 'pertama_masuk') return lama ? lama[i] : now;
      if (k === 'terakhir_update') return now;
      if (k === 'tahap_terakhir') return d.tahap || '';
      const v = d[k];
      return v === undefined || v === '' ? (lama ? lama[i] : '') : v;
    });
    if (idx >= 0) sh.getRange(idx + 2, 1, 1, KOLOM.length).setValues([baris]);
    else sh.appendRow(baris);
    return keluar_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return keluar_({ ok: true, pesan: 'Penerima data Detektif Scam aktif.' }); }

function keluar_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

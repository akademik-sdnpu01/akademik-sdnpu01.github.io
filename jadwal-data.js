/* Jadwal pelajaran 2026/2027 (dari file JADWAL PELAJARAN SDN PU01 26-27). Dipakai bila jadwal belum disimpan dari Admin.
   sel[hari][rombel] = kode mapel untuk jam ke-2 sampai ke-9 (urut). Jam ke-1 = kegiatan pagi. */
const JADWAL_BAWAAN = {"tahun":"2026/2027","jam":[{"ke":1,"mulai":"06.30","selesai":"07.05","jenis":"pagi"},{"ke":2,"mulai":"07.05","selesai":"07.40","jenis":"jp"},{"ke":3,"mulai":"07.40","selesai":"08.15","jenis":"jp"},{"ke":4,"mulai":"08.15","selesai":"08.50","jenis":"jp"},{"ke":0,"mulai":"08.50","selesai":"09.25","jenis":"istirahat"},{"ke":5,"mulai":"09.25","selesai":"10.00","jenis":"jp"},{"ke":6,"mulai":"10.00","selesai":"10.35","jenis":"jp"},{"ke":7,"mulai":"10.35","selesai":"11.10","jenis":"jp"},{"ke":8,"mulai":"11.10","selesai":"11.45","jenis":"jp"},{"ke":9,"mulai":"11.45","selesai":"12.20","jenis":"jp"}],"pagi":{"Senin":"Upacara Bendera","Selasa":"Pembiasaan Pagi dan Literasi","Rabu":"Senam Bersama","Kamis":"Pembiasaan Pagi","Jumat":"Pengajian dan Tahlil"},"rombel":["I-A","I-B","II-A","II-B","III-A","III-B","III-C","III-D","IV-A","IV-B","V-A","V-B","V-C","V-D","VI-A","VI-B"],"mapel":[{"kode":"PA","nama":"Pendidikan Agama dan Budi Pekerti","jenis":"mapel","warna":"#00B050"},{"kode":"PP","nama":"Pendidikan Pancasila","jenis":"mapel","warna":"#D9D9D9"},{"kode":"BIN","nama":"Bahasa Indonesia","jenis":"mapel","warna":"#FFFF00"},{"kode":"MTK","nama":"Matematika","jenis":"mapel","warna":"#5B89DB"},{"kode":"IPAS","nama":"Ilmu Pengetahuan Alam dan Sosial","jenis":"mapel","warna":"#92D050"},{"kode":"PJOK","nama":"Pendidikan Jasmani, Olahraga dan Kesehatan","jenis":"mapel","warna":"#00B0F0"},{"kode":"SR","nama":"Seni Rupa","jenis":"mapel","warna":"#F6A0BD"},{"kode":"BIG","nama":"Bahasa Inggris","jenis":"mapel","warna":"#AD85D5"},{"kode":"PLBJ","nama":"Pendidikan Lingkungan dan Budaya Jakarta","jenis":"mapel","warna":"#FFC000"},{"kode":"KKA","nama":"Koding dan Kecerdasan Artifisial (Pilihan)","jenis":"mapel","warna":"#71EBBF"},{"kode":"KO","nama":"Kokurikuler","jenis":"mapel","warna":"#FF3F3F"},{"kode":"PRM","nama":"Pramuka","jenis":"lain","warna":"#C69962"},{"kode":"PLG","nama":"Pulang","jenis":"lain"}],"wali":{"I-A":"Khairani Syahril, S.Pd.Gr.","I-B":"Marsiti, S.Pd.","II-A":"Nursari Hasanah, S.Pd.","II-B":"Fatiasa Telaumbanua, M.Th.","III-A":"Iis Dianti, S.Pd.","III-B":"Iis Dianti, S.Pd.","III-C":"Riska Ariyani, S.Pd.","III-D":"Riska Ariyani, S.Pd.","IV-A":"Indah Sari, S.Pd.","IV-B":"Haryono, S.Pd.","V-A":"Marisa Astri Setiyani, S.Pd.","V-B":"Aliza Yulinda, S.Pd.","V-C":"Dinda Lailatul Hannum, S.Pd.","V-D":"Vinna Tanjung Sari, S.Pd.","VI-A":"Hervi Budi Rohmayanti, S.Pd.","VI-B":"Septian Dicky Pratama, M.Pd."},"guruMapel":[{"kode":"PA","tingkat":[1,2,3],"guru":"Arief Khairul Adnan, S.Pd.I."},{"kode":"PA","tingkat":[4,5,6],"guru":"Muhammad Alauddin, S.Pd.I."},{"kode":"PJOK","tingkat":[1,2,3,4,5,6],"guru":"Mardianto Hutagalung, S.Pd."}],"sel":{"Senin":{"I-A":["PP","PP","PP","PP","BIN","BIN","PLG","PLG"],"I-B":["PP","PP","PP","PP","BIN","BIN","PLG","PLG"],"II-A":["PJOK","PJOK","PJOK","PP","PP","BIN","PLG","PLG"],"II-B":["PJOK","PJOK","PJOK","PP","PP","BIN","PLG","PLG"],"III-A":["PA","PA","PA","MTK","MTK","IPAS","IPAS","PLG"],"III-B":["MTK","MTK","IPAS","PA","PA","PA","IPAS","PLG"],"III-C":["PP","PP","BIN","BIN","IPAS","IPAS","IPAS","PLG"],"III-D":["IPAS","IPAS","IPAS","PP","PP","BIN","BIN","PLG"],"IV-A":["BIN","BIN","BIN","IPAS","IPAS","IPAS","PP","PP"],"IV-B":["PP","PP","KO","BIN","BIN","BIN","IPAS","IPAS"],"V-A":["BIN","BIN","BIN","PJOK","PJOK","PJOK","PP","PP"],"V-B":["BIN","BIN","BIN","PJOK","PJOK","PJOK","PP","PP"],"V-C":["BIN","BIN","BIN","PP","PP","PA","PA","PA"],"V-D":["PA","PA","PA","BIN","BIN","BIN","PP","PP"],"VI-A":["PP","PP","BIN","BIN","BIN","IPAS","IPAS","IPAS"],"VI-B":["PP","PP","BIN","BIN","BIN","IPAS","IPAS","IPAS"]},"Selasa":{"I-A":["PA","PA","PA","MTK","MTK","MTK","PLG","PLG"],"I-B":["MTK","MTK","MTK","PA","PA","PA","PLG","PLG"],"II-A":["PP","PP","BIN","BIN","MTK","MTK","PLG","PLG"],"II-B":["PP","PP","BIN","BIN","MTK","MTK","PLG","PLG"],"III-A":["BIN","BIN","IPAS","MTK","MTK","PP","PP","PLG"],"III-B":["MTK","MTK","IPAS","BIN","BIN","PP","PP","PLG"],"III-C":["PJOK","PJOK","PJOK","SR","SR","SR","MTK","PLG"],"III-D":["PJOK","PJOK","PJOK","MTK","SR","SR","SR","PLG"],"IV-A":["MTK","MTK","MTK","PJOK","PJOK","PJOK","PLBJ","PLBJ"],"IV-B":["MTK","MTK","MTK","PJOK","PJOK","PJOK","PLBJ","PLBJ"],"V-A":["MTK","MTK","MTK","IPAS","IPAS","PA","PA","PA"],"V-B":["PA","PA","PA","MTK","MTK","MTK","IPAS","IPAS"],"V-C":["MTK","MTK","PLBJ","PLBJ","IPAS","IPAS","KKA","KKA"],"V-D":["MTK","MTK","PLBJ","PLBJ","IPAS","IPAS","KKA","KKA"],"VI-A":["PLBJ","PLBJ","MTK","MTK","MTK","IPAS","IPAS","KO"],"VI-B":["MTK","MTK","MTK","PLBJ","PLBJ","IPAS","IPAS","KO"]},"Rabu":{"I-A":["PJOK","PJOK","PJOK","BIN","BIN","BIN","PLG","PLG"],"I-B":["PJOK","PJOK","PJOK","BIN","BIN","BIN","PLG","PLG"],"II-A":["PA","PA","PA","MTK","MTK","MTK","PLG","PLG"],"II-B":["MTK","MTK","MTK","PA","PA","PA","PLG","PLG"],"III-A":["IPAS","IPAS","BIN","BIN","BIN","BIN","MTK","PLG"],"III-B":["IPAS","IPAS","BIN","BIN","BIN","BIN","MTK","PLG"],"III-C":["PP","PP","BIN","BIN","MTK","MTK","IPAS","PLG"],"III-D":["MTK","MTK","IPAS","PP","PP","BIN","BIN","PLG"],"IV-A":["BIN","BIN","BIN","PP","PP","PA","PA","PA"],"IV-B":["PA","PA","PA","PP","PP","BIN","BIN","BIN"],"V-A":["MTK","MTK","KKA","KKA","IPAS","BIN","BIN","BIN"],"V-B":["MTK","MTK","KKA","KKA","IPAS","BIN","BIN","BIN"],"V-C":["BIG","BIG","IPAS","IPAS","IPAS","BIN","BIN","BIN"],"V-D":["BIG","BIG","IPAS","IPAS","IPAS","BIN","BIN","BIN"],"VI-A":["MTK","MTK","BIN","PJOK","PJOK","PJOK","BIN","BIN"],"VI-B":["MTK","MTK","BIN","PJOK","PJOK","PJOK","BIN","BIN"]},"Kamis":{"I-A":["SR","SR","MTK","MTK","PRM","PRM","PLG","PLG"],"I-B":["SR","SR","MTK","MTK","PRM","PRM","PLG","PLG"],"II-A":["BIN","BIN","BIN","KO","PRM","PRM","PLG","PLG"],"II-B":["BIN","BIN","BIN","KO","PRM","PRM","PLG","PLG"],"III-A":["PJOK","PJOK","PJOK","PP","PRM","PRM","PLG","PLG"],"III-B":["PJOK","PJOK","PJOK","PP","PRM","PRM","PLG","PLG"],"III-C":["PA","PA","PA","MTK","PRM","PRM","PLG","PLG"],"III-D":["MTK","MTK","BIN","BIN","PRM","PRM","PLG","PLG"],"IV-A":["MTK","MTK","KO","BIG","BIG","KO","PRM","PRM"],"IV-B":["MTK","MTK","BIG","BIG","IPAS","KO","PRM","PRM"],"V-A":["BIG","BIG","IPAS","IPAS","PP","PP","PRM","PRM"],"V-B":["BIG","BIG","IPAS","IPAS","PP","PP","PRM","PRM"],"V-C":["MTK","MTK","MTK","SR","SR","SR","PRM","PRM"],"V-D":["MTK","MTK","MTK","SR","SR","SR","PRM","PRM"],"VI-A":["SR","SR","SR","PA","PA","PA","PRM","PRM"],"VI-B":["PA","PA","PA","SR","SR","SR","PRM","PRM"]},"Jumat":{"I-A":["PLBJ","PLBJ","PLBJ","BIN","BIN","PLG","PLG","PLG"],"I-B":["PLBJ","PLBJ","PLBJ","BIN","BIN","PLG","PLG","PLG"],"II-A":["PLBJ","PLBJ","SR","SR","SR","PLG","PLG","PLG"],"II-B":["PLBJ","PLBJ","SR","SR","SR","PLG","PLG","PLG"],"III-A":["PLBJ","PLBJ","SR","SR","BIG","BIG","PLG","PLG"],"III-B":["PLBJ","PLBJ","SR","SR","BIG","BIG","PLG","PLG"],"III-C":["PLBJ","PLBJ","BIG","BIG","MTK","MTK","PLG","PLG"],"III-D":["PA","PA","PA","PLBJ","BIG","BIG","PLG","PLG"],"IV-A":["IPAS","IPAS","SR","SR","SR","KO","PLG","PLG"],"IV-B":["IPAS","IPAS","SR","SR","SR","KO","PLG","PLG"],"V-A":["PLBJ","PLBJ","SR","SR","SR","KO","PLG","PLG"],"V-B":["PLBJ","PLBJ","SR","SR","SR","KO","PLG","PLG"],"V-C":["PJOK","PJOK","PJOK","PP","PP","KO","PLG","PLG"],"V-D":["PJOK","PJOK","PJOK","PP","PP","KO","PLG","PLG"],"VI-A":["PP","PP","BIG","BIG","KKA","KKA","PLG","PLG"],"VI-B":["PP","PP","BIG","BIG","KKA","KKA","PLG","PLG"]}},"paralel":[{"kode":"PA","label":"Kristen","guru":"Fatiasa Telaumbanua, M.Th."}]};

/* ---------- Dipakai bersama oleh Admin, Jadwal, dan Download Jadwal ----------
   Wali kelas dan guru mapel di jadwal mengikuti kolom Jabatan di Data Guru. */
const RM_ = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6 };
function tingkatDari(t) {
  const s = String(t || ""), ang = "(IV|VI|V|I{1,3})";
  const r = new RegExp("\\b" + ang + "\\s*[-\u2013]\\s*" + ang + "\\b").exec(s);
  if (r) { const a = []; for (let i = RM_[r[1]]; i <= RM_[r[2]]; i++) a.push(i); return a; }
  const m = s.match(new RegExp("\\b" + ang + "\\b", "g")) || [];
  return [...new Set(m.map(x => RM_[x]))].sort((a, b) => a - b);
}
function petaMapel(daftar) {
  const res = { gm: [], pak: "" };
  (daftar || []).forEach(o => String(o.peran || "").split(/\s*;\s*/).forEach(p => {
    const m = /^guru\s+([a-z]{2,5})\b/i.exec(p); if (!m) return;
    const w = m[1].toUpperCase(); if (w === "KELAS" || w === "MAPEL") return;
    const sd = (/kelas(.*)$/i.exec(p) || [])[1], tk = sd ? tingkatDari(sd) : [1, 2, 3, 4, 5, 6];
    if (!tk.length) return;
    if (w === "PAK") { if (!res.pak) res.pak = o.nama; return; }
    res.gm.push({ kode: w === "PAI" ? "PA" : w, tingkat: tk, guru: o.nama });
  }));
  return res;
}
function petaWali(daftar) {
  const m = {};
  (daftar || []).forEach(o => String(o.peran || "").split(/\s*;\s*/).forEach(p => {
    if (!/^guru kelas/i.test(p)) return;
    (p.match(/\b[IVX]{1,4}-[A-Z]\b/g) || []).forEach(r => { if (!m[r] && o.nama) m[r] = o.nama; });
  }));
  return m;
}
/* Terapkan Data Guru (daftar) ke jadwal (j). Hasil: { ubah, wali, kode } */
function terapDataGuru(j, daftar) {
  const wali = petaWali(daftar), pm = petaMapel(daftar), kode = new Set(pm.gm.map(x => x.kode).filter(k => j.mapel.some(m => m.kode === k)));
  let ubah = false;
  Object.keys(wali).forEach(r => { if (j.rombel.indexOf(r) >= 0 && j.wali[r] !== wali[r]) { j.wali[r] = wali[r]; ubah = true; } });
  if (kode.size) {
    const baru = (j.guruMapel || []).filter(g => !kode.has(g.kode)).concat(pm.gm.filter(x => kode.has(x.kode)));
    if (JSON.stringify(baru) !== JSON.stringify(j.guruMapel)) { j.guruMapel = baru; ubah = true; }
  }
  if (pm.pak) {
    j.paralel = j.paralel || [];
    let q = j.paralel.find(p => p.kode === "PA" && /kristen|pak/i.test(p.label));
    if (!q) { q = { kode: "PA", label: "Kristen", guru: "" }; j.paralel.push(q); }
    if (q.guru !== pm.pak) { q.guru = pm.pak; ubah = true; }
  }
  return { ubah, wali, kode };
}

/* Peran yang dipegang lebih dari satu guru, atau tidak dipegang siapa pun (biasanya sisa pergantian guru) */
function cekPeran(j, daftar) {
  const klaim = {}, catat = (k, n) => { (klaim[k] = klaim[k] || new Set()).add(n); };
  (daftar || []).forEach(o => { if (!o.nama) return;
    Object.keys(petaWali([o])).forEach(r => catat("Guru Kelas " + r, o.nama));
    const pm = petaMapel([o]); if (pm.pak) catat("Guru PAK", o.nama);
    pm.gm.forEach(x => x.tingkat.forEach(t => catat("Guru " + (x.kode === "PA" ? "PAI" : x.kode) + " tingkat " + t, o.nama)));
  });
  const pesan = Object.keys(klaim).filter(k => klaim[k].size > 1).map(k => k + " dipegang " + [...klaim[k]].join(" dan ") + ". Hapus dari Jabatan guru yang sudah diganti.");
  if (Object.keys(klaim).some(k => /^Guru Kelas/.test(k))) j.rombel.forEach(r => { if (!klaim["Guru Kelas " + r]) pesan.push("Guru Kelas " + r + " belum ada di Data Guru" + (j.wali[r] ? "; jadwal masih memakai " + j.wali[r] : "") + "."); });
  const pak = (j.paralel || []).find(p => p.kode === "PA" && p.guru);
  if (pak && !klaim["Guru PAK"]) pesan.push("Guru PAK belum ada di Data Guru; jadwal masih memakai " + pak.guru + ".");
  return pesan;
}

/* Warna mapel "Cerah Lembut". Warna bawaan lama diganti otomatis; warna yang sudah diubah sendiri di Admin tetap dipakai. */
const WARNA_BARU = { PA:"#3CC46E", PP:"#C4C9D1", BIN:"#FFE326", MTK:"#6E9BFF", IPAS:"#ADDF55", PJOK:"#A6ECFF", SR:"#FFADD6", BIG:"#C692F5", PLBJ:"#FFA02E", KKA:"#2FD9C3", KO:"#FF6F66", PRM:"#C4946A" };
const WARNA_LAMA = { PA:"#00B050", PP:"#D9D9D9", BIN:"#FFFF00", MTK:"#5B89DB", IPAS:"#92D050", PJOK:"#00B0F0", SR:"#F6A0BD", BIG:"#AD85D5", PLBJ:"#FFC000", KKA:"#71EBBF", KO:"#FF3F3F", PRM:"#C69962" };
const WARNA_PAK = "#F6E7C1";
function rapikanWarna(j) {
  (j && j.mapel || []).forEach(m => { const w = String(m.warna || "").toUpperCase(); if (WARNA_BARU[m.kode] && (!w || w === WARNA_LAMA[m.kode])) m.warna = WARNA_BARU[m.kode]; });
  return j;
}

/* ---------- Cek JP: struktur kurikulum SD (Permendikdasmen 13/2025), JP intrakurikuler per TAHUN.
   Per pekan = JP tahun : 36 (kelas VI : 32). Muatan lokal (PLBJ) hanya dibatasi maksimal 2 JP sepekan.
   KKA mapel pilihan (kelas V dan VI): tidak ditandai bila memang tidak ada di jadwal. ---------- */
const JP_ATURAN = {
  1: { PA:108, PP:144, BIN:252, MTK:144, PJOK:108, SR:108 },
  2: { PA:108, PP:144, BIN:288, MTK:180, PJOK:108, SR:108 },
  3: { PA:108, PP:144, BIN:216, MTK:180, IPAS:180, PJOK:108, SR:108, BIG:72 },
  4: { PA:108, PP:144, BIN:216, MTK:180, IPAS:180, PJOK:108, SR:108, BIG:72 },
  5: { PA:108, PP:144, BIN:216, MTK:180, IPAS:180, PJOK:108, SR:108, BIG:72, KKA:72 },
  6: { PA:96, PP:128, BIN:192, MTK:160, IPAS:160, PJOK:96, SR:96, BIG:64, KKA:64 }
};
/* Hasil: [{ rombel, kode, ada, aturan, selisih, maks }] ; ada dan aturan dalam JP per pekan */
function cekJP(j) {
  const hasil = [];
  j.rombel.forEach(r => {
    const tk = RM_[String(r).split("-")[0]], A = JP_ATURAN[tk]; if (!A) return;
    const ada = {};
    Object.keys(j.sel).forEach(h => (j.sel[h][r] || []).forEach(k => { if (k) ada[k] = (ada[k] || 0) + 1; }));
    j.mapel.filter(m => m.jenis === "mapel").forEach(m => {
      const k = m.kode, n = ada[k] || 0;
      if (k === "PLBJ") return hasil.push({ rombel: r, kode: k, ada: n, aturan: 2, selisih: Math.max(0, n - 2), maks: true });
      if (!A[k] || (k === "KKA" && !n)) return;
      const a = A[k] / (tk === 6 ? 32 : 36);
      hasil.push({ rombel: r, kode: k, ada: n, aturan: a, selisih: n - a, maks: false });
    });
  });
  return hasil;
}

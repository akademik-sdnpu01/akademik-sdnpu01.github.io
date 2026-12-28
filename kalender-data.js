/* Data kalender bawaan (dipakai bila admin belum menyimpan kalender). Tahun ajaran 2026/2027, Kalender Pendidikan DKI (SK Kadisdik No. 346 Tahun 2026)
   dan SKB 3 Menteri. Setelah admin menekan Simpan kalender, data dari Google Sheets yang dipakai. */
const KALENDER_BAWAAN = {
 "tahun": "2026/2027",
 "awal": "2026-07-13",
 "akhir": "2027-06-25",
 "kategori": [
  {
   "nama": "Libur Nasional",
   "warna": "#dc4a40",
   "libur": true,
   "kelompok": "Libur",
   "hbe": false
  },
  {
   "nama": "Cuti Bersama",
   "warna": "#ee6f8b",
   "libur": true,
   "kelompok": "Libur",
   "hbe": false
  },
  {
   "nama": "Libur Sekolah",
   "warna": "#7a6ee0",
   "libur": true,
   "kelompok": "Libur",
   "hbe": false
  },
  {
   "nama": "Libur Lebaran",
   "warna": "#c15bb5",
   "libur": true,
   "kelompok": "Libur",
   "hbe": false
  },
  {
   "nama": "Ujian",
   "warna": "#eab42e",
   "libur": false,
   "kelompok": "Ujian",
   "hbe": false
  },
  {
   "nama": "Kegiatan",
   "warna": "#3d95e8",
   "libur": false,
   "kelompok": "Kegiatan",
   "hbe": false
  },
  {
   "nama": "Rapor",
   "warna": "#4cb06a",
   "libur": false,
   "kelompok": "Kegiatan",
   "hbe": false
  },
  {
   "nama": "Awal Masuk",
   "warna": "#2bb5b0",
   "libur": false,
   "kelompok": "Kegiatan",
   "hbe": true
  },
  {
   "nama": "MPLS",
   "warna": "#9bbb3a",
   "libur": false,
   "kelompok": "Kegiatan",
   "hbe": true
  }
 ],
 "agenda": [
  {
   "mulai": "2026-06-27",
   "selesai": "2026-07-11",
   "judul": "Libur Kenaikan Kelas",
   "ket": "",
   "kategori": "Libur Sekolah",
   "nb": false
  },
  {
   "mulai": "2026-07-13",
   "selesai": "",
   "judul": "Hari Pertama Masuk Sekolah",
   "ket": "",
   "kategori": "Awal Masuk",
   "nb": false
  },
  {
   "mulai": "2026-07-13",
   "selesai": "2026-07-17",
   "judul": "MPLS",
   "ket": "",
   "kategori": "MPLS",
   "nb": false
  },
  {
   "mulai": "2026-08-14",
   "selesai": "",
   "judul": "Hari Pramuka",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2026-08-14",
   "selesai": "",
   "judul": "Perayaan HUT ke-81 RI",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2026-08-17",
   "selesai": "",
   "judul": "Libur Hari Kemerdekaan RI",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2026-08-25",
   "selesai": "",
   "judul": "Libur Maulid Nabi Muhammad SAW",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2026-09-16",
   "selesai": "",
   "judul": "Keg. Peringatan Maulid Nabi",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2026-10-14",
   "selesai": "",
   "judul": "Nonton Bareng",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2026-10-28",
   "selesai": "",
   "judul": "Bulan Bahasa",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2026-11-10",
   "selesai": "",
   "judul": "Hari Pahlawan",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2026-11-25",
   "selesai": "",
   "judul": "Hari Guru Nasional",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2026-11-30",
   "selesai": "2026-12-04",
   "judul": "Asesmen Sumatif Akhir Semester 1 (ASAS1)",
   "ket": "",
   "kategori": "Ujian",
   "nb": true
  },
  {
   "mulai": "2026-12-07",
   "selesai": "2026-12-11",
   "judul": "Class Meeting Semester Ganjil",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": true
  },
  {
   "mulai": "2026-12-18",
   "selesai": "",
   "judul": "Pembagian Rapor Semester Ganjil",
   "ket": "",
   "kategori": "Rapor",
   "nb": true
  },
  {
   "mulai": "2026-12-19",
   "selesai": "2027-01-02",
   "judul": "Libur Semester Ganjil",
   "ket": "",
   "kategori": "Libur Sekolah",
   "nb": false
  },
  {
   "mulai": "2026-12-24",
   "selesai": "",
   "judul": "Cuti Bersama Hari Raya Natal",
   "ket": "",
   "kategori": "Cuti Bersama",
   "nb": false
  },
  {
   "mulai": "2026-12-25",
   "selesai": "",
   "judul": "Libur Natal",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-01-01",
   "selesai": "",
   "judul": "Libur Tahun Baru Masehi 2027",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-01-04",
   "selesai": "",
   "judul": "Hari Pertama Masuk Semester Genap",
   "ket": "",
   "kategori": "Awal Masuk",
   "nb": false
  },
  {
   "mulai": "2027-01-05",
   "selesai": "",
   "judul": "Libur Isra Mikraj Nabi Muhammad SAW",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-01-08",
   "selesai": "",
   "judul": "Keg. Peringatan Isra Mi'raj",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2027-02-04",
   "selesai": "",
   "judul": "Keg. Tarhib Ramadan",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2027-02-05",
   "selesai": "",
   "judul": "Cuti Bersama Tahun Baru Imlek 2578 Kongzili",
   "ket": "Cuti bersama (SKB 3 Menteri).",
   "kategori": "Cuti Bersama",
   "nb": false
  },
  {
   "mulai": "2027-02-06",
   "selesai": "",
   "judul": "Libur Tahun Baru Imlek 2578 Kongzili",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-02-08",
   "selesai": "2027-02-10",
   "judul": "Awal Puasa Ramadhan 1448 H",
   "ket": "",
   "kategori": "Libur Sekolah",
   "nb": false
  },
  {
   "mulai": "2027-03-04",
   "selesai": "2027-03-05",
   "judul": "Keg. Sanlat",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2027-03-08",
   "selesai": "",
   "judul": "Libur Hari Suci Nyepi Tahun Baru Saka 1949",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-03-08",
   "selesai": "2027-03-19",
   "judul": "Libur Idul Fitri 1448 H",
   "ket": "",
   "kategori": "Libur Lebaran",
   "nb": false
  },
  {
   "mulai": "2027-03-09",
   "selesai": "",
   "judul": "Cuti Bersama Idul Fitri 1448 H",
   "ket": "Cuti bersama (SKB 3 Menteri).",
   "kategori": "Cuti Bersama",
   "nb": false
  },
  {
   "mulai": "2027-03-10",
   "selesai": "2027-03-11",
   "judul": "Libur Idulfitri 1448 H",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-03-12",
   "selesai": "",
   "judul": "Cuti Bersama Idul Fitri 1448 H",
   "ket": "Cuti bersama (SKB 3 Menteri).",
   "kategori": "Cuti Bersama",
   "nb": false
  },
  {
   "mulai": "2027-03-15",
   "selesai": "",
   "judul": "Cuti Bersama Idul Fitri 1448 H",
   "ket": "Cuti bersama (SKB 3 Menteri).",
   "kategori": "Cuti Bersama",
   "nb": false
  },
  {
   "mulai": "2027-03-25",
   "selesai": "",
   "judul": "Cuti Bersama Wafat Yesus Kristus",
   "ket": "Cuti bersama (SKB 3 Menteri).",
   "kategori": "Cuti Bersama",
   "nb": false
  },
  {
   "mulai": "2027-03-26",
   "selesai": "",
   "judul": "Libur Wafat Yesus Kristus",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-03-28",
   "selesai": "",
   "judul": "Libur Kebangkitan Yesus Kristus (Paskah)",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-04-12",
   "selesai": "2027-04-16",
   "judul": "Ujian Praktik",
   "ket": "",
   "kategori": "Ujian",
   "nb": false,
   "kelas": [6]
  },
  {
   "mulai": "2027-05-01",
   "selesai": "",
   "judul": "Hari Buruh Internasional",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-05-02",
   "selesai": "",
   "judul": "Hari Pendidikan Nasional",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2027-05-06",
   "selesai": "",
   "judul": "Libur Kenaikan Yesus Kristus",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-05-10",
   "selesai": "2027-05-14",
   "judul": "TKA",
   "ket": "",
   "kategori": "Ujian",
   "nb": false,
   "kelas": [6]
  },
  {
   "mulai": "2027-05-17",
   "selesai": "",
   "judul": "Libur Hari Raya Idul Adha 1448 H",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-05-18",
   "selesai": "",
   "judul": "Cuti Bersama Idul Adha 1448 H",
   "ket": "Cuti bersama (SKB 3 Menteri).",
   "kategori": "Cuti Bersama",
   "nb": false
  },
  {
   "mulai": "2027-05-19",
   "selesai": "",
   "judul": "Cuti Bersama Hari Raya Waisak 2571 BE",
   "ket": "Cuti bersama (SKB 3 Menteri).",
   "kategori": "Cuti Bersama",
   "nb": false
  },
  {
   "mulai": "2027-05-20",
   "selesai": "",
   "judul": "Hari Kebangkitan Nasional",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": false
  },
  {
   "mulai": "2027-05-20",
   "selesai": "",
   "judul": "Libur Hari Raya Waisak 2571 BE",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-05-24",
   "selesai": "2027-05-28",
   "judul": "Penilaian Sumatif Kelas Akhir",
   "ket": "",
   "kategori": "Ujian",
   "nb": false,
   "kelas": [6]
  },
  {
   "mulai": "2027-06-01",
   "selesai": "",
   "judul": "Libur Hari Lahir Pancasila",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-06-06",
   "selesai": "",
   "judul": "Libur Tahun Baru Islam 1449 H",
   "ket": "",
   "kategori": "Libur Nasional",
   "nb": false
  },
  {
   "mulai": "2027-06-07",
   "selesai": "2027-06-11",
   "judul": "Asesmen Sumatif Akhir Tahun 2 (ASAT2)",
   "ket": "",
   "kategori": "Ujian",
   "nb": true
  },
  {
   "mulai": "2027-06-14",
   "selesai": "2027-06-18",
   "judul": "Class Meeting Semester Genap",
   "ket": "",
   "kategori": "Kegiatan",
   "nb": true
  },
  {
   "mulai": "2027-06-25",
   "selesai": "",
   "judul": "Pembagian Rapor & Akhir Tahun Ajaran",
   "ket": "",
   "kategori": "Rapor",
   "nb": true
  },
  {
   "mulai": "2027-06-26",
   "selesai": "2027-07-10",
   "judul": "Libur Kenaikan Kelas",
   "ket": "",
   "kategori": "Libur Sekolah",
   "nb": false
  }
 ],
 "sabtu": true,
 "latar": {
  "Libur": "#e2574c",
  "Kegiatan": "#4a97e0",
  "Ujian": "#f0b429"
 }
};

/* Kelas yang ikut sebuah agenda ([] = semua kelas). Selain pilihan manual: kategori "... Kelas 6" hanya kelas VI,
   MPLS (dan hari pertama masuk yang jatuh di pekan MPLS) hanya kelas I. Kelas lain tetap belajar. */
function kelasAgenda(a, semua) {
  if (/kelas\s*(6|vi)\b/i.test(a.kategori)) return [6];
  const akhir = x => x.selesai || x.mulai;
  if (/^mpls$/i.test(a.kategori) || (/^awal masuk$/i.test(a.kategori) && (semua || []).some(m => /^mpls$/i.test(m.kategori) && m.mulai <= akhir(a) && akhir(m) >= a.mulai))) return [1];
  return Array.isArray(a.kelas) ? a.kelas : [];
}
const namaKelas = k => "Kelas " + k.map(n => ["", "I", "II", "III", "IV", "V", "VI"][n]).join(", ") + " saja";

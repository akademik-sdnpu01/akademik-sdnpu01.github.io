/* Data bersama untuk beranda dan halaman Admin.
   MENU_BAWAAN dipakai bila menu dari server belum ada. Menu sebenarnya diatur lewat halaman Admin (tab Menu Beranda). */
const MENU_BAWAAN = [
  { grup:"Perencanaan Akademik", buka:true, item:[
    { ikon:"kalender", judul:"Kalender Akademik", ket:"Hari efektif, libur, dan agenda", anak:[
      { ikon:"kalender2", judul:"Kalender Sekolah",          ket:"Libur, agenda, dan hari efektif", url:"kalender" },
      { ikon:"berkas",    judul:"Download Kalender Sekolah", ket:"Unduh dalam bentuk PDF",         url:"kalender-pdf" },
    ]},
    { ikon:"jam",      judul:"Jadwal Pelajaran",  ket:"Jadwal per kelas dan per guru",   url:"#" },
    { ikon:"bintang",  judul:"Program Sekolah",   ket:"Program unggulan tahun ajaran",   url:"#" },
  ]},
  { grup:"Guru dan Siswa", buka:true, item:[
    { ikon:"guru",   judul:"Data Guru",         ket:"Daftar guru dan tenaga pendidik", url:"data-guru" },
    { ikon:"sekolah",judul:"Data Rombel Kelas", ket:"Kelas 1 sampai 6 dan wali kelas", url:"#" },
    { ikon:"centang",judul:"Daftar Hadir",      ket:"Presensi siswa dan guru",         url:"#" },
    { ikon:"pensil", judul:"SiUjian",           ket:"Aplikasi ujian siswa",            url:"https://alauddinbelajar.github.io/siujian" },
  ]},
  { grup:"Dokumen", buka:true, item:[
    { ikon:"lapisan", judul:"Perangkat Pembelajaran", ket:"Ketuk untuk melihat isinya", anak:[
      { ikon:"kompas",   judul:"Capaian Pembelajaran (CP)",      ket:"Per fase dan per mata pelajaran",    url:"#" },
      { ikon:"target",   judul:"Tujuan Pembelajaran (TP)",       ket:"Rumusan tujuan per kelas",           url:"#" },
      { ikon:"peta",     judul:"Alur Tujuan Pembelajaran (ATP)", ket:"Urutan tujuan dalam satu fase",      url:"#" },
      { ikon:"kalender2",judul:"Program Tahunan (Prota)",        ket:"Alokasi waktu satu tahun ajaran",    url:"#" },
      { ikon:"kalender3",judul:"Program Semester (Promes)",      ket:"Rincian pekan efektif per semester", url:"#" },
      { ikon:"lampu",    judul:"RPM",                            ket:"Rencana Pembelajaran Mendalam",      url:"#" },
    ]},
    { ikon:"buku",  judul:"Bahan Ajar dan Asesmen", ket:"Materi, soal, dan rubrik", url:"#" },
    { ikon:"berkas",judul:"SK dan Laporan",         ket:"Arsip dokumen akademik",   url:"#" },
  ]},
  { grup:"Hubungi", item:[
    { ikon:"pesan", judul:"WhatsApp", ket:"Tanya jawab seputar akademik", url:"#" },
  ]},
];

/* Ikon garis satu warna (gaya outline) */

const ICON = {
  kalender:  '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  kalender2: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
  kalender3: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18M8 15h8"/>',
  jam:       '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bintang:   '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  guru:      '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18 14.4c2.2.7 3.5 2.6 3.5 5.6"/>',
  sekolah:   '<path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M10 21v-6h4v6"/>',
  centang:   '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
  pensil:    '<path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  lapisan:   '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  kompas:    '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  target:    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  peta:      '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  lampu:     '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>',
  buku:      '<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>',
  berkas:    '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  tautan:    '<path d="M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7"/>',
  siswa:     '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5"/>',
  pesan:     '<path d="M21 11.5a8.4 8.4 0 01-12.4 7.4L3 21l2-5.4A8.4 8.4 0 1121 11.5z"/>',
};
const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ICON.tautan}</svg>`;

/* Nama ikon yang tampil di pilihan pada halaman Admin */
const NAMA_IKON = { kalender:"Kalender", kalender2:"Kalender tahunan", kalender3:"Kalender semester", jam:"Jam", bintang:"Bintang",
  guru:"Guru", siswa:"Siswa", sekolah:"Sekolah", centang:"Centang", pensil:"Pensil", lapisan:"Lapisan", kompas:"Kompas",
  target:"Target", peta:"Peta", lampu:"Lampu", buku:"Buku", berkas:"Berkas", pesan:"Pesan", tautan:"Tautan" };

/* Unduhan Prota dan Promes: PDF (F4 mendatar) dan Excel berumus. Dipakai prota.html. */
const SEKOLAH = "SDN PETUKANGAN UTARA 01";
const BULAN_UNDUH = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const muatSkrip = src => new Promise((ok, gagal) => {
  if (document.querySelector(`script[data-u="${src}"]`)) return ok();
  const s = document.createElement("script"); s.src = src; s.dataset.u = src;
  s.onload = ok; s.onerror = () => { s.remove(); gagal(new Error("tidak bisa memuat pustaka, periksa internet")); };
  document.head.appendChild(s);
});
const bulanSmt = s => s.kelas[0].minggu.reduce((a, c) => { if (!a.length || a[a.length - 1].b !== c.bln) a.push({ b:c.bln, n:0 }); a[a.length - 1].n++; return a; }, []);
const tanggalTTD = s => "Jakarta, ........ " + (s.smt === 1 ? "Juli " : "Januari ") + s.tahun;
const ketStatus = s => s.status === "Disetujui" ? "Disetujui Kepala Sekolah pada " + +s.diputus.slice(8, 10) + " " + BULAN_UNDUH[+s.diputus.slice(5, 7) - 1] + " " + s.diputus.slice(0, 4) : "Belum disetujui Kepala Sekolah";
const namaBerkas = (o, j) => `${j} ${o.singkat} ${o.kelas} ${o.ta}`.replace(/[^A-Za-z0-9 ._-]+/g, "-");
const alasanLibur = k => k.minggu.flatMap(c => c.libur);

async function unduhPDF(o) {
  await muatSkrip("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
  try { await muatSkrip("font-roboto.js"); } catch (e) {}
  const doc = new window.jspdf.jsPDF({ orientation:"landscape", unit:"mm", format:[330, 215] });
  let F = "helvetica";
  if (typeof FONT_ROBOTO_400 !== "undefined") {
    doc.addFileToVFS("Roboto-400.ttf", FONT_ROBOTO_400); doc.addFont("Roboto-400.ttf", "Roboto", "normal");
    doc.addFileToVFS("Roboto-700.ttf", FONT_ROBOTO_700); doc.addFont("Roboto-700.ttf", "Roboto", "bold");
    F = "Roboto";
  }
  const X = 12, W = 306, BAWAH = 205;
  const huruf = (u, tebal) => { doc.setFont(F, tebal ? "bold" : "normal"); doc.setFontSize(u); };
  const tulis = (t, x, y, u, tebal, rata) => { huruf(u, tebal); doc.text(String(t), x, y, { align:rata || "left" }); };
  const kotak = (x, y, w, h, isi) => { if (isi) { doc.setFillColor(...isi); doc.rect(x, y, w, h, "F"); } doc.rect(x, y, w, h, "S"); };
  const sel = (t, x, y, w, h, op = {}) => {
    kotak(x, y, w, h, op.isi);
    if (t === "" || t == null) return;
    huruf(op.u || 9, op.tebal);
    const l = [].concat(t), tg = (op.u || 9) * .42;
    l.forEach((b, i) => doc.text(String(b), op.kiri ? x + 1.5 : x + w / 2, y + h / 2 - (l.length - 1) * tg / 2 + i * tg, { align:op.kiri ? "left" : "center", baseline:"middle" }));
  };
  const KEPALA = [220, 230, 248], ABU = [201, 201, 207], ISI = [157, 195, 240];
  const judul = (t, s) => {
    tulis(t, 165, 13, 14, true, "center"); tulis(SEKOLAH + "  \u00b7  TAHUN AJARAN " + o.ta, 165, 19, 11, false, "center");
    tulis("Mata Pelajaran : " + o.mapel, X, 26, 10); tulis("Kelas / Fase : " + o.kelas.replace(/^Kelas /, "") + " / " + o.fase + (s ? "     " + s : ""), X + W, 26, 10, false, "right");
  };
  const ttd = (y, s) => {
    const satu = (atas, nama, nip, cx) => { atas.forEach((a, i) => tulis(a, cx, y + i * 4.2, 10, false, "center")); tulis(nama || "..............................", cx, y + 23, 10, true, "center"); tulis("NIP " + (nip || ".............................."), cx, y + 27.2, 10, false, "center"); };
    satu(["Mengetahui,", "Kepala Sekolah"], o.kepsek.nama, o.kepsek.nip, 62);
    satu([tanggalTTD(s), o.guru.sebutan], o.guru.nama, o.guru.nip, 268);
    tulis(s.ket || ketStatus(s), 165, y + 27.2, 8, false, "center");
  };
  doc.setDrawColor(90); doc.setLineWidth(.2);

  if (o.jenis === "prota") {
    judul("PROGRAM TAHUNAN (PROTA)");
    const wk = [16, 10, 52, 208, 20], nama = ["Smt", "No", "Lingkup Materi", "Tujuan Pembelajaran", "JP"];
    let y = 30;
    const kepala = () => { let x = X; nama.forEach((n, i) => { sel(n, x, y, wk[i], 7, { tebal:true, isi:KEPALA }); x += wk[i]; }); y += 7; };
    const pindah = h => { if (y + h > BAWAH) { doc.addPage([330, 215], "landscape"); y = 14; kepala(); } };
    kepala();
    let setahun = 0;
    o.sem.forEach(s => {
      const k = s.kelas.slice().sort((a, b) => a.total - b.total)[0];
      let no = 0;
      k.baris.forEach((r, i) => {
        huruf(9);
        const tp = i < s.nTP, a = tp ? doc.splitTextToSize(r.e || "-", wk[2] - 3) : [""], b = doc.splitTextToSize(r.t, wk[3] - 3);
        const h = Math.max(6, Math.max(a.length, b.length) * 3.9 + 2);
        pindah(h);
        let x = X;
        [[s.smt], [tp ? ++no : ""], [a, true], [b, true], [r.jp]].forEach(([t, kiri], j) => { sel(t, x, y, wk[j], h, { kiri }); x += wk[j]; });
        y += h;
      });
      pindah(6.5);
      const jml = k.baris.reduce((a, r) => a + r.jp, 0); setahun += jml;
      sel("Jumlah Semester " + s.smt, X, y, W - wk[4], 6.5, { tebal:true, isi:KEPALA }); sel(jml, X + W - wk[4], y, wk[4], 6.5, { tebal:true, isi:KEPALA }); y += 6.5;
    });
    pindah(6.5);
    sel("Jumlah Satu Tahun", X, y, W - wk[4], 6.5, { tebal:true, isi:KEPALA }); sel(setahun, X + W - wk[4], y, wk[4], 6.5, { tebal:true, isi:KEPALA }); y += 6.5;
    if (y + 40 > BAWAH + 5) { doc.addPage([330, 215], "landscape"); y = 14; }
    const ket = o.sem.every(s => s.status === "Disetujui") ? ketStatus(o.sem[1]) : o.sem.map(s => "Semester " + s.smt + ": " + (s.status === "Disetujui" ? "disetujui" : "belum disetujui")).join(", ");
    ttd(y + 8, Object.assign({}, o.sem[0], { ket }));
  } else {
    const s = o.sem[o.smt - 1], bln = bulanSmt(s), nK = s.kelas[0].minggu.length;
    s.kelas.forEach((k, hal) => {
      if (hal) doc.addPage([330, 215], "landscape");
      judul("PROGRAM SEMESTER (PROMES)", "Semester " + s.smt + "     Rombel " + k.rombel);
      const wNo = 8, wJp = 11, wm = 6.6, wT = W - wNo - wJp - nK * wm;
      let y = 30;
      const kepala = () => {
        let x = X; sel("No", x, y, wNo, 11, { tebal:true, isi:KEPALA }); x += wNo;
        sel("Tujuan Pembelajaran / Kegiatan", x, y, wT, 11, { tebal:true, isi:KEPALA }); x += wT;
        sel("JP", x, y, wJp, 11, { tebal:true, isi:KEPALA }); x += wJp;
        let c = x; bln.forEach(b => { sel(BULAN_UNDUH[b.b], c, y, b.n * wm, 5.5, { tebal:true, isi:KEPALA, u:8 }); c += b.n * wm; });
        k.minggu.forEach(m => { sel(m.ke, x, y + 5.5, wm, 5.5, { tebal:true, u:8, isi:m.temu.length ? KEPALA : ABU }); x += wm; });
        y += 11;
      };
      kepala();
      k.baris.forEach((r, i) => {
        huruf(8.5);
        const t = doc.splitTextToSize(r.t, wT - 3), h = Math.max(7, t.length * 3.6 + 2);
        if (y + h > BAWAH) { doc.addPage([330, 215], "landscape"); y = 14; kepala(); }
        let x = X; sel(i < s.nTP ? i + 1 : "", x, y, wNo, h); x += wNo;
        sel(t, x, y, wT, h, { kiri:true, u:8.5 }); x += wT;
        sel(r.jp, x, y, wJp, h); x += wJp;
        k.minggu.forEach(m => { sel(m.sel[i] || "", x, y, wm, h, { u:8, isi:m.sel[i] ? ISI : m.temu.length ? null : ABU }); x += wm; });
        y += h;
      });
      sel("Jumlah", X, y, wNo + wT, 6.5, { tebal:true, isi:KEPALA }); sel(k.baris.reduce((a, r) => a + r.jp, 0), X + wNo + wT, y, wJp, 6.5, { tebal:true, isi:KEPALA });
      let x = X + wNo + wT + wJp;
      k.minggu.forEach(m => { const n = m.temu.reduce((a, t) => a + t[1], 0); sel(n || "", x, y, wm, 6.5, { tebal:true, u:8, isi:n ? KEPALA : ABU }); x += wm; });
      y += 10;
      huruf(8);
      const ket = doc.splitTextToSize("Angka = jumlah JP (1 JP = 35 menit). Abu-abu = tidak ada pertemuan." + (alasanLibur(k).length ? " Hari jadwal yang tidak terpakai: " + alasanLibur(k).join("; ") + "." : ""), W);
      if (y + ket.length * 3.4 + 36 > BAWAH + 6) { doc.addPage([330, 215], "landscape"); y = 14; }
      doc.text(ket, X, y); y += ket.length * 3.4 + 5;
      ttd(y, s);
    });
  }
  doc.save(namaBerkas(o, o.jenis === "prota" ? "Prota" : "Promes S" + o.smt) + ".pdf");
}

async function unduhExcel(o) {
  await muatSkrip("https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js");
  const wb = new window.ExcelJS.Workbook();
  const tipis = { style:"thin", color:{ argb:"FF777777" } }, garis = { top:tipis, left:tipis, bottom:tipis, right:tipis };
  const warna = a => ({ type:"pattern", pattern:"solid", fgColor:{ argb:a } });
  const KEPALA = "FFDCE6F8", ABU = "FFC9C9CF", ISI = "FF9DC3F0";
  const rias = (c, op = {}) => { c.border = garis; c.font = { name:"Calibri", size:10, bold:!!op.tebal }; c.alignment = { vertical:"middle", horizontal:op.kiri ? "left" : "center", wrapText:true }; if (op.isi) c.fill = warna(op.isi); };
  const lembar = (nama, lebar, baris) => {
    const ws = wb.addWorksheet(nama, { pageSetup:{ paperSize:9, orientation:"landscape", fitToPage:true, fitToWidth:1, fitToHeight:0, margins:{ left:.4, right:.4, top:.4, bottom:.4, header:0, footer:0 } } });
    lebar.forEach((w, i) => ws.getColumn(i + 1).width = w);
    baris.forEach((t, i) => { ws.mergeCells(i + 1, 1, i + 1, lebar.length); const c = ws.getCell(i + 1, 1); c.value = t; c.font = { name:"Calibri", size:i ? 11 : 14, bold:i < 2 }; c.alignment = { horizontal:"center" }; });
    return ws;
  };
  const ttd = (ws, r, s, kanan) => {
    const satu = (k, isi) => isi.forEach((t, i) => { const c = ws.getCell(r + i, k); c.value = t; c.font = { name:"Calibri", size:10, bold:i === 5 }; });
    satu(2, ["Mengetahui,", "Kepala Sekolah", "", "", "", o.kepsek.nama, "NIP " + (o.kepsek.nip || "")]);
    satu(kanan, [tanggalTTD(s), o.guru.sebutan, "", "", "", o.guru.nama, "NIP " + (o.guru.nip || "")]);
    ws.getCell(r + 8, 2).value = s.ket || ketStatus(s);
  };
  const info = `${o.mapel} \u00b7 ${o.kelas} / Fase ${o.fase} \u00b7 Tahun Ajaran ${o.ta}`;

  const p = lembar("Prota", [8, 7, 28, 90, 9], ["PROGRAM TAHUNAN (PROTA)", SEKOLAH, info]);
  let r = 5;
  ["Smt","No","Lingkup Materi","Tujuan Pembelajaran","JP"].forEach((t, i) => { const c = p.getCell(r, i + 1); c.value = t; rias(c, { tebal:true, isi:KEPALA }); });
  const jumlah = [];
  o.sem.forEach(s => {
    const k = s.kelas.slice().sort((a, b) => a.total - b.total)[0], awal = r + 1;
    let no = 0;
    k.baris.forEach((b, i) => { r++; [s.smt, i < s.nTP ? ++no : "", b.e, b.t, b.jp].forEach((v, j) => { const c = p.getCell(r, j + 1); c.value = v; rias(c, { kiri:j === 2 || j === 3 }); }); });
    r++; p.mergeCells(r, 1, r, 4); const a = p.getCell(r, 1); a.value = "Jumlah Semester " + s.smt; rias(a, { tebal:true, isi:KEPALA });
    const j = p.getCell(r, 5); j.value = { formula:`SUM(E${awal}:E${r - 1})` }; rias(j, { tebal:true, isi:KEPALA }); jumlah.push("E" + r);
  });
  r++; p.mergeCells(r, 1, r, 4); const a = p.getCell(r, 1); a.value = "Jumlah Satu Tahun"; rias(a, { tebal:true, isi:KEPALA });
  const t = p.getCell(r, 5); t.value = { formula:jumlah.join("+") }; rias(t, { tebal:true, isi:KEPALA });
  ttd(p, r + 2, Object.assign({}, o.sem[0], { ket:o.sem.map(s => "Semester " + s.smt + ": " + (s.status === "Disetujui" ? "disetujui" : "belum disetujui")).join(", ") }), 4);

  o.sem.forEach(s => s.kelas.forEach(k => {
    const n = k.minggu.length, ws = lembar(`Promes S${s.smt} ${k.rombel}`, [6, 52, 6].concat(Array(n).fill(3.6)), ["PROGRAM SEMESTER (PROMES)", SEKOLAH, info + ` \u00b7 Semester ${s.smt} \u00b7 Rombel ${k.rombel}`]);
    ["No","Tujuan Pembelajaran / Kegiatan","JP"].forEach((v, i) => { ws.mergeCells(5, i + 1, 6, i + 1); const c = ws.getCell(5, i + 1); c.value = v; rias(c, { tebal:true, isi:KEPALA }); });
    let col = 4;
    bulanSmt(s).forEach(b => { if (b.n > 1) ws.mergeCells(5, col, 5, col + b.n - 1); const c = ws.getCell(5, col); c.value = BULAN_UNDUH[b.b]; rias(c, { tebal:true, isi:KEPALA }); col += b.n; });
    k.minggu.forEach((m, i) => { const c = ws.getCell(6, i + 4); c.value = m.ke; rias(c, { tebal:true, isi:m.temu.length ? KEPALA : ABU }); });
    let r = 6;
    k.baris.forEach((b, i) => {
      r++;
      [i < s.nTP ? i + 1 : "", b.t, b.jp].forEach((v, j) => { const c = ws.getCell(r, j + 1); c.value = v; rias(c, { kiri:j === 1 }); });
      k.minggu.forEach((m, j) => { const c = ws.getCell(r, j + 4); c.value = m.sel[i] || null; rias(c, { isi:m.sel[i] ? ISI : m.temu.length ? null : ABU }); });
    });
    r++; ws.mergeCells(r, 1, r, 2); const c = ws.getCell(r, 1); c.value = "Jumlah"; rias(c, { tebal:true, isi:KEPALA });
    for (let j = 3; j <= n + 3; j++) { const h = ws.getColumn(j).letter, x = ws.getCell(r, j); x.value = { formula:`SUM(${h}7:${h}${r - 1})` }; rias(x, { tebal:true, isi:KEPALA }); }
    if (alasanLibur(k).length) { r += 1; ws.mergeCells(r, 1, r, n + 3); const x = ws.getCell(r, 1); x.value = "Hari jadwal yang tidak terpakai: " + alasanLibur(k).join("; "); x.font = { name:"Calibri", size:9 }; x.alignment = { wrapText:true, vertical:"top" }; ws.getRow(r).height = 40; }
    ttd(ws, r + 2, s, 4);
  }));
  const blob = new Blob([await wb.xlsx.writeBuffer()], { type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  const u = document.createElement("a"); u.href = URL.createObjectURL(blob); u.download = namaBerkas(o, "Prota Promes") + ".xlsx"; document.body.appendChild(u); u.click(); u.remove();
}

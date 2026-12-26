/* Unduhan Daftar Hadir: PDF (F4 mendatar) dan Excel berumus. Dipakai hadir.html.
   model = { jenis:"tanggal"|"bulan", judul, kiri:[label,isi], ta, grup:[{nama, kol:[{h,off}]}], rows:[{nama, sel, c:{S,I,A}, n}], adaLibur, kananBawah, ttd:[kiri,kanan], berkas, lembar } */
const SEKOLAH = "SDN PETUKANGAN UTARA 01";
const KAKI = "Akademik  |  SDN Petukangan Utara 01";
const muatSkrip = src => new Promise((ok, gagal) => {
  if (document.querySelector(`script[data-u="${src}"]`)) return ok();
  const s = document.createElement("script"); s.src = src; s.dataset.u = src;
  s.onload = ok; s.onerror = () => { s.remove(); gagal(new Error("tidak bisa memuat pustaka, periksa internet")); };
  document.head.appendChild(s);
});

async function unduhPDF(models, nama) {
  await muatSkrip("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
  try { await muatSkrip("font-roboto.js"); } catch (e) {}
  const doc = new window.jspdf.jsPDF({ orientation:"landscape", unit:"mm", format:[330, 215] });
  let F = "helvetica";
  if (typeof FONT_ROBOTO_400 !== "undefined") {
    doc.addFileToVFS("Roboto-400.ttf", FONT_ROBOTO_400); doc.addFont("Roboto-400.ttf", "Roboto", "normal");
    doc.addFileToVFS("Roboto-700.ttf", FONT_ROBOTO_700); doc.addFont("Roboto-700.ttf", "Roboto", "bold");
    F = "Roboto";
  }
  models.forEach((m, i) => { if (i) doc.addPage([330, 215], "landscape"); halamanPDF(doc, F, m); });
  doc.save(nama + ".pdf");
}
function halamanPDF(doc, F, m) {
  const X = 10.6, W = 308.8;
  const tulis = (t, x, y, ukur, tebal, rata) => { doc.setFont(F, tebal ? "bold" : "normal"); doc.setFontSize(ukur); doc.text(String(t), x, y, { align: rata || "left" }); };
  const dua = (a, b, x, y, ukur, kanan) => {      // label biasa diikuti isi tebal
    doc.setFontSize(ukur); doc.setFont(F, "normal"); const wa = doc.getTextWidth(a); doc.setFont(F, "bold"); const wb = doc.getTextWidth(b);
    const x0 = kanan ? x - wa - wb : x; tulis(a, x0, y, ukur); tulis(b, x0 + wa, y, ukur, true);
  };
  doc.setTextColor(0);
  tulis(m.judul, 165, 16.5, 14, true, "center");
  tulis(SEKOLAH, 165, 22.8, 13, false, "center");
  dua(m.kiri[0], m.kiri[1], X, 30.8, 11);
  dua("Tahun Ajaran ", m.ta, X + W, 30.8, 11, true);

  const bulan = m.jenis === "bulan";
  const kol = [].concat(...m.grup.map(g => g.kol));
  const wNo = 7.9, wNama = bulan ? 62 : 50.3, wSIA = 8, wHari = bulan ? 10 : 0, wPct = 11;
  const wk = (W - wNo - wNama - 3 * wSIA - wHari - wPct) / kol.length;
  const y0 = 33.4, h1 = 5.5, h2 = 5.5, yd = y0 + h1 + h2;
  const hr = Math.min(4.06, 130 / Math.max(1, m.rows.length));
  const fs = Math.min(7.8, hr * 1.95);
  const kotak = (x, y, w, h, abu) => { if (abu) { doc.setFillColor(201, 201, 207); doc.rect(x, y, w, h, "F"); } doc.rect(x, y, w, h, "S"); };
  const tengah = (t, x, y, w, h, tebal, ukur) => { doc.setFont(F, tebal ? "bold" : "normal"); doc.setFontSize(ukur || fs); doc.text(String(t), x + w / 2, y + h / 2, { align:"center", baseline:"middle" }); };
  const sel = (t, x, y, w, h, tebal, abu) => { kotak(x, y, w, h, abu); if (t !== "") tengah(t, x, y, w, h, tebal); };
  doc.setDrawColor(85); doc.setLineWidth(.2);

  let x = X;
  sel("No", x, y0, wNo, h1 + h2, true); x += wNo;
  sel("Nama Siswa", x, y0, wNama, h1 + h2, true); x += wNama;
  m.grup.forEach(g => {
    sel(g.nama, x, y0, wk * g.kol.length, h1, true);
    g.kol.forEach(k => { sel(k.h, x, y0 + h1, wk, h2, true, k.off); x += wk; });
  });
  sel("Jumlah", x, y0, 3 * wSIA, h1, true);
  ["S","I","A"].forEach(v => { sel(v, x, y0 + h1, wSIA, h2, true); x += wSIA; });
  if (bulan) { sel("Hari", x, y0, wHari, h1 + h2, true); x += wHari; }
  sel("Hadir", x, y0, wPct, h1 + h2, true);

  m.rows.forEach((r, i) => {
    const y = yd + i * hr; let x = X;
    sel(i + 1, x, y, wNo, hr); x += wNo;
    kotak(x, y, wNama, hr);
    doc.setFont(F, "normal"); doc.setFontSize(fs);
    let nm = r.nama; while (nm.length > 3 && doc.getTextWidth(nm) > wNama - 3) nm = nm.slice(0, -2) + "\u2026";
    doc.text(nm, x + 1.6, y + hr / 2, { baseline:"middle" }); x += wNama;
    r.sel.forEach((v, j) => {
      const off = kol[j].off;
      kotak(x, y, wk, hr, off);
      if (!off) {
        if (v === "\u2022") { doc.setFillColor(0); doc.circle(x + wk / 2, y + hr / 2, .22, "F"); }
        else if (bulan) tengah(v || "-", x, y, wk, hr);
        else if (v) tengah(v, x, y, wk, hr);
      }
      x += wk;
    });
    ["S","I","A"].forEach(v => { sel(r.c[v] || "-", x, y, wSIA, hr); x += wSIA; });
    if (bulan) { sel(r.n, x, y, wHari, hr); x += wHari; }
    sel(persen(r.n, r.c), x, y, wPct, hr);
  });

  let yb = yd + m.rows.length * hr + 4.4, xk = X;
  tulis("Keterangan:", xk, yb, 9, true); doc.setFont(F, "bold"); xk += doc.getTextWidth("Keterangan:") + 2.5;
  const ket = t => { tulis(t, xk, yb, 9); doc.setFont(F, "normal"); xk += doc.getTextWidth(t) + 2; };
  const bagian = (bulan ? [] : ["\u2022 = Hadir"]).concat(["S = Sakit", "I = Izin", "A = Alpa"]);
  bagian.forEach((t, i) => { if (i) ket("|"); ket(t); });
  if (m.adaLibur) { ket("|"); doc.setFillColor(201, 201, 207); doc.rect(xk, yb - 2.6, 3, 3, "FD"); xk += 4; ket("= Libur"); }
  dua(m.kananBawah[0], m.kananBawah[1], X + W, yb, 9, true);

  const yt = Math.max(yb + 6.5, 185);
  [[m.ttd[0], 72], [m.ttd[1], 258]].forEach(([t, cx]) => {
    t.atas.forEach((a, i) => tulis(a, cx, yt + i * 4.6, 11, false, "center"));
    const nama = t.nama || "..............................", yn = Math.min(yt + 20, 206);
    tulis(nama, cx, yn, 11, true, "center");
    doc.setFont(F, "bold"); const w = doc.getTextWidth(nama); doc.setDrawColor(0); doc.setLineWidth(.25); doc.line(cx - w / 2, yn + .8, cx + w / 2, yn + .8);
    tulis("NIP. " + (t.nip || ".............................."), cx, yn + 4.5, 11, false, "center");
  });
  doc.setFont(F, "normal"); doc.setFontSize(7); doc.setTextColor(142, 142, 147);
  doc.text(KAKI, 3, 208 - doc.getTextWidth(KAKI), { angle:-90 });
  doc.setTextColor(0);
}

/* ---------- Excel ---------- */
const hurufKol = n => { let s = ""; while (n) { s = String.fromCharCode(65 + (n - 1) % 26) + s; n = Math.floor((n - 1) / 26); } return s; };
async function bukuExcel(models) {
  await muatSkrip("https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js");
  const wb = new window.ExcelJS.Workbook();
  models.forEach(m => lembarExcel(wb, m));
  return wb.xlsx.writeBuffer();
}
async function unduhExcel(models, nama) {
  const buf = await bukuExcel(models);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([buf], { type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
  a.download = nama + ".xlsx"; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
function lembarExcel(wb, m) {
  const bulan = m.jenis === "bulan", kol = [].concat(...m.grup.map(g => g.kol));
  const ws = wb.addWorksheet(m.lembar, {
    pageSetup:{ paperSize:14, orientation:"landscape", fitToPage:true, fitToWidth:1, fitToHeight:1, horizontalCentered:true,
      margins:{ left:.08, right:.3, top:.47, bottom:.25, header:0, footer:.1 } },
    views:[{ showGridLines:false }]
  });
  const cAwal = 3, cAkhir = cAwal + kol.length - 1, cS = cAkhir + 1, cA = cS + 2, cHari = bulan ? cA + 1 : 0, cPct = bulan ? cHari + 1 : cA + 1, n = cPct;
  ws.getColumn(1).width = 4; ws.getColumn(2).width = 4.5; ws.getColumn(3).width = bulan ? 34 : 28;
  for (let c = cAwal; c <= cAkhir; c++) ws.getColumn(c + 1).width = bulan ? Math.max(4.2, 90 / kol.length) : Math.max(3.4, 108 / kol.length);
  [cS, cS + 1, cA].forEach(c => ws.getColumn(c + 1).width = 4.5);
  if (bulan) ws.getColumn(cHari + 1).width = 6;
  ws.getColumn(cPct + 1).width = 7;
  // sedikit dilebarkan supaya lembar pas selebar kertas, sehingga tulisan kaki menempel di tepi
  for (let c = 1; c <= n + 1; c++) ws.getColumn(c).width *= 1.09;

  const garis = { style:"thin", color:{ argb:"FF555555" } }, bingkai = { top:garis, left:garis, bottom:garis, right:garis };
  const abu = { type:"pattern", pattern:"solid", fgColor:{ argb:"FFC9C9CF" } };
  const huruf = o => Object.assign({ name:"Arial", size:6.5 }, o);
  const isi = (r, c, v, o) => {
    const s = ws.getCell(r, c + 1); o = o || {};
    s.value = v; s.font = huruf(o.font); s.alignment = { horizontal:o.rata || "center", vertical:"middle", shrinkToFit:!!o.susut };
    if (o.garis !== false) s.border = bingkai;
    if (o.abu) s.fill = abu;
    return s;
  };
  const gabung = (r1, c1, r2, c2) => ws.mergeCells(r1, c1 + 1, r2, c2 + 1);   // kolom paling kiri khusus tulisan kaki
  const bebas = (r, c1, c2, v, o) => { if (c2 > c1) gabung(r, c1, r, c2); return isi(r, c1, v, Object.assign({ garis:false }, o)); };

  bebas(1, 1, n, m.judul, { font:{ size:14, bold:true } });
  bebas(2, 1, n, SEKOLAH, { font:{ size:13 } });
  ws.getRow(1).height = 19; ws.getRow(2).height = 18; ws.getRow(4).height = 16;
  bebas(4, 1, 2, m.kiri[0] + m.kiri[1], { rata:"left", font:{ size:11, bold:true } });
  bebas(4, Math.max(cAwal, n - 11), n, "Tahun Ajaran " + m.ta, { rata:"right", font:{ size:11, bold:true } });

  const T = { font:{ bold:true } };
  isi(5, 1, "No", T); gabung(5, 1, 6, 1); isi(5, 2, "Nama Siswa", T); gabung(5, 2, 6, 2);
  let c = cAwal;
  m.grup.forEach(g => {
    isi(5, c, g.nama, T); if (g.kol.length > 1) gabung(5, c, 5, c + g.kol.length - 1);
    g.kol.forEach(k => isi(6, c++, k.h, { font:{ bold:true }, abu:k.off }));
  });
  isi(5, cS, "Jumlah", T); gabung(5, cS, 5, cA);
  ["S","I","A"].forEach((v, i) => isi(6, cS + i, v, T));
  if (bulan) { isi(5, cHari, "Hari", T); gabung(5, cHari, 6, cHari); }
  isi(5, cPct, "Hadir", T); gabung(5, cPct, 6, cPct);

  const awal = 7, kolom = k => hurufKol(k + 1), L = kolom(cAwal), R = kolom(cAkhir);
  m.rows.forEach((r, i) => {
    const b = awal + i;
    isi(b, 1, i + 1); isi(b, 2, r.nama, { rata:"left", susut:true });
    r.sel.forEach((v, j) => isi(b, cAwal + j, kol[j].off ? null : v === "" ? null : v === "\u2022" ? "\u00B7" : v, { abu:kol[j].off }));
    ["S","I","A"].forEach((v, k) => {
      const rumus = bulan ? m.grup.map((g, gi) => kolom(cAwal + gi * 3 + k) + b).join(",") : "";
      const s = isi(b, cS + k, { formula: bulan ? `SUM(${rumus})` : `COUNTIF(${L}${b}:${R}${b},"${v}")`, result:r.c[v] });
      s.numFmt = '0;-0;"-"';
    });
    if (bulan) { r.sel.forEach((v, j) => ws.getCell(b, cAwal + j + 1).numFmt = '0;-0;"-"'); isi(b, cHari, r.n); ws.getCell(b, cHari + 1).numFmt = "0"; }
    const sia = `SUM(${kolom(cS)}${b}:${kolom(cA)}${b})`, terisi = bulan ? `${kolom(cHari)}${b}` : `COUNTA(${L}${b}:${R}${b})`;
    const p = isi(b, cPct, { formula:`IF(${terisi}=0,"-",(${terisi}-${sia})/${terisi})`, result: r.n ? (r.n - r.c.S - r.c.I - r.c.A) / r.n : "-" });
    p.numFmt = "0%";
    ws.getRow(b).height = 12;
  });

  let b = awal + m.rows.length;
  const ket = "Keterangan: " + (bulan ? "" : "\u00B7 = Hadir  |  ") + "S = Sakit  |  I = Izin  |  A = Alpa" + (m.adaLibur ? "  |  Abu-abu = Libur" : "");
  bebas(b, 1, cAwal + Math.floor(kol.length * .6), ket, { rata:"left", font:{ size:9 } });
  bebas(b, Math.max(cAwal + Math.floor(kol.length * .6) + 1, n - 11), n, m.kananBawah.join(""), { rata:"right", font:{ size:9 } });
  b += 1;
  const kanan = n - 7;   // tanda tangan dekat tepi kiri dan kanan tabel
  const ttdBaris = (baris, f, o) => { const g = Object.assign({ font:{ size:11 } }, o); bebas(baris, 1, 2, f(m.ttd[0]), g); bebas(baris, kanan, n, f(m.ttd[1]), g); };
  ttdBaris(b, t => t.atas[0]); ttdBaris(b + 1, t => t.atas[1]);
  ttdBaris(b + 5, t => t.nama || "..............................", { font:{ size:11, bold:true, underline:true } });
  ttdBaris(b + 6, t => "NIP. " + (t.nip || ".............................."));
  for (let i = 0; i <= 6; i++) ws.getRow(b + i).height = i < 2 ? 15 : i < 5 ? 14 : 15;
  [1, kanan].forEach(k => { ws.getCell(b + 5, k + 1).alignment = { horizontal:"center", vertical:"bottom" }; ws.getCell(b + 6, k + 1).alignment = { horizontal:"center", vertical:"top" }; });
  // tulisan kaki tegak di tepi kiri halaman, di luar tabel
  ws.mergeCells(Math.max(7, b - 14), 1, b + 6, 1);
  const kaki = ws.getCell(Math.max(7, b - 14), 1);
  kaki.value = KAKI; kaki.font = huruf({ size:6, color:{ argb:"FF8E8E93" } });
  kaki.alignment = { textRotation:-90, horizontal:"left", vertical:"bottom" };
  ws.pageSetup.printArea = `A1:${hurufKol(n + 1)}${b + 6}`;
}

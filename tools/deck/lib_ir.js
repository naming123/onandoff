// ㈜시차 ON & OFF 브랜드 슬라이드 라이브러리 (IR, TIPS 제안서 공용)
// 참고 IR(MEDAI, 큐심플러스, Lunit) 문법: 상단 남색 띠 + 소제목 박스 + 개조식 + 근거 → 화살표 → 결론 박스
const pptxgen = require("pptxgenjs");
const fs = require("fs");

const C = {
  NAVY: "1D2A3F", NAVY2: "2A3B57", NAVY3: "3E5373", ORANGE: "EE6A1F", ORL: "FF9356", ORSOFT: "FCE3D2",
  INK: "152033", BODY: "3E4A5C", MUTED: "7A8596", LINE: "D9DEE6", BG: "F3F5F8", BG2: "E9EDF3", GREY: "7C8796",
  WHITE: "FFFFFF", EX: "2F6FDB", GREEN: "17905F", SLEEP: "B9C2CF",
};
const F = "Noto Sans CJK KR";
const SW = 13.333, SH = 7.5, MX = 0.45, CW = SW - 2 * MX;

function make(opt = {}) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = opt.title || "ON & OFF";
  const ctx = { pres, page: 0, figN: 0, tabN: 0, footer: opt.footer || "㈜시차  |  IR Deck 2026", tagline: opt.tagline || "Keep your rhythm, shift after shift." };
  ctx.fig = () => `그림 ${++ctx.figN}.`;
  ctx.tab = () => `표 ${++ctx.tabN}.`;
  return ctx;
}

// ---------- text ----------
function R(t, o = {}) { return { text: t, options: o }; }
function ex(t, o = {}) { return [R("{예시} ", Object.assign({}, o, { bold: true, color: C.EX })), R(t, o)]; }
function t(s, text, o) {
  s.addText(text, Object.assign({ fontFace: F, fontSize: 11, color: C.BODY, margin: 0, isTextBox: true, valign: "top", lineSpacingMultiple: 1.15, paraSpaceAfter: 2 }, o));
}
function lines(arr) { // [[runs],[runs]] → runs with breaks
  const out = [];
  arr.forEach((ln, i) => {
    const runs = Array.isArray(ln) ? ln : [R(ln)];
    runs.forEach((r, j) => out.push({ text: r.text, options: Object.assign({}, r.options || {}, (j === runs.length - 1 && i < arr.length - 1) ? { breakLine: true } : {}) }));
  });
  return out;
}
function bl(arr, o = {}) { // bullet list, item = string | runs | {sub:[...]}
  const out = [];
  arr.forEach((it, i) => {
    const sub = (it && typeof it === "object" && !Array.isArray(it)) ? it.sub : undefined; // 주의: 문자열의 .sub는 String 메서드
    const runs = sub ? (Array.isArray(it.text) ? it.text : [R(it.text)]) : (Array.isArray(it) ? it : [R(it)]);
    runs.forEach((r, j) => {
      const op = Object.assign({}, r.options || {});
      if (j === 0) op.bullet = sub ? { code: "2013", indent: 14 } : { code: o.code || "25AA", indent: 14 };
      if (j === 0 && sub) op.indentLevel = 1;
      if (j === runs.length - 1 && i < arr.length - 1) op.breakLine = true;
      out.push({ text: r.text, options: op });
    });
  });
  return out;
}

// ---------- slide frames ----------
function slide(ctx, category, opt = {}) {
  const s = ctx.pres.addSlide(); ctx.page++;
  s.background = { color: C.WHITE };
  s.addShape(ctx.pres.shapes.RECTANGLE, { x: 0, y: 0, w: SW, h: 0.66, fill: { color: C.NAVY }, line: { color: C.NAVY, width: 0 } });
  s.addShape(ctx.pres.shapes.RECTANGLE, { x: 0, y: 0.66, w: SW, h: 0.04, fill: { color: C.ORANGE }, line: { color: C.ORANGE, width: 0 } });
  t(s, category, { x: MX, y: 0.08, w: 9.2, h: 0.5, fontSize: 19, bold: true, color: C.WHITE, valign: "middle" });
  t(s, opt.tagline || ctx.tagline, { x: 8.6, y: 0.08, w: 4.28, h: 0.5, fontSize: 9.5, italic: true, color: "AFC0D8", align: "right", valign: "middle" });
  s.addShape(ctx.pres.shapes.LINE, { x: MX, y: 7.05, w: CW, h: 0, line: { color: C.LINE, width: 0.75 } });
  t(s, ctx.footer, { x: MX, y: 7.1, w: 6, h: 0.28, fontSize: 8.5, color: C.MUTED, valign: "middle" });
  t(s, [R("ON ", { bold: true, color: C.NAVY }), R("& ", { bold: true, color: C.ORANGE }), R("OFF", { bold: true, color: C.NAVY }), R("   " + ctx.page, { color: C.MUTED })], { x: 10.4, y: 7.1, w: 2.48, h: 0.28, fontSize: 9.5, align: "right", valign: "middle" });
  return s;
}
function estW(text, pt) { // 대략적 글자 폭(인치)
  let em = 0;
  for (const ch of String(text)) {
    const c = ch.codePointAt(0);
    if (c >= 0x1100 && c <= 0xFFDC) em += 0.97; else if (ch === " ") em += 0.28; else if (/[A-Z0-9]/.test(ch)) em += 0.62; else if (/[a-z]/.test(ch)) em += 0.53; else em += 0.36;
  }
  return em * pt / 72;
}
function label(ctx, s, text, opt = {}) { // MEDAI식 소제목 박스
  const x = opt.x ?? MX, y = opt.y ?? 0.9, w = opt.w ?? Math.min(CW, 0.3 + estW(text, 14)), h = 0.42;
  t(s, text, { x: x + 0.08, y, w: w, h, fontSize: 14, bold: true, color: C.NAVY, valign: "middle" });
  s.addShape(ctx.pres.shapes.LINE, { x, y: y + h + 0.02, w: w + 0.1, h: 0, line: { color: C.NAVY, width: 1.75 } });
  return y + h + 0.12;
}
function divider(ctx, en, ko, num) {
  const s = ctx.pres.addSlide(); ctx.page++;
  s.background = { color: C.NAVY };
  s.addShape(ctx.pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.22, h: SH, fill: { color: C.ORANGE }, line: { color: C.ORANGE, width: 0 } });
  t(s, num, { x: 1.2, y: 2.2, w: 3, h: 0.6, fontSize: 18, bold: true, color: C.ORL });
  t(s, en, { x: 1.2, y: 2.85, w: 11, h: 0.9, fontSize: 40, bold: true, color: C.WHITE });
  t(s, ko, { x: 1.2, y: 3.8, w: 11, h: 0.5, fontSize: 18, color: "AFC0D8" });
  s.addShape(ctx.pres.shapes.LINE, { x: 1.2, y: 4.55, w: 2.2, h: 0, line: { color: C.ORANGE, width: 2 } });
  t(s, [R("ON ", { bold: true, color: C.WHITE }), R("& ", { bold: true, color: C.ORANGE }), R("OFF", { bold: true, color: C.WHITE })], { x: 10.4, y: 6.85, w: 2.48, h: 0.3, fontSize: 11, align: "right" });
  return s;
}

// ---------- blocks ----------
function box(ctx, s, x, y, w, h, o = {}) {
  s.addShape(o.round ? ctx.pres.shapes.ROUNDED_RECTANGLE : ctx.pres.shapes.RECTANGLE, Object.assign({ x, y, w, h, fill: { color: o.fill || C.WHITE }, line: { color: o.line || C.LINE, width: o.lw ?? 1 } }, o.round ? { rectRadius: o.round } : {}, o.shadow ? { shadow: { type: "outer", blur: 6, offset: 2, angle: 90, color: "1D2A3F", opacity: 0.18 } } : {}));
}
function navyBox(ctx, s, x, y, w, h, runs, o = {}) {
  box(ctx, s, x, y, w, h, { fill: C.NAVY, line: C.NAVY });
  t(s, runs, { x: x + 0.25, y: y + 0.08, w: w - 0.5, h: h - 0.16, fontSize: o.size || 14, bold: true, color: C.WHITE, valign: "middle", align: o.align || "left", lineSpacingMultiple: 1.2 });
}
function greyBox(ctx, s, x, y, w, h, runs, o = {}) {
  box(ctx, s, x, y, w, h, { fill: C.GREY, line: C.GREY });
  t(s, runs, { x: x + 0.25, y: y + 0.08, w: w - 0.5, h: h - 0.16, fontSize: o.size || 12.5, color: C.WHITE, valign: "middle", align: o.align || "left", lineSpacingMultiple: 1.2 });
}
function tri(ctx, s, cx, y, w = 0.62, h = 0.42, color = C.NAVY) {
  s.addShape(ctx.pres.shapes.ISOSCELES_TRIANGLE, { x: cx - w / 2, y, w, h, rotate: 180, fill: { color }, line: { color, width: 0 } });
}
function arrowR(ctx, s, x, y, w = 0.3, h = 0.28, color = C.ORANGE) {
  s.addShape(ctx.pres.shapes.RIGHT_ARROW, { x, y, w, h, fill: { color }, line: { color, width: 0 } });
}
function chip(ctx, s, x, y, w, text, o = {}) {
  box(ctx, s, x, y, w, 0.3, { fill: o.fill || C.NAVY, line: o.fill || C.NAVY, round: 0.15 });
  t(s, text, { x, y, w, h: 0.3, fontSize: o.size || 10, bold: true, color: o.color || C.WHITE, align: "center", valign: "middle" });
}
function stat(ctx, s, x, y, w, h, value, unit, labelText, sub, o = {}) {
  box(ctx, s, x, y, w, h, { fill: o.fill || C.BG, line: o.fill || C.BG });
  t(s, labelText, { x: x + 0.2, y: y + 0.14, w: w - 0.4, h: 0.3, fontSize: 10.5, bold: true, color: C.BODY });
  t(s, [R(value, { fontSize: o.vsize || 28, bold: true, color: o.vcolor || C.NAVY }), R((unit || ""), { fontSize: 13, bold: true, color: o.vcolor || C.NAVY })], { x: x + 0.2, y: y + 0.45, w: w - 0.4, h: 0.62, valign: "middle" });
  if (sub) t(s, sub, { x: x + 0.2, y: y + 1.1, w: w - 0.4, h: h - 1.18, fontSize: 9, color: C.MUTED });
}
function news(ctx, s, x, y, w, h, outlet, date, head, sub) {
  box(ctx, s, x, y, w, h, { fill: C.WHITE, line: C.LINE, shadow: true });
  s.addShape(ctx.pres.shapes.RECTANGLE, { x, y, w: 0.07, h, fill: { color: C.ORANGE }, line: { color: C.ORANGE, width: 0 } });
  t(s, head, { x: x + 0.25, y: y + 0.12, w: w - 0.4, h: 0.62, fontSize: 13.5, bold: true, color: C.INK, valign: "middle" });
  if (sub) t(s, sub, { x: x + 0.25, y: y + 0.74, w: w - 0.4, h: h - 1.1, fontSize: 10, color: C.BODY });
  t(s, `${outlet}  |  ${date}`, { x: x + 0.25, y: y + h - 0.34, w: w - 0.4, h: 0.26, fontSize: 8.5, color: C.MUTED });
}
const CELL = { fontFace: F, fontSize: 10, color: C.BODY, valign: "middle", margin: [0.03, 0.08, 0.03, 0.08] };
function table(ctx, s, rows, o) {
  const hl = o.hl || [];
  const data = rows.map((r, ri) => r.map((c, ci) => {
    const cell = (c && c.text !== undefined && !Array.isArray(c)) ? c : { text: c };
    let op = Object.assign({}, CELL);
    if (ri === 0) op = Object.assign(op, { bold: true, color: C.WHITE, fill: { color: hl.includes(ci) ? C.ORANGE : C.NAVY }, align: "center" });
    else {
      if (o.zebra !== false && ri % 2 === 0) op.fill = { color: "F7F8FA" };
      if (hl.includes(ci)) op = Object.assign(op, { bold: true, color: C.INK, fill: { color: "FFF4EC" } });
      if (o.firstBold && ci === 0) op = Object.assign(op, { bold: true, color: C.INK });
      if (o.center && ci > 0 && !(o.leftCols || []).includes(ci)) op.align = "center";
    }
    return { text: cell.text, options: Object.assign(op, cell.options || {}) };
  }));
  s.addTable(data, Object.assign({ border: { type: "solid", pt: 0.75, color: C.LINE }, autoPage: false }, o));
  if (o.hlBox) { // 우리 열 강조 테두리
    const [cx, cw] = o.hlBox; const hh = o.rowH.reduce((a, b) => a + b, 0);
    s.addShape(ctx.pres.shapes.RECTANGLE, { x: cx, y: o.y, w: cw, h: hh, fill: { type: "none" }, line: { color: C.ORANGE, width: 2 } });
  }
}
function capt(ctx, s, y, text, x = MX, w = CW) { t(s, text, { x, y, w, h: 0.26, fontSize: 9, color: C.MUTED, align: "center", valign: "top" }); }
function foot(ctx, s, items, bottom = 6.98) {
  const runs = [];
  items.forEach(([m, txt], i) => { if (m) runs.push(R(m + " ", { color: C.ORANGE, bold: true })); runs.push(R(txt, i < items.length - 1 ? { breakLine: true } : {})); });
  const h = 0.18 * items.length + 0.06;
  t(s, runs, { x: MX, y: bottom - h, w: CW, h, fontSize: 8, color: C.MUTED, valign: "bottom", lineSpacingMultiple: 1.0, paraSpaceAfter: 0 });
}
function phone(ctx, s, file, x, y, h, o = {}) {
  const w = h * 390 / 844;
  box(ctx, s, x - 0.05, y - 0.05, w + 0.1, h + 0.1, { fill: C.WHITE, line: "C9D0DA", round: 0.14, shadow: o.shadow !== false });
  if (fs.existsSync(file)) s.addImage({ path: file, x, y, w, h });
  return w;
}
// 가로 막대 (값 표시, 선택적 기준선)
function hbars(ctx, s, x, y, w, data, o) {
  const lw = o.labelW, bw = w - lw - 0.7, rh = o.rowH || 0.42, max = o.max;
  data.forEach((d, i) => {
    const yy = y + i * rh;
    t(s, d.label, { x, y: yy, w: lw - 0.12, h: rh, fontSize: 10, color: d.lc || C.INK, align: "right", valign: "middle" });
    const L = Math.max(0.03, bw * d.value / max);
    s.addShape(ctx.pres.shapes.RECTANGLE, { x: x + lw, y: yy + rh * 0.18, w: L, h: rh * 0.64, fill: { color: d.color || C.NAVY }, line: { color: d.color || C.NAVY, width: 0 } });
    t(s, (o.fmt ? o.fmt(d.value) : String(d.value)) + (d.note ? "  " + d.note : ""), { x: x + lw + L + 0.08, y: yy, w: 3, h: rh, fontSize: 10, bold: true, color: d.color === C.ORANGE ? C.ORANGE : C.INK, valign: "middle" });
    if (o.targets && o.targets[i] != null) { const tx0 = x + lw + bw * o.targets[i] / max; s.addShape(ctx.pres.shapes.LINE, { x: tx0, y: yy + 0.03, w: 0, h: rh - 0.06, line: { color: C.INK, width: 1.5, dashType: "dash" } }); }
  });
  const ay = y + data.length * rh + 0.02;
  s.addShape(ctx.pres.shapes.LINE, { x: x + lw, y: ay, w: bw, h: 0, line: { color: C.MUTED, width: 0.75 } });
  (o.ticks || []).forEach(v => { const xx = x + lw + bw * v / max; t(s, o.tickFmt ? o.tickFmt(v) : String(v), { x: xx - 0.35, y: ay + 0.04, w: 0.7, h: 0.2, fontSize: 8, color: C.MUTED, align: "center" }); });
  if (o.xTitle) t(s, o.xTitle, { x: x + lw, y: ay + 0.24, w: bw, h: 0.22, fontSize: 9, color: C.BODY, align: "center" });
  return ay + 0.5;
}
// 세로 누적 막대 (연도별 매출 등)
function vbars(ctx, s, x, y, w, h, cats, series, o) {
  // series: [{name, color, values[]}] stacked
  const n = cats.length, gap = w / n, bw = gap * 0.5, max = o.max, base = y + h;
  s.addShape(ctx.pres.shapes.LINE, { x, y: base, w, h: 0, line: { color: C.MUTED, width: 0.75 } });
  cats.forEach((c, i) => {
    let acc = 0; const cx = x + gap * i + (gap - bw) / 2;
    series.forEach(se => {
      const v = se.values[i]; const hh = h * v / max;
      if (hh > 0.005) s.addShape(ctx.pres.shapes.RECTANGLE, { x: cx, y: base - (acc + hh), w: bw, h: hh, fill: { color: se.color }, line: { color: se.color, width: 0 } });
      acc += hh;
    });
    const tot = series.reduce((a, se) => a + se.values[i], 0);
    t(s, o.fmt(tot), { x: cx - 0.4, y: base - acc - 0.32, w: bw + 0.8, h: 0.28, fontSize: 11, bold: true, color: C.INK, align: "center" });
    t(s, c, { x: cx - 0.3, y: base + 0.05, w: bw + 0.6, h: 0.24, fontSize: 10, color: C.BODY, align: "center" });
  });
  if (o.xTitle) t(s, o.xTitle, { x, y: base + 0.3, w, h: 0.22, fontSize: 9, color: C.BODY, align: "center" });
  if (o.yTitle) t(s, o.yTitle, { x: x - 0.75, y: y + h / 2 - 0.12, w: 0.7, h: 0.24, fontSize: 9, color: C.BODY, align: "center" });
  // legend
  let lx = x;
  series.forEach(se => { s.addShape(ctx.pres.shapes.RECTANGLE, { x: lx, y: y - 0.05, w: 0.16, h: 0.16, fill: { color: se.color }, line: { color: se.color, width: 0 } }); t(s, se.name, { x: lx + 0.22, y: y - 0.1, w: 1.35, h: 0.26, fontSize: 9, color: C.BODY, valign: "middle" }); lx += 1.6; });
}
module.exports = { estW, C, F, SW, SH, MX, CW, make, R, ex, t, lines, bl, slide, label, divider, box, navyBox, greyBox, tri, arrowR, chip, stat, news, table, capt, foot, phone, hbars, vbars };

// ㈜시차 ON & OFF IR 발표자료 (기말 제출용). node build_ir.js → ONOFF_IR.pptx
// 사실과 숫자는 /home/claude/v2/FACTS.md, 용어는 /home/claude/v2/SPEC.md 용어집만 쓴다.
const L = require("./lib_ir.js");
const { C, SW, SH, MX, CW, R, ex, t, lines, bl, slide, label, divider, box, navyBox, greyBox, tri, arrowR, chip, stat, news, table, capt, foot, phone, hbars, vbars } = L;
const SHOT = n => `/home/claude/v2/shots/${n}.png`;
const FIG = n => `/home/claude/v2/deck/figs/${n}`;
const EXL = "A9CBFF"; // 어두운 바탕 위 {예시}
const exL = (s, o = {}) => [R("{예시} ", Object.assign({}, o, { bold: true, color: EXL })), R(s, o)];

function build(PM) {
  const ctx = L.make({ title: "ON & OFF IR Deck", footer: "㈜시차  |  ON & OFF IR Deck  |  2026.12", tagline: "" });
  const P = {};
  const pg = k => (PM[k] ? String(PM[k]) : "0");
  const RECT = ctx.pres.shapes.RECTANGLE, LINE = ctx.pres.shapes.LINE, OVAL = ctx.pres.shapes.OVAL;
  const S = (cat, en) => slide(ctx, cat, { tagline: en });
  const H = (s, text, x, y, w, o = {}) => { // 작은 제목 + 밑줄
    t(s, text, { x, y, w, h: 0.32, fontSize: o.size || 12.5, bold: true, color: o.color || C.NAVY, valign: "middle" });
    s.addShape(LINE, { x, y: y + 0.36, w, h: 0, line: { color: o.lc || C.LINE, width: 1 } });
    return y + 0.46;
  };
  const arrowLine = (s, x1, y1, x2, y2, o = {}) => {
    const x = Math.min(x1, x2), y = Math.min(y1, y2), w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);
    const ln = { color: o.color || C.NAVY, width: o.width || 1.5 };
    if (!o.noArrow) ln.endArrowType = "triangle";
    if (o.begin) ln.beginArrowType = "triangle";
    if (o.dash) ln.dashType = o.dash;
    s.addShape(LINE, { x, y, w, h, flipH: x2 < x1, flipV: y2 < y1, line: ln });
  };
  const quote = (s, x, y, w, h, runs, who) => {
    box(ctx, s, x, y, w, h, { fill: C.BG, line: C.BG });
    s.addShape(RECT, { x, y, w: 0.06, h, fill: { color: C.ORANGE }, line: { color: C.ORANGE, width: 0 } });
    t(s, runs, { x: x + 0.2, y: y + 0.08, w: w - 0.32, h: h - 0.38, fontSize: 11, italic: true, color: C.INK, valign: "middle" });
    t(s, who, { x: x + 0.2, y: y + h - 0.3, w: w - 0.32, h: 0.24, fontSize: 9, color: C.MUTED });
  };
  const card = (s, x, y, w, h, title, body, o = {}) => {
    box(ctx, s, x, y, w, h, { fill: o.fill || C.WHITE, line: o.line || C.LINE, lw: o.lw || 1 });
    if (o.bar) s.addShape(RECT, { x, y, w, h: 0.06, fill: { color: o.bar }, line: { color: o.bar, width: 0 } });
    t(s, title, { x: x + 0.18, y: y + 0.14, w: w - 0.36, h: 0.32, fontSize: o.tsize || 12, bold: true, color: o.tcolor || C.NAVY, valign: "middle" });
    t(s, body, { x: x + 0.18, y: y + 0.52, w: w - 0.36, h: h - 0.62, fontSize: o.size || 10, color: C.BODY });
  };
  const exNote = (s, y = 6.74) => t(s, [R("{예시} ", { bold: true, color: C.EX }), R("파란 표시는 12월 인터뷰와 v2 테스트에서 실제 값으로 바꿀 자리입니다 (현재는 예상값).")], { x: MX, y, w: CW, h: 0.24, fontSize: 8.5, color: C.MUTED });

  // ───────────── 1. 표지 ─────────────
  {
    const s = ctx.pres.addSlide(); ctx.page++;
    s.background = { color: C.WHITE };
    s.addShape(RECT, { x: 0, y: 0, w: 6.25, h: SH, fill: { color: C.NAVY }, line: { color: C.NAVY, width: 0 } });
    s.addShape(RECT, { x: 6.25, y: 0, w: SW - 6.25, h: SH, fill: { color: C.BG }, line: { color: C.BG, width: 0 } });
    s.addShape(RECT, { x: 6.25, y: 0, w: 0.06, h: SH, fill: { color: C.ORANGE }, line: { color: C.ORANGE, width: 0 } });
    t(s, "IR DECK  |  2026.12", { x: 0.8, y: 0.95, w: 5, h: 0.3, fontSize: 11, bold: true, color: C.ORL, charSpacing: 2 });
    t(s, [R("ON ", { color: C.WHITE }), R("& ", { color: C.ORANGE }), R("OFF", { color: C.WHITE })], { x: 0.8, y: 1.35, w: 5.3, h: 1.05, fontSize: 56, bold: true, valign: "middle" });
    t(s, "교대근무자를 위한 AI 리듬 코치", { x: 0.8, y: 2.55, w: 5.3, h: 0.55, fontSize: 24, bold: true, color: C.WHITE, valign: "middle" });
    s.addShape(LINE, { x: 0.8, y: 3.32, w: 1.4, h: 0, line: { color: C.ORANGE, width: 2.5 } });
    t(s, "근무표를 넣으면, 몸의 시계를 맞춰 드려요", { x: 0.8, y: 3.5, w: 5.3, h: 0.4, fontSize: 15, color: "C9D5E6", valign: "middle" });
    t(s, lines([[R("㈜시차 (SICHA Inc.)", { bold: true, color: C.WHITE, fontSize: 14 })], [R("Team#5 시차  |  오승민, 심채영, 정연우", { color: "C9D5E6", fontSize: 11 })]]), { x: 0.8, y: 5.35, w: 5.3, h: 0.75 });
    t(s, "AAA725 기업가정신과 기술창업  |  기말 IR 발표자료", { x: 0.8, y: 6.4, w: 5.3, h: 0.3, fontSize: 10, color: "8FA3BF" });
    phone(ctx, s, SHOT("03_roster"), 6.85, 1.6, 4.6);
    phone(ctx, s, SHOT("06_week"), 10.6, 1.6, 4.6);
    phone(ctx, s, SHOT("05_today"), 8.42, 0.85, 5.8);
  }

  // ───────────── 2. 목차 ─────────────
  let tocSlide;
  {
    const s = S("목차", "Contents"); tocSlide = s;
    t(s, "Contents", { x: 0.8, y: 1.25, w: 4, h: 0.8, fontSize: 40, bold: true, color: C.NAVY });
    s.addShape(LINE, { x: 0.8, y: 2.15, w: 1.2, h: 0, line: { color: C.ORANGE, width: 2.5 } });
    t(s, "ON & OFF 기말 IR", { x: 0.8, y: 2.3, w: 4, h: 0.4, fontSize: 15, color: C.BODY });
    box(ctx, s, 0.8, 4.35, 3.85, 2.25, { fill: C.BG, line: C.BG });
    t(s, "읽는 법", { x: 1.0, y: 4.48, w: 3.5, h: 0.3, fontSize: 11.5, bold: true, color: C.NAVY });
    t(s, bl([
      [R("{예시}", { bold: true, color: C.EX }), R(" 파란 표시: 12월 인터뷰와 v2 테스트 뒤 실제 값으로 바꿀 예상값")],
      "재무와 일정: 가정 (법인 설립 2027년 1월, TIPS(민간 투자 주도형 기술창업 지원) 운영사 고려대학교기술지주(주))",
      "출처: 각 쪽 각주와 부록 7",
    ]), { x: 1.0, y: 4.85, w: 3.5, h: 1.65, fontSize: 10, paraSpaceAfter: 5 });
  }
  const tocItems = [
    ["01", "중간 발표 피드백과 피벗", "Feedback & Pivot", "s01"],
    ["02", "배경 및 문제", "Background & Problem", "s02"],
    ["03", "해결책: 제품과 기술", "Solution & Technology", "s03"],
    ["04", "경쟁 현황과 차별점", "Competition", "s04"],
    ["05", "검증 결과", "Traction & Validation", "s05"],
    ["06", "비즈니스 모델과 시장", "Business Model & Market", "s06"],
    ["07", "사업화 계획과 재무", "Plan & Financials", "s07"],
    ["08", "팀과 회사", "Team & Company", "s08"],
    ["09", "투자 요청", "Investment", "s09"],
    ["부록", "디자인 씽킹 과정, 엔진 규칙, 출처", "Appendix", "app"],
  ];
  {
    const s = tocSlide, x0 = 5.3, w = SW - MX - x0, rh = 0.55;
    tocItems.forEach((it, i) => {
      const y = 1.05 + i * rh;
      t(s, it[0], { x: x0, y, w: 0.8, h: rh, fontSize: it[0] === "부록" ? 14 : 18, bold: true, color: C.ORANGE, valign: "middle" });
      t(s, [R(it[1], { fontSize: 14.5, bold: true, color: C.NAVY }), R("   " + it[2], { fontSize: 10, color: C.MUTED })], { x: x0 + 0.85, y, w: w - 1.6, h: rh, valign: "middle" });
      t(s, pg(it[3]), { x: x0 + w - 0.7, y, w: 0.7, h: rh, fontSize: 13, color: C.BODY, align: "right", valign: "middle" });
      s.addShape(LINE, { x: x0, y: y + rh, w, h: 0, line: { color: C.LINE, width: 0.75 } });
    });
  }

  // ───────────── 01 피드백과 피벗 ─────────────
  divider(ctx, "Feedback & Pivot", "중간 발표 피드백과 피벗", "01"); P.s01 = ctx.page;
  {
    const s = S("중간 발표 피드백과 피벗", "Feedback & Pivot"); P.feedback = ctx.page;
    label(ctx, s, "중간 발표 피드백 반영 요약");
    const rows = [
      ["구분", "받은 피드백, 발견한 문제", "다시 확인한 사실", "이번 IR에서 바뀐 것", "쪽"],
      ["교수님 피드백\n(중간 발표)", "\"교대근무에 대한 수요가 없을 수도 있다\"", "v1은 팀 경험에서 출발\n응답 15명 중 교대근무자는 5명뿐", "외부 통계와 연구로 수요 재확인\n교대근무자 약 260만 명 중 32.2%가 수면장애 위험군", pg("market")],
      ["교수님 피드백\n(중간 발표)", "\"제대로 된 피드백이 아니었을 수도 있다\"", "응답 15명 중 10명이 소개\n비소개 응답은 5명뿐", "비소개 응답 50% 이상을 기준으로 재검증\n말 대신 행동(근무 등록, 알림 신청, Plus 클릭) 측정", pg("v2test")],
      ["교수님 피드백\n(10월 12일)", "\"파이를 먼저 줄여서 시작해라\"", "고객군 A, B, C, D를 한 번에 겨냥", "핵심 고객을 교대근무자(B)로 좁힘\n격무 직장인(A)과 비정형 연구직(C)은 확장 시장", pg("market")],
      ["팀 진단\n(v1 데이터)", "관심 → 채팅 → 약속까지 간 사람 0명", "교대근무자는 연애 전용 기능에 0표\n아쉬운 점 5개 모두 근무표와 시차 이야기", "제품을 매칭에서 리듬 코치로 피벗\nv1 기능 3개는 이름을 바꿔 이어 씀", pg("v1")],
      ["팀 진단\n(v1 가격)", "월 29,900원의 근거 부족", "비소개 5명 중 3명이 \"결제 안 한다\"", "무료 핵심 기능 + Plus 월 4,900원\n+ 단체 구독(병원, 공장)", pg("bm")],
    ];
    table(ctx, s, rows, { x: MX, y: 1.48, w: CW, colW: [1.45, 2.75, 3.3, 4.13, 0.8], rowH: [0.36, 0.7, 0.7, 0.7, 0.7, 0.7], firstBold: true, fontSize: 10 });
    capt(ctx, s, 1.48 + 0.36 + 3.5 + 0.06, `${ctx.tab()} 중간 발표 피드백과 v1 데이터에서 찾은 문제, 그리고 이번 IR의 반영 내용`);
    navyBox(ctx, s, MX, 5.85, CW, 0.78, [R("고객은 v1의 교대근무자(B)로 좁히고, 문제는 다시 정의  →  "), R("만날 사람이 아니라, 만날 수 있는 컨디션", { color: C.ORL })], { size: 16, align: "center" });
  }
  {
    const s = S("중간 발표 피드백과 피벗", "Feedback & Pivot"); P.pivot = ctx.page;
    label(ctx, s, "피벗: 고객은 교대근무자로 좁히고, 제품은 매칭에서 리듬 코치로");
    const cy = 1.5, ch = 3.4, cw = 4.1;
    // v1 카드
    box(ctx, s, MX, cy, cw, ch, { fill: C.WHITE, line: C.LINE });
    s.addShape(RECT, { x: MX, y: cy, w: cw, h: 0.48, fill: { color: C.GREY }, line: { color: C.GREY, width: 0 } });
    t(s, "v1  |  중간 발표 (11월)", { x: MX + 0.2, y: cy, w: cw - 0.4, h: 0.48, fontSize: 13, bold: true, color: C.WHITE, valign: "middle" });
    const kv = (items) => { const out = []; items.forEach(([k, v], i) => { out.push({ text: k, options: { bold: true, color: C.NAVY, fontSize: 10.5, breakLine: true } }); (Array.isArray(v) ? v : [R(v)]).forEach((r, j, a) => out.push({ text: r.text, options: Object.assign({ fontSize: 10.5, color: C.BODY }, r.options || {}, (j === a.length - 1 && i < items.length - 1) ? { breakLine: true } : {}) })); }); return out; };
    t(s, kv([
      ["서비스", "교대, 격무 직장인을 위한 리듬 기반 연애 매칭"],
      ["핵심 기능", "리듬 블록 프로필, 겹치는 오프 비교,\n수면시간 무알림 모드, 서류 인증"],
      ["가격", "월 29,900원"],
      ["결과", "응답 15명 중 소개 10명\n관심 → 채팅 → 약속까지 간 사람 0명"],
    ]), { x: MX + 0.2, y: cy + 0.62, w: cw - 0.4, h: ch - 0.75, paraSpaceAfter: 3, lineSpacingMultiple: 1.12 });
    // v2 카드
    const x2 = SW - MX - cw;
    box(ctx, s, x2, cy, cw, ch, { fill: C.WHITE, line: C.NAVY, lw: 1.5 });
    s.addShape(RECT, { x: x2, y: cy, w: cw, h: 0.48, fill: { color: C.NAVY }, line: { color: C.NAVY, width: 0 } });
    t(s, "v2  |  지금 (12월)", { x: x2 + 0.2, y: cy, w: cw - 0.4, h: 0.48, fontSize: 13, bold: true, color: C.WHITE, valign: "middle" });
    t(s, kv([
      ["서비스", "교대근무자 AI 리듬 코치"],
      ["핵심 기능", "오늘의 플랜, 각성도 곡선,\n근무 변경 재설계, 리듬 공유"],
      ["가격", "무료 + Plus 월 4,900원, 단체 구독(병원, 공장)"],
      ["검증", [R("{예시} ", { bold: true, color: C.EX }), R("응답 32명 중 비소개 18명(56%)", { breakLine: true }), ...ex("가설 5개 모두 통과 기준 넘음")]],
    ]), { x: x2 + 0.2, y: cy + 0.62, w: cw - 0.4, h: ch - 0.75, paraSpaceAfter: 3, lineSpacingMultiple: 1.12 });
    // 가운데: 이어 쓴 것
    const mx = MX + cw + 0.25, mw = x2 - mx - 0.25;
    t(s, "v1에서 이어 쓴 것", { x: mx, y: cy, w: mw, h: 0.4, fontSize: 12, bold: true, color: C.NAVY, align: "center", valign: "middle" });
    const maps = [["리듬 블록 프로필", "근무 형태"], ["수면시간 무알림 모드", "리듬 공유의 알림 보류"], ["겹치는 오프 비교", "함께 깨어 있는 시간"]];
    maps.forEach((m, i) => {
      const y = cy + 0.55 + i * 0.72, bw = (mw - 0.5) / 2;
      box(ctx, s, mx, y, bw, 0.56, { fill: C.BG, line: C.BG });
      t(s, m[0], { x: mx + 0.06, y, w: bw - 0.12, h: 0.56, fontSize: 10, color: C.BODY, align: "center", valign: "middle" });
      arrowR(ctx, s, mx + bw + 0.1, y + 0.14, 0.3, 0.28);
      box(ctx, s, mx + bw + 0.5, y, bw, 0.56, { fill: C.WHITE, line: C.ORANGE, lw: 1.25 });
      t(s, m[1], { x: mx + bw + 0.56, y, w: bw - 0.12, h: 0.56, fontSize: 10, bold: true, color: C.NAVY, align: "center", valign: "middle" });
    });
    t(s, [R("뺀 것: ", { bold: true, color: C.INK }), R("새 사람 매칭, 서류 인증, 익명 채팅")], { x: mx, y: cy + 2.75, w: mw, h: 0.5, fontSize: 10, color: C.BODY, align: "center", valign: "middle" });
    // 아래: 과정
    const steps = [["v1 시험하기", "15명 테스트"], ["공감하기로 복귀", "교대근무자 다시 인터뷰"], ["문제 정의", "POV 다시 쓰기"], ["아이디어", "후보 4개 중 선정"], ["프로토타입 v2", "리듬 엔진 구현"], ["v2 시험하기", "비소개 중심 재검증"]];
    const n = steps.length, gap = 0.36, bw = (CW - gap * (n - 1)) / n, by = 5.2, bh = 0.66;
    steps.forEach((st, i) => {
      const x = MX + i * (bw + gap), hl = i === 1 || i === 2;
      box(ctx, s, x, by, bw, bh, { fill: hl ? "FFF4EC" : C.WHITE, line: hl ? C.ORANGE : C.LINE, lw: hl ? 1.5 : 1 });
      t(s, lines([[R(st[0], { bold: true, color: hl ? C.ORANGE : C.NAVY, fontSize: 11 })], [R(st[1], { fontSize: 9.5, color: C.BODY })]]), { x, y: by, w: bw, h: bh, align: "center", valign: "middle", paraSpaceAfter: 0 });
      if (i < n - 1) arrowR(ctx, s, x + bw + 0.06, by + bh / 2 - 0.11, 0.24, 0.22, C.GREY);
    });
    capt(ctx, s, by + bh + 0.06, `${ctx.fig()} 피벗 과정: 디자인 씽킹 5단계에서 공감하기로 돌아가 POV(관점 정의 문장)를 다시 씀 (자세한 내용은 부록 1~4)`);
    t(s, [R("왜 공감하기로 돌아갔나: ", { bold: true, color: C.INK }), R("피드백이 해결책이 아니라 문제 자체(Real, 고객이 실제로 겪는 문제인가)를 의심했기 때문. 해결책만 틀렸다면 아이디어 단계로 돌아갔을 것")], { x: MX, y: 6.3, w: CW, h: 0.5, fontSize: 10, color: C.BODY, align: "center", valign: "middle" });
  }

  // ───────────── 02 배경 및 문제 ─────────────
  divider(ctx, "Background & Problem", "배경 및 문제", "02"); P.s02 = ctx.page;
  {
    const s = S("배경 및 문제", "Background & Problem"); P.market = ctx.page;
    label(ctx, s, "교대근무자 규모: 임금근로자 8명 중 1명");
    const cw = 2.95, chh = 1.68, g = 0.2, x0 = MX, y0 = 1.5;
    stat(ctx, s, x0, y0, cw, chh, "약 260", "만 명", [R("국내 교대근무자 (추정)"), R("*", { color: C.ORANGE })], "임금근로자 2,241만 명 × 교대근무 11.6%");
    stat(ctx, s, x0 + cw + g, y0, cw, chh, "9.7", "%", [R("근로환경조사 교대근무 비율"), R("**", { color: C.ORANGE })], "5차 조사(2017) 응답자 기준\n1차(2006)부터 계속 증가");
    stat(ctx, s, x0, y0 + chh + g, cw, chh, "32.2", "%", [R("교대근무자 중 수면장애 위험군"), R("***", { color: C.ORANGE })], "교대근무자 624명 분석 (2025)", { vcolor: C.ORANGE });
    stat(ctx, s, x0 + cw + g, y0 + chh + g, cw, chh, "110", "만 명", [R("수면장애 진료 환자 (2023)"), R("****", { color: C.ORANGE })], "국민건강보험공단 진료 인원");
    const rx = 6.85, rw = SW - MX - rx;
    let yy = H(s, "어떤 사람들인가: 대표 근무 형태", rx, 1.48, rw);
    const rows = [
      ["근무 형태", "대표 직군", "근무 패턴"],
      ["간호사 3교대", "병원 간호사", "D 07~15, E 15~23, N 23~07 (월 근무표)"],
      ["4조 2교대", "생산직 (반도체 등)", "주 주 휴 휴 야 야 휴 휴 (12시간)"],
      ["소방 당비비", "소방관", "당번 24시간 뒤 비번 2일"],
      ["4조 3교대", "발전소, 공정 관제", "오 오 후 후 야 야 휴 휴 (8시간)"],
    ];
    table(ctx, s, rows, { x: rx, y: yy + 0.05, w: rw, colW: [1.35, 1.75, 2.93], rowH: [0.36, 0.5, 0.5, 0.5, 0.5], firstBold: true });
    capt(ctx, s, yy + 0.05 + 2.36 + 0.06, `${ctx.tab()} ON & OFF가 기본으로 제공하는 근무 형태 4종`, rx, rw);
    navyBox(ctx, s, MX, 5.2, CW, 0.72, [R("교대근무는 계속 늘어나는 노동 형태, 그중 약 84만 명은 이미 수면장애 위험군  →  "), R("ON & OFF의 첫 시장", { color: C.ORL })], { size: 15, align: "center" });
    foot(ctx, s, [
      ["*", "국가데이터처 경제활동인구조사 근로형태별 부가조사(2025년 8월) 임금근로자 2,241만 3,000명. 교대근무 비율 11.6~13.9% (제8기 국민건강영양조사, 제6차 근로환경조사 분석, Annals of Occupational and Environmental Medicine). 13.9%면 약 312만 명."],
      ["**", "백경희, 하권철 (2019). 제5차 근로환경조사 응답자 50,184명 중 4,870명. 한국산업보건학회지 29(4)."],
      ["***", "강동경희대병원 수면센터 신원철, 변정익 교수팀 (이데일리, 2025년 3월 19일).   ****  국민건강보험공단 수면장애 진료 인원 (2023년)."],
    ]);
  }
  {
    const s = S("배경 및 문제", "Background & Problem"); P.p1 = ctx.page;
    label(ctx, s, "문제 1. 몸의 시계가 근무를 따라가지 못한다");
    const w = (CW - 0.4) / 3, y = 1.5, h = 2.05;
    const nc = (x, outlet, date, head, sub) => {
      box(ctx, s, x, y, w, h, { fill: C.WHITE, line: C.LINE, shadow: true });
      s.addShape(RECT, { x, y, w: 0.07, h, fill: { color: C.ORANGE }, line: { color: C.ORANGE, width: 0 } });
      t(s, head, { x: x + 0.25, y: y + 0.12, w: w - 0.4, h: 0.92, fontSize: 12.5, bold: true, color: C.INK, valign: "middle" });
      t(s, sub, { x: x + 0.25, y: y + 1.08, w: w - 0.4, h: 0.55, fontSize: 10, color: C.BODY });
      t(s, `${outlet}  |  ${date}`, { x: x + 0.25, y: y + h - 0.32, w: w - 0.4, h: 0.24, fontSize: 9, color: C.MUTED });
    };
    nc(MX, "이데일리", "2025.03.19", "\"밤낮 바뀌는 교대 근무자,\n건강하게 숙면 취하려면\"", "교대, 야간근무자 3명 중 1명이 수면장애 위험군. 생체 시계는 하루 최대 1시간 정도만 조정");
    nc(MX + w + 0.2, "메디게이트뉴스", "2020.07.13", "\"교대근무 간호사들 수면장애 심각...\n3일 연속 야간근무하면 불면증 6.5배,\n4일 연속 20배\"", "연속 야간근무가 길수록 불면 위험이 커짐");
    nc(MX + 2 * (w + 0.2), "BMC Digital Health", "2025 (연구 요약)", "야간 교대근무자 4분의 1 이상이\n교대근무 수면장애 진단 기준에 해당", "해외에서는 이 문제를 겨냥한 생체 리듬 앱 Arcashift(현재 앱 이름 Clairoe) 연구가 진행 중");
    greyBox(ctx, s, MX + 1.2, 3.8, CW - 2.4, 0.72, [R("생체 시계는 하루 1시간 정도만 움직이는데, 교대근무는 며칠마다 근무 시각을 8시간 이상씩 옮긴다")], { size: 13, align: "center" });
    tri(ctx, s, SW / 2, 4.62, 0.7, 0.4);
    navyBox(ctx, s, MX + 0.6, 5.15, CW - 1.2, 1.05, lines([
      [R("수면 문제는 의지의 문제가 아니라 "), R("근무표 구조", { color: C.ORL }), R("에서 생긴다")],
      [R("→ 근무표를 읽고 "), R("미리", { color: C.ORL }), R(" 수면, 카페인, 빛을 계획해야 줄일 수 있다")],
    ]), { size: 15.5, align: "center" });
    foot(ctx, s, [["※", "기사 제목은 원문 그대로, 아래 요약은 기사 내용을 줄인 것. 연구: Coyne 외 (2025), BMC Digital Health 3(1):25."]]);
  }
  {
    const s = S("배경 및 문제", "Background & Problem"); P.p2 = ctx.page;
    label(ctx, s, "문제 2. 쉬는 날이 회복에 사라진다: 사회적 시차");
    const lw = 6.0;
    let y = H(s, "교대근무자 인터뷰에서 들은 말", MX, 1.48, lw);
    const qs = [
      ["나이트 끝난 오프 첫날은 그냥 없는 날이에요. 자고 일어나면 해가 져 있어요.", "P1, 대학병원 간호사 3교대 3년차"],
      ["주주야야 돌고 나면 이틀은 해외 다녀온 것처럼 멍해요.", "P2, 반도체 생산직 4조 2교대 5년차"],
      ["당번 다음 날 오전에 자 버리면 밤에 잠이 안 와서 비번 이틀이 다 꼬여요.", "P3, 소방관 당비비 7년차"],
    ];
    qs.forEach((q, i) => quote(s, MX, y + i * 1.08, lw, 0.96, ex("\"" + q[0] + "\""), q[1]));
    const rx = 6.85, rw = SW - MX - rx;
    y = H(s, "v1 응답에서 이미 보인 신호 (실제 데이터)", rx, 1.48, rw);
    const sig = [["4 / 5", "교대근무자(B) 5명 중 4명이 '수면시간 무알림 모드' 선택\n이 기능의 4표는 전부 B"], ["0표", "B가 연애 전용 기능(서류 인증, 3단계 점진적 오픈)에 준 표"], ["5 / 5", "B의 아쉬운 점 5개 모두 근무표, 교대 주기, 시차, 야간 이야기"]];
    sig.forEach((g, i) => {
      const yy = y + i * 0.82;
      t(s, g[0], { x: rx, y: yy, w: 1.25, h: 0.7, fontSize: 24, bold: true, color: i === 1 ? C.ORANGE : C.NAVY, valign: "middle" });
      t(s, g[1], { x: rx + 1.35, y: yy, w: rw - 1.35, h: 0.7, fontSize: 10.5, color: C.BODY, valign: "middle" });
      if (i < 2) s.addShape(LINE, { x: rx, y: yy + 0.76, w: rw, h: 0, line: { color: C.LINE, width: 0.75, dashType: "dash" } });
    });
    t(s, [R("연구에서는 근무 시계와 사회 시계가 어긋나는 현상을 "), R("사회적 시차(social jetlag)", { bold: true, color: C.NAVY }), R("라고 부름"), R("*", { color: C.ORANGE, breakLine: true }), R("팀 이름 '시차'가 가리키던 진짜 대상")], { x: rx, y: y + 2.5, w: rw, h: 0.62, fontSize: 10.5, color: C.BODY });
    navyBox(ctx, s, MX, 5.3, CW, 0.72, [R("v1 매칭이 안 된 이유: 만날 사람이 없어서가 아니라  "), R("만날 수 있는 컨디션이 없어서", { color: C.ORL })], { size: 15.5, align: "center" });
    foot(ctx, s, [["*", "최수정, 주은연, 김경숙 (2021). 순환교대근무 간호사의 일주기유형에 따른 근무조별 수면시간, 사회적 시차, 주관적 수면장애 비교."], ["※", "v1 응답: 2026년 11월 3~5일, 응답 15명(고객군 A 4, B 5, C 3, D 3). 파란 {예시}는 12월 인터뷰 뒤 실제 발언으로 교체."]]);
  }
  {
    const s = S("배경 및 문제", "Background & Problem"); P.p3 = ctx.page;
    label(ctx, s, "문제 3. 도구는 있는데 '언제'를 모른다: 기존 해결책의 한계");
    const tw = 8.55;
    const rows = [
      ["지금 쓰는 해결책", "하는 일", "한계"],
      ["수면 용품 (암막 커튼, 안대, 멜라토닌)", "잠들 환경을 만든다", "언제 자고 언제 빛을 피할지는 알려 주지 않음"],
      ["워치 수면 기록 (갤럭시 워치, 애플 워치)", "지난 잠을 기록하고 점수를 매긴다", "지난 기록일 뿐, 다음 근무에 맞춘 계획이 없음"],
      ["근무표 앱 (마이듀티, 시프트데이)", "근무표를 관리하고 공유한다", "근무표는 알지만 수면, 카페인, 빛 계획이 없음"],
      ["해외 교대근무 앱 (Timeshifter, Clairoe)", "생체 리듬에 맞춰 수면과 빛을 조언한다", [R("Timeshifter는 영어 전용"), R("*", { color: C.ORANGE }), R(", 한국 근무 형태 묶음은 공개 자료에서 확인 안 됨")]],
      ["직장 건강관리 (야간작업 특수건강진단)", "정기 검진", "검진일 뿐, 매일의 행동 계획은 아님"],
    ];
    table(ctx, s, rows, { x: MX, y: 1.48, w: tw, colW: [2.75, 2.55, 3.25], rowH: [0.36, 0.62, 0.62, 0.62, 0.62, 0.62], firstBold: true });
    capt(ctx, s, 1.48 + 0.36 + 3.1 + 0.06, `${ctx.tab()} 교대근무자가 지금 쓰는 해결책과 한계`, MX, tw);
    const rx = MX + tw + 0.3, rw = SW - MX - rx;
    stat(ctx, s, rx, 1.48, rw, 1.75, "70", "%", [R("{예시} ", { bold: true, color: C.EX }), R("이미 수면에 돈을 씀")], "교대근무자 27명 중 19명, 월 지출 중앙값 1만~3만 원", { vcolor: C.EX });
    quote(s, rx, 3.43, rw, 1.55, ex("\"멜라토닌, 암막 커튼 다 사 봤어요. 근데 언제 써야 하는지는 몰라요.\""), "P1, 간호사 3교대 3년차");
    navyBox(ctx, s, MX, 5.45, CW, 0.72, [R("근무표를 읽고 오늘 언제 자고, 커피를 끊고, 빛을 피할지 알려 주는  "), R("한국어 서비스는 찾지 못했다", { color: C.ORL })], { size: 15.5, align: "center" });
    foot(ctx, s, [["*", "Timeshifter Shift Work 앱스토어 정보 (지원 언어: 영어, 2026년 12월 확인). Clairoe(구 Arcashift)는 Arcascope Inc.의 미국 앱 (App Store에서 이름 확인)."]]);
  }

  // ───────────── 03 해결책 ─────────────
  divider(ctx, "Solution & Technology", "해결책: 제품과 기술", "03"); P.s03 = ctx.page;
  {
    const s = S("해결책: 제품과 기술", "Solution & Technology"); P.product = ctx.page;
    label(ctx, s, "ON & OFF: 근무표 한 번으로 매일의 리듬 플랜");
    const items = [
      ["1  근무 형태 고르기", "02_shift", "근무 형태를 고르면 한 달 근무표가 채워짐. 통근, 필요 수면, 아침형과 저녁형만 입력"],
      ["2  근무표 확인", "03_roster", "날짜를 누르면 근무를 바꿈. 퀵 리턴, 나이트 진입 같은 주의할 날은 점으로 표시"],
      ["3  오늘의 플랜", "05_today", "메인 수면, 낮잠, 카페인 마감, 빛 쬐기와 빛 피하기를 시각과 이유로 알려 줌"],
      ["4  근무 변경 재설계", "04_change", "근무가 바뀐 날부터 다시 계산하고, 바뀐 항목만 비교해 보여 줌"],
    ];
    const ph = 3.6, pw = ph * 390 / 844;
    items.forEach((it, i) => {
      const cx = MX + CW * (2 * i + 1) / 8;
      chip(ctx, s, cx - 1.1, 1.45, 2.2, it[0], { size: 11, fill: i === 3 ? C.ORANGE : C.NAVY });
      phone(ctx, s, SHOT(it[1]), cx - pw / 2, 1.92, ph);
      t(s, it[2], { x: cx - 1.48, y: 5.62, w: 2.96, h: 0.64, fontSize: 10, color: C.BODY, align: "center" });
      if (i < 3) arrowR(ctx, s, cx + CW / 8 - 0.17, 3.55, 0.34, 0.3);
    });
    capt(ctx, s, 6.3, `${ctx.fig()} ON & OFF v2 사용 흐름 (프로토타입 실제 화면, 간호사 3교대 12월 예시)`);
    t(s, "설치와 가입 없이 웹앱 링크로 1분 안에 첫 플랜  |  의료 진단이 아닌 생활 코칭", { x: MX, y: 6.62, w: CW, h: 0.28, fontSize: 10, bold: true, color: C.NAVY, align: "center" });
  }
  const twoPhones = (s, a, b, capText) => {
    const ph = 4.75, pw = ph * 390 / 844;
    phone(ctx, s, SHOT(a), 0.62, 1.55, ph);
    phone(ctx, s, SHOT(b), 0.62 + pw + 0.35, 1.55, ph);
    capt(ctx, s, 1.55 + ph + 0.12, `${ctx.fig()} ${capText}`, MX, 0.62 * 2 + pw * 2 + 0.35 - MX);
    return 0.62 + pw * 2 + 0.35 + 0.4;
  };
  {
    const s = S("해결책: 제품과 기술", "Solution & Technology"); P.today = ctx.page;
    label(ctx, s, "오늘의 플랜과 각성도 곡선: '언제'와 '왜'를 함께 알려 준다");
    const rx = twoPhones(s, "05_today", "05b_today_plan", "오늘 화면 (12월 9일 05:40, 마지막 나이트 근무 중)");
    const rw = SW - MX - rx;
    let y = H(s, "12월 9일 (마지막 나이트가 끝나는 날) 오늘의 플랜", rx, 1.48, rw);
    const rows = [
      ["시각", "플랜", "이유"],
      ["02:10~07:45", "졸음 위험 시간", "각성도 35 미만. 중요한 확인은 두 번, 퇴근 운전 주의"],
      ["07:00~07:45", "빛 피하기", "퇴근길 선글라스, 집은 어둡게 해서 잠들 준비"],
      ["07:45~11:15", "회복 수면", "3시간 30분만 자고 일어나 생체 시계를 낮 근무 쪽으로 되돌림"],
      ["11:15", "빛 쬐기", "일어나고 30분 안에 햇빛 15분"],
      ["17:30", "카페인 마감", "메인 수면 6시간 전부터 커피 대신 디카페인이나 물"],
      ["23:30~07:00", "메인 수면", "평소 리듬으로 복귀"],
    ];
    table(ctx, s, rows, { x: rx, y: y + 0.02, w: rw, colW: [1.3, 1.45, rw - 2.75], rowH: [0.36, 0.52, 0.52, 0.52, 0.52, 0.52, 0.52], firstBold: true, hl: [] });
    capt(ctx, s, y + 0.02 + 3.48 + 0.06, `${ctx.tab()} 12월 9일 오늘의 플랜 (리듬 엔진 계산 결과)`, rx, rw);
    box(ctx, s, rx, 5.72, rw, 0.95, { fill: C.BG, line: C.BG });
    t(s, [R("왜 3시간 30분만 자나: ", { bold: true, color: C.NAVY }), R("오후까지 다 자면 그날 밤에 잠들지 못해 리듬이 계속 밀림. 모든 시각은 근무표, 통근 30분, 필요 수면 7시간 30분으로 계산한 값")], { x: rx + 0.2, y: 5.78, w: rw - 0.4, h: 0.83, fontSize: 10.5, color: C.BODY, valign: "middle" });
  }
  {
    const s = S("해결책: 제품과 기술", "Solution & Technology"); P.change = ctx.page;
    label(ctx, s, "근무 변경 재설계: 근무가 바뀌면 플랜도 자동으로 다시 짠다");
    const rx = twoPhones(s, "04_change", "06_week", "근무 변경 재설계 화면과 이번 주 플랜");
    const rw = SW - MX - rx;
    let y = H(s, "예시: 12월 11일 데이(07~15) → 나이트(23~07), 9개 항목이 바뀜", rx, 1.48, rw, { size: 12 });
    const rows = [
      ["날짜", "항목", "변경 전", "변경 후"],
      ["12/10 (목)", "메인 수면", "22:00~05:30", "23:30~07:00"],
      ["12/10 (목)", "카페인 마감", "16:00", "17:30"],
      ["12/11 (금)", "낮잠", "없음", "19:30~21:00 (첫 나이트 전)"],
      ["12/11 (금)", "메인 수면", "23:30~07:00", "없음 (근무)"],
      ["12/11 (금)", "카페인 마감", "17:30", "없음"],
      ["12/11 (금)", "주의", "없음", "나이트 진입"],
      ["12/12 (토)", "메인 수면", "없음", "07:45~13:30"],
      ["12/12 (토)", "카페인 마감", "18:00", "01:45, 18:00"],
      ["12/12 (토)", "주의", "없음", "퀵 리턴 (나이트 뒤 같은 날 이브닝)"],
    ];
    table(ctx, s, rows, { x: rx, y: y + 0.02, w: rw, colW: [1.12, 1.22, 1.35, rw - 3.69], rowH: [0.34].concat(Array(9).fill(0.34)), firstBold: true, hl: [3] });
    capt(ctx, s, y + 0.02 + 3.4 + 0.06, `${ctx.tab()} 근무 하루를 바꿨을 때 리듬 엔진이 다시 계산한 항목`, rx, rw);
    t(s, bl([
      "날짜별로 변경 전과 후를 비교해 보여 주고, 마음에 안 들면 되돌리기",
      "이번 주 플랜: 7일을 24시간 막대로 보여 주고 퀵 리턴, 나이트 진입, 회복 수면을 표시",
    ]), { x: rx, y: 5.95, w: rw, h: 0.8, fontSize: 10.5 });
  }
  {
    const s = S("해결책: 제품과 기술", "Solution & Technology"); P.share = ctx.page;
    label(ctx, s, "리듬 공유와 Plus: 혼자 쓰다가, 가족과 함께 쓰고, 돈을 낸다");
    const rx = twoPhones(s, "07_share", "08_plus", "리듬 공유 화면과 Plus 안내 화면");
    const rw = SW - MX - rx;
    let y = H(s, "리듬 공유 (v1 '수면시간 무알림 모드'를 이어받음)", rx, 1.48, rw);
    t(s, bl([
      "가족, 연인에게 링크 하나로 '지금 자는 중, 11:15에 일어나요'를 보여 줌",
      "받는 사람은 앱이 없어도 됨 → 가족과 연인이 자연스럽게 들어오는 경로",
      "이번 주 둘 다 깨어 있고 각성도가 높은 시간을 추천 (v1 '겹치는 오프 비교'를 이어받음)",
      "2단계: 내 수면 시간에는 상대의 연락 알림을 보류",
    ]), { x: rx, y, w: rw, h: 1.95, fontSize: 10.5, paraSpaceAfter: 4 });
    y = H(s, "Plus (월 4,900원, 연 39,000원)", rx, 3.95, rw);
    const rows = [
      ["무료", "Plus"],
      ["근무표 등록, 오늘의 플랜", "근무 변경 자동 재설계와 알림"],
      ["이번 주 플랜", "졸음 위험 미리 알림, 리듬 공유 무제한"],
      ["아침 기록", "내 몸에 맞춘 리듬 모델 (2028년 추가)"],
    ];
    table(ctx, s, rows, { x: rx, y: y + 0.02, w: rw, colW: [rw * 0.42, rw * 0.58], rowH: [0.34, 0.42, 0.42, 0.42], hl: [1] });
    capt(ctx, s, y + 0.02 + 1.6 + 0.06, `${ctx.tab()} 무료와 Plus 기능 구분`, rx, rw);
    t(s, [R("원칙: ", { bold: true, color: C.NAVY }), R("무료만으로도 첫날부터 쓸모 있게 → 사용자를 먼저 모으고, 정확도와 알림에 돈을 받음")], { x: rx, y: 6.4, w: rw, h: 0.42, fontSize: 10.5, color: C.BODY, valign: "middle" });
  }
  {
    const s = S("해결책: 제품과 기술", "Solution & Technology"); P.engine = ctx.page;
    label(ctx, s, "리듬 엔진 구조: 근무표를 수면 계획으로 바꾸는 5단계");
    const y0 = 1.5, hh = 4.05;
    // 입력
    const iw = 2.65;
    box(ctx, s, MX, y0, iw, hh, { fill: C.BG, line: C.BG });
    t(s, "입력", { x: MX + 0.2, y: y0 + 0.12, w: iw - 0.4, h: 0.32, fontSize: 13, bold: true, color: C.NAVY });
    t(s, bl([
      "근무표 (날짜별 근무 코드)",
      "근무 형태 기본 시각",
      "통근 시간 (기본 30분)",
      "필요 수면 (기본 7시간 30분)",
      "아침형, 중간형, 저녁형",
      [R("2단계: ", { bold: true, color: C.ORANGE }), R("워치 수면 기록")],
      [R("2단계: ", { bold: true, color: C.ORANGE }), R("근무표 사진 인식")],
    ]), { x: MX + 0.2, y: y0 + 0.55, w: iw - 0.4, h: hh - 0.7, fontSize: 10.5, paraSpaceAfter: 6 });
    // 엔진
    const ex0 = MX + iw + 0.55, ew = 6.25;
    s.addShape(RECT, { x: ex0, y: y0, w: ew, h: 0.42, fill: { color: C.NAVY }, line: { color: C.NAVY, width: 0 } });
    t(s, "리듬 엔진 (프로토타입 v2에 구현)", { x: ex0, y: y0, w: ew, h: 0.42, fontSize: 12.5, bold: true, color: C.WHITE, align: "center", valign: "middle" });
    const st = [
      ["① 근무 펼치기", "날짜별 코드를 절대 시각 근무 구간으로 (나이트는 다음 날 07:00까지)"],
      ["② 수면 배치", "근무 사이 빈 시간마다 수면 의학 권고 규칙 10개 적용 (나이트 뒤 수면, 회복 수면, 퀵 리턴, 첫 나이트 전 낮잠)"],
      ["③ 각성도 예측", "2-프로세스 수면 모델로 10분 간격 계산 (다음 쪽)"],
      ["④ 행동 만들기", "카페인 마감, 빛 쬐기와 빛 피하기, 졸음 위험 시간"],
      ["⑤ 변경 감지", "근무가 바뀐 날부터 다시 계산하고 바뀐 항목을 비교"],
    ];
    st.forEach((x, i) => {
      const yy = y0 + 0.52 + i * 0.71;
      box(ctx, s, ex0, yy, ew, 0.63, { fill: C.WHITE, line: C.NAVY3, lw: 1 });
      t(s, x[0], { x: ex0 + 0.15, y: yy, w: 1.45, h: 0.63, fontSize: 11, bold: true, color: C.NAVY, valign: "middle" });
      t(s, x[1], { x: ex0 + 1.62, y: yy, w: ew - 1.75, h: 0.63, fontSize: 10, color: C.BODY, valign: "middle" });
    });
    // 출력
    const ox = ex0 + ew + 0.55, ow = SW - MX - ox;
    box(ctx, s, ox, y0, ow, hh, { fill: "FFF4EC", line: "FFF4EC" });
    t(s, "출력", { x: ox + 0.2, y: y0 + 0.12, w: ow - 0.4, h: 0.32, fontSize: 13, bold: true, color: C.ORANGE });
    t(s, bl(["오늘의 플랜", "이번 주 플랜", "각성도 곡선과 졸음 위험 시간", "근무 변경 재설계", "알림, 리듬 공유"]), { x: ox + 0.2, y: y0 + 0.55, w: ow - 0.4, h: hh - 0.7, fontSize: 10.5, paraSpaceAfter: 6 });
    arrowR(ctx, s, MX + iw + 0.1, y0 + hh / 2 - 0.17, 0.35, 0.34, C.NAVY);
    arrowR(ctx, s, ex0 + ew + 0.1, y0 + hh / 2 - 0.17, 0.35, 0.34, C.NAVY);
    // 되먹임
    const ly = y0 + hh + 0.32, lxL = MX + iw / 2, lxR = ox + ow / 2;
    arrowLine(s, lxR, y0 + hh, lxR, ly, { color: C.ORANGE, noArrow: true, dash: "dash" });
    arrowLine(s, lxR, ly, lxL, ly, { color: C.ORANGE, noArrow: true, dash: "dash" });
    arrowLine(s, lxL, ly, lxL, y0 + hh + 0.02, { color: C.ORANGE, dash: "dash" });
    box(ctx, s, SW / 2 - 3.4, ly - 0.18, 6.8, 0.36, { fill: C.WHITE, line: C.WHITE });
    t(s, "2단계: 아침 기록과 워치 수면 기록으로 개인 리듬 보정 (개인 디지털 트윈)", { x: SW / 2 - 3.4, y: ly - 0.18, w: 6.8, h: 0.36, fontSize: 10.5, bold: true, color: C.ORANGE, align: "center", valign: "middle" });
    capt(ctx, s, ly + 0.3, `${ctx.fig()} 리듬 엔진 구조 (①~⑤는 프로토타입에 구현, 개인 리듬 보정은 2단계 TIPS R&D(연구개발 과제))`);
  }
  {
    const s = S("해결책: 제품과 기술", "Solution & Technology"); P.model = ctx.page;
    label(ctx, s, "각성도 예측: 2-프로세스 수면 모델로 졸음 위험 시간을 계산");
    const fw = 4.05;
    box(ctx, s, MX, 1.5, fw, 4.95, { fill: C.BG, line: C.BG });
    const fx = MX + 0.2, fww = fw - 0.4;
    t(s, lines([
      [R("수면 압력 S (Process S)", { bold: true, color: C.NAVY, fontSize: 11.5 })],
      [R("깨어 있으면  S ← S + (1 − S)(1 − e", { fontSize: 10.5 }), R("−Δt/18.2h", { fontSize: 10.5, superscript: true }), R(")", { fontSize: 10.5 })],
      [R("자면  S ← S × e", { fontSize: 10.5 }), R("−Δt/4.2h", { fontSize: 10.5, superscript: true })],
      [R(" ", { fontSize: 6 })],
      [R("생체 시계 C (Process C)", { bold: true, color: C.NAVY, fontSize: 11.5 })],
      [R("C(h) = 0.35 × cos(2π(h − 17 − 위상) / 24)", { fontSize: 10.5 })],
      [R("위상: 아침형 −1, 중간형 0, 저녁형 +1시간", { fontSize: 10, color: C.MUTED })],
      [R(" ", { fontSize: 6 })],
      [R("각성도 A (0~100)", { bold: true, color: C.NAVY, fontSize: 11.5 })],
      [R("A = 100 × ((1 − S) + C + 0.35) / 1.7", { fontSize: 10.5 })],
      [R("깨어 있는데 A < 35  →  ", { fontSize: 10.5 }), R("졸음 위험 시간", { fontSize: 10.5, bold: true, color: C.ORANGE })],
      [R(" ", { fontSize: 6 })],
      [R("Δt: 계산 간격 10분, h: 그날 시각(시간 단위), 표시 구간 72시간 전부터 계산해 안정화", { fontSize: 9.5, color: C.MUTED })],
    ]), { x: fx, y: 1.65, w: fww, h: 4.2, color: C.INK, paraSpaceAfter: 3 });
    t(s, [R("근거: Borbély (1982) 2-프로세스 모델, 시정수 Daan, Beersma, Borbély (1984)"), R("*", { color: C.ORANGE })], { x: fx, y: 5.9, w: fww, h: 0.45, fontSize: 9.5, color: C.MUTED });
    const ix = MX + fw + 0.3, iw = SW - MX - ix, ih = iw * 686 / 2235;
    s.addImage({ path: FIG("curve_ir.png"), x: ix, y: 1.5, w: iw, h: ih });
    capt(ctx, s, 1.5 + ih + 0.05, `${ctx.fig()} 간호사 예시의 각성도 곡선 (12월 8일 12시부터 48시간, 통근 30분, 필요 수면 7시간 30분, 중간형)`, ix, iw);
    const cy = 1.5 + ih + 0.45, cw = (iw - 0.4) / 3;
    stat(ctx, s, ix, cy, cw, 1.4, "27", " / 100", "12/9 04:00 나이트 근무 중", "졸음 위험 시간 안");
    stat(ctx, s, ix + cw + 0.2, cy, cw, 1.4, "24", " / 100", "12/9 05:40 (최저 구간)", "퇴근 운전 주의 알림", { vcolor: C.ORANGE });
    stat(ctx, s, ix + 2 * (cw + 0.2), cy, cw, 1.4, "73", " / 100", "12/9 15:00 회복 수면 뒤", "오후 활동 가능");
    t(s, [R("검증 계획: ", { bold: true, color: C.NAVY }), R("수면일지와 KSS(카롤린스카 졸음 척도, 1~9점 주관적 졸음 점수)로 예측과 실제를 비교 (수면 전문가 자문, TIPS R&D)")], { x: ix, y: cy + 1.55, w: iw, h: 0.5, fontSize: 10.5, color: C.BODY, valign: "middle" });
    foot(ctx, s, [["*", "Borbély AA (1982), A two process model of sleep regulation. Daan S, Beersma DGM, Borbély AA (1984). 의료 진단용이 아닌 생활 코칭용 단순화 모델."]]);
  }
  {
    const s = S("해결책: 제품과 기술", "Solution & Technology"); P.tech = ctx.page;
    label(ctx, s, "기술 개발 현황과 목표: 지금 돌아가는 것과 만들 것");
    const rows = [
      ["구성 요소", "현재 (2026.12, 프로토타입 v2)", "2027년 6월까지", "2028년 6월까지"],
      ["근무표 입력", "근무 형태 4종과 직접 입력, 월 근무표", "근무 형태 시각 수정, 반복 패턴", "근무표 사진 인식 (OCR, 광학 문자 인식)"],
      ["리듬 엔진", "규칙 10개와 2-프로세스 모델 구현", "서버 이전, 웹 알림", "워치 기록으로 개인 리듬 모델 보정"],
      ["근무 변경 재설계", "하루 단위 변경, 바뀐 항목 비교와 되돌리기", "근무 교환, 연장 근무 반영", "병동, 교대 조 단위 근무표 연동"],
      ["리듬 공유", "링크 공유 화면, 함께 깨어 있는 시간", "받는 사람 알림 보류", "실시간 공유, 가족 계정"],
      ["검증", "자동 테스트 (Playwright, 브라우저 자동 테스트) 통과", "검증 설계, 연구 윤리 확인", "수면일지, KSS 비교 (2027.09~12)"],
    ];
    table(ctx, s, rows, { x: MX, y: 1.48, w: CW, colW: [1.9, 3.55, 3.3, 3.68], rowH: [0.38, 0.56, 0.56, 0.56, 0.56, 0.56], firstBold: true, hl: [1] });
    capt(ctx, s, 1.48 + 0.38 + 2.8 + 0.06, `${ctx.tab()} 구성 요소별 개발 현황과 단계별 목표`);
    const bw = (CW - 0.3) / 2, by = 5.12, bh = 1.62;
    card(s, MX, by, bw, bh, "지금 바로 확인할 수 있는 것", bl([
      "프로토타입 웹앱: HTML 파일 하나, 설치와 서버 없이 동작",
      "자동 테스트: 엔진 계산값과 주요 화면 흐름 점검 (Playwright)",
      "설문 연동: Google Apps Script로 폼과 응답 시트 자동 생성",
      "소스코드 GitHub, 데모 영상 유튜브 (TIPS 제안서 부록 링크)",
    ]), { bar: C.NAVY, size: 10 });
    card(s, MX + bw + 0.3, by, bw, bh, "지식재산권", bl([
      "특허 1건 출원 준비: 근무표 기반 개인 생체리듬 예측과 수면 계획 자동 재설계 방법 및 시스템",
      "핵심: 근무 전환 유형별 수면 배치, 각성도 기반 졸음 위험 시간, 근무 변경 때 바뀐 범위만 다시 계산하고 비교",
    ]), { bar: C.ORANGE, size: 10 });
  }

  // ───────────── 04 경쟁 ─────────────
  divider(ctx, "Competition", "경쟁 현황과 차별점", "04"); P.s04 = ctx.page;
  {
    const s = S("경쟁 현황과 차별점", "Competition"); P.comp = ctx.page;
    label(ctx, s, "경쟁 현황: 리듬 앱은 한국 근무표를 모르고, 근무표 앱은 리듬을 모른다");
    const rows = [
      ["항목", "ON & OFF", "Timeshifter Shift Work", "Clairoe (구 Arcashift)", "마이듀티", "워치 수면 기록"],
      ["한국 근무 형태 기본 제공\n(3교대 월 근무표, 4조 2교대, 당비비)", "●", "△ 근무 직접 입력", "△ 캘린더 가져오기", "△ 간호사 근무표만", "×"],
      ["근무표에 맞춘 수면, 카페인, 빛 계획", "●", "●", "●", "×", "×"],
      ["졸음 위험 시간 예측", "●", "● 피로 예측", "-", "×", "×"],
      ["근무 변경 재설계와 바뀐 항목 비교", "●", "-", "-", "×", "×"],
      ["가족, 연인과 공유", "● 리듬 공유", "-", "-", "△ 근무표 공유", "×"],
      ["한국어", "●", "× 영어", "-", "●", "●"],
      ["가격", "무료 + 월 4,900원", "월 6.99달러, 연 69.99달러", "무료 + 앱 내 구입", "프리미엄 월 5,500원", "워치 구매"],
    ];
    const colW = [3.15, 1.85, 2.05, 1.8, 1.75, 1.83];
    table(ctx, s, rows, { x: MX, y: 1.48, w: CW, colW, rowH: [0.44].concat(Array(7).fill(0.5)), firstBold: true, center: true, hl: [1], hlBox: [MX + colW[0], colW[1]] });
    capt(ctx, s, 1.48 + 0.44 + 3.5 + 0.06, `${ctx.tab()} 교대근무자 수면 관련 서비스 비교`);
    navyBox(ctx, s, MX, 5.95, CW, 0.62, [R("ON & OFF  =  "), R("한국 근무표", { color: C.ORL }), R("  +  "), R("리듬 계획", { color: C.ORL }), R("  +  "), R("근무 변경 재설계", { color: C.ORL }), R("를 한국어로 한 번에")], { size: 15.5, align: "center" });
    foot(ctx, s, [["※", "● 제공, △ 일부, × 없음, - 공개 자료로 확인 안 됨. 각 앱스토어 설명과 공식 자료 기준 (2026년 12월 확인). Timeshifter 가격은 Healthify NZ 안내 기준."]]);
  }
  {
    const s = S("경쟁 현황과 차별점", "Competition"); P.position = ctx.page;
    label(ctx, s, "시장 내 위치와 차별점");
    const gx = 1.05, gy = 1.55, gw = 5.35, gh = 4.15;
    s.addShape(RECT, { x: gx + gw / 2, y: gy, w: gw / 2, h: gh / 2, fill: { color: "FFF1E6" }, line: { color: "FFF1E6", width: 0 } });
    s.addShape(LINE, { x: gx, y: gy + gh / 2, w: gw, h: 0, line: { color: C.LINE, width: 1, dashType: "dash" } });
    s.addShape(LINE, { x: gx + gw / 2, y: gy, w: 0, h: gh, line: { color: C.LINE, width: 1, dashType: "dash" } });
    arrowLine(s, gx, gy + gh, gx + gw, gy + gh, { color: C.MUTED, width: 1.25 });
    arrowLine(s, gx, gy + gh, gx, gy, { color: C.MUTED, width: 1.25 });
    t(s, "한국 근무 형태 지원  (낮음 → 높음)", { x: gx, y: gy + gh + 0.06, w: gw, h: 0.28, fontSize: 10.5, bold: true, color: C.BODY, align: "center" });
    t(s, "행동 계획 제공  (기록 → 매일의 계획)", { x: gx - 0.55 - gh / 2, y: gy + gh / 2 - 0.14, w: gh, h: 0.28, fontSize: 10.5, bold: true, color: C.BODY, align: "center", rotate: 270 });
    const dot = (x, y, txt, o = {}) => {
      s.addShape(OVAL, { x: x - 0.09, y: y - 0.09, w: 0.18, h: 0.18, fill: { color: o.c || C.NAVY3 }, line: { color: o.c || C.NAVY3, width: 0 } });
      t(s, txt, { x: x + 0.15, y: y - 0.16, w: o.w || 2.0, h: 0.32, fontSize: o.size || 10.5, bold: !!o.bold, color: o.tc || C.INK, valign: "middle" });
    };
    dot(gx + 0.55, gy + 0.75, "Timeshifter");
    dot(gx + 0.95, gy + 1.35, "Clairoe");
    t(s, "해외 리듬 코치", { x: gx + 0.25, y: gy + 1.65, w: 2.2, h: 0.26, fontSize: 9.5, italic: true, color: C.MUTED });
    dot(gx + 3.15, gy + 2.75, "마이듀티");
    dot(gx + 3.55, gy + 3.25, "시프트데이");
    dot(gx + 2.95, gy + 3.7, "나는간호사다");
    t(s, "근무표 관리", { x: gx + 4.0, y: gy + 2.42, w: 1.3, h: 0.26, fontSize: 9.5, italic: true, color: C.MUTED });
    dot(gx + 0.6, gy + 3.35, "워치 수면 기록");
    t(s, "지난 잠 기록", { x: gx + 0.45, y: gy + 3.65, w: 1.6, h: 0.26, fontSize: 9.5, italic: true, color: C.MUTED });
    s.addShape(OVAL, { x: gx + 4.05 - 0.17, y: gy + 0.8 - 0.17, w: 0.34, h: 0.34, fill: { color: C.ORANGE }, line: { color: C.ORANGE, width: 0 } });
    t(s, "ON & OFF", { x: gx + 3.05, y: gy + 1.05, w: 2.0, h: 0.34, fontSize: 14, bold: true, color: C.ORANGE, align: "center" });
    capt(ctx, s, gy + gh + 0.42, `${ctx.fig()} 교대근무자 수면 관련 서비스의 위치`, MX, gx + gw - MX);
    const rx = 7.0, rw = SW - MX - rx, ch = 1.45;
    const cards = [
      ["① 한국 근무표를 그대로", "간호사 3교대 월 근무표, 4조 2교대, 소방 당비비, 4조 3교대를 고르기만 하면 한 달이 채워짐"],
      ["② 바뀌면 다시 짠다", "근무 교환이나 추가 근무가 생기면 그날부터 다시 계산하고, 바뀐 항목만 비교해 보여 줌"],
      ["③ 쓸수록 내 몸에 맞는다", "매달 근무표, 아침 기록, 워치 수면 기록이 쌓여 개인 리듬 모델이 정확해짐 → 다른 앱으로 옮기기 어려운 데이터"],
    ];
    cards.forEach((c, i) => card(s, rx, 1.5 + i * (ch + 0.15), rw, ch, c[0], c[1], { bar: i === 2 ? C.ORANGE : C.NAVY, size: 10.5, tsize: 12.5 }));
  }

  // ───────────── 05 검증 ─────────────
  divider(ctx, "Traction & Validation", "검증 결과", "05"); P.s05 = ctx.page;
  {
    const s = S("검증 결과", "Traction & Validation"); P.v1 = ctx.page;
    label(ctx, s, "v1 검증 (실제 데이터): 교대근무자는 매칭이 아니라 리듬을 골랐다");
    const lw = 6.75;
    let y = H(s, "가장 좋았던 기능 투표 (1인 최대 2개, 총 28표)", MX, 1.48, lw);
    const G = "BCC4CF";
    const data = [
      { label: "리듬 블록 프로필", value: 6 },
      { label: "겹치는 오프 비교 캘린더", value: 6 },
      { label: "수면시간 무알림 모드", value: 4, color: C.ORANGE, note: "(모두 교대근무자)" },
      { label: "온콜 변경", value: 4 },
      { label: "오프피크 약속, 제휴 공간", value: 3 },
      { label: "100% 서류 인증", value: 3, color: G, lc: C.MUTED },
      { label: "3단계 점진적 오픈", value: 2, color: G, lc: C.MUTED },
    ];
    const endY = hbars(ctx, s, MX, y + 0.05, lw, data, { max: 6, labelW: 2.3, rowH: 0.42, ticks: [0, 2, 4, 6], xTitle: "투표 수 (표)" });
    t(s, [R("■ ", { color: C.NAVY }), R("근무 리듬과 수면 기능    "), R("■ ", { color: G }), R("연애 전용 기능 (서류 인증, 점진적 오픈)")], { x: MX + 2.3, y: endY - 0.02, w: 4.4, h: 0.24, fontSize: 9, color: C.BODY });
    capt(ctx, s, endY + 0.26, `${ctx.fig()} v1 테스트의 가장 좋았던 기능 투표 수 (2026년 11월 3~5일, 응답 15명)`, MX, lw);
    const rx = MX + lw + 0.4, rw = SW - MX - rx;
    y = H(s, "응답 15명을 다시 읽으면", rx, 1.48, rw);
    const st = [["15명", "응답 (고객군 A 4, B 5, C 3, D 3)"], ["10명", "소개로 들어온 응답 (팀원 8, 지인 2)\n비소개 5명 중 3명은 \"결제 안 한다\""], ["0명", "관심 → 채팅 → 약속까지 간 사람"]];
    st.forEach((g, i) => {
      const yy = y + i * 0.78;
      t(s, g[0], { x: rx, y: yy, w: 1.15, h: 0.68, fontSize: 22, bold: true, color: i === 2 ? C.ORANGE : C.NAVY, valign: "middle" });
      t(s, g[1], { x: rx + 1.2, y: yy, w: rw - 1.2, h: 0.68, fontSize: 10.5, color: C.BODY, valign: "middle" });
    });
    greyBox(ctx, s, rx, y + 2.45, rw, 0.78, [R("한계: 표본 15명, 소개 편중\n→ 신호로만 쓰고 v2에서 비소개 중심으로 다시 확인")], { size: 11 });
    tri(ctx, s, rx + rw / 2, y + 3.3, 0.55, 0.32);
    navyBox(ctx, s, rx, y + 3.7, rw, 0.85, [R("교대근무자는 매칭 기능 대신", { breakLine: true }), R("근무 리듬과 수면", { color: C.ORL }), R(" 기능에 표를 줬다")], { size: 13.5, align: "center" });
  }
  {
    const s = S("검증 결과", "Traction & Validation"); P.interview = ctx.page;
    label(ctx, s, "다시 공감하기: 교대근무자 5명 인터뷰");
    const rows = [
      ["", "근무 형태", "연차", "참여 경로", "핵심 발언"],
      ["P1", "대학병원 간호사, 3교대", "3년차", "간호사 커뮤니티 글", ex("\"멜라토닌, 암막 커튼 다 사 봤어요. 근데 언제 써야 하는지는 몰라요.\"")],
      ["P2", "반도체 생산직, 4조 2교대", "5년차", "팀원의 지인", ex("\"주주야야 돌고 나면 이틀은 해외 다녀온 것처럼 멍해요.\"")],
      ["P3", "소방관, 당비비", "7년차", "소방 커뮤니티 글", ex("\"당번 다음 날 오전에 자 버리면 밤에 잠이 안 와서 비번 이틀이 다 꼬여요.\"")],
      ["P4", "발전소 관제, 4조 3교대", "2년차", "발전 교대근무자 커뮤니티", ex("\"야간 마지막 날 퇴근 운전이 제일 무서워요. 신호 대기 중에 졸아 본 적 있어요.\"")],
      ["P5", "대학병원 간호사, 3교대", "1년차", "팀원 소개", ex("\"근무표가 바뀌면 그 주를 다시 짜야 하는데, 뭘 어떻게 바꿔야 할지 몰라요.\"")],
    ];
    table(ctx, s, rows, { x: MX, y: 1.48, w: CW, colW: [0.5, 2.3, 0.8, 1.75, 7.08], rowH: [0.36, 0.52, 0.52, 0.52, 0.52, 0.52], firstBold: true });
    capt(ctx, s, 1.48 + 0.36 + 2.6 + 0.06, [R(`${ctx.tab()} 인터뷰 대상과 핵심 발언 (`), ...ex("12월 2~5일, 30분 대면 또는 전화, 소개가 아닌 사람 3명)")]);
    const bw = (CW - 0.4) / 3, by = 5.0, bh = 1.65;
    card(s, MX, by, bw, bh, "인터뷰 원칙", bl(["해결책은 끝날 때까지 보여 주지 않음", "미래 의향 대신 지난 4주 행동을 물음", "답이 나오면 왜를 다섯 번 물음 (5 Whys)"]), { bar: C.NAVY, size: 10 });
    card(s, MX + bw + 0.2, by, bw, bh, "공통 발견", bl([ex("5명 모두 피로로 약속 취소 (지난 4주)"), ex("4명은 수면 용품 쓰는 시각을 감으로 정함")]), { bar: C.NAVY, size: 10 });
    box(ctx, s, MX + 2 * (bw + 0.2), by, bw, bh, { fill: C.NAVY, line: C.NAVY });
    t(s, lines([[R("인사이트", { fontSize: 11, bold: true, color: C.ORL })], [...exL("도구는 있는데, 쓰는 타이밍을 모른다. 근무가 바뀌면 그 타이밍도 다시 계산해야 한다.", { fontSize: 13, bold: true, color: C.WHITE })]]), { x: MX + 2 * (bw + 0.2) + 0.2, y: by + 0.1, w: bw - 0.4, h: bh - 0.2, valign: "middle", paraSpaceAfter: 4 });
  }
  {
    const s = S("검증 결과", "Traction & Validation"); P.v2test = ctx.page;
    label(ctx, s, "v2 검증: 가설 5개를 비소개 응답 중심으로 다시 확인");
    const pass = { text: "통과", options: { bold: true, color: C.GREEN, align: "center" } };
    const rows = [
      ["가설", "측정 (설문 문항, 행동 기록)", "통과 기준", "결과", "판정"],
      ["H1 교대근무는 쉬는 날을 회복에 쓰게 만든다", "지난 4주, 잠이나 회복으로 거의 다 쓴 쉬는 날", "1일 이상 70%", ex("85% (23/27)"), pass],
      ["H2 약속을 미루는 진짜 이유는 시간보다 피로다", "미룬 이유 중 '피곤해서, 자야 해서'", "50% 이상", ex("62% (13/21)"), pass],
      ["H3 이미 잠과 피로에 돈을 쓰고 있다", "지난 한 달 수면, 피로 회복 지출", "60% 이상", ex("70% (19/27)"), pass],
      ["H4 근무표는 자주 바뀐다 (계속 쓸 이유)", "지난 4주, 공지 뒤 근무표가 바뀐 횟수", "1회 이상 50%", ex("63% (17/27)"), pass],
      ["H5 실제로 쓰고, 돈 낼 신호가 있다", "근무 등록, 알림 신청, 이메일, Plus 클릭", "80, 50, 40, 20%", ex("91, 56, 47, 25%"), pass],
    ];
    table(ctx, s, rows, { x: MX, y: 1.48, w: CW, colW: [4.0, 3.75, 1.6, 2.13, 0.95], rowH: [0.38, 0.5, 0.5, 0.5, 0.5, 0.5], firstBold: true });
    capt(ctx, s, 1.48 + 0.38 + 2.5 + 0.06, [R(`${ctx.tab()} v2 테스트 가설과 판정 (`), ...ex("12월 2~5일, 응답 32명, 교대근무자 27명 기준)")]);
    const sw = 1.95, sy = 4.95, shh = 1.55;
    stat(ctx, s, MX, sy, sw, shh, "32", "명", [R("{예시} ", { bold: true, color: C.EX }), R("응답")], "교대근무자 27명\n교대 아님 5명", { vcolor: C.EX });
    stat(ctx, s, MX + sw + 0.15, sy, sw, shh, "56", "%", [R("{예시} ", { bold: true, color: C.EX }), R("비소개 응답")], "18명, 기준 50% 이상\n(v1은 33%)", { vcolor: C.EX });
    stat(ctx, s, MX + 2 * (sw + 0.15), sy, sw, shh, "91", "%", [R("{예시} ", { bold: true, color: C.EX }), R("근무 등록 완료")], "프로토타입에서 실제 행동", { vcolor: C.EX });
    const dx = MX + 3 * (sw + 0.15) + 0.1, dw = SW - MX - dx;
    box(ctx, s, dx, sy, dw, shh, { fill: C.NAVY, line: C.NAVY });
    t(s, lines([
      [R("판정: GO (계속 진행)", { fontSize: 15, bold: true, color: C.ORL })],
      [...exL("단, 비소개 응답만 보면 Plus 클릭 17% (3/18)로 기준 20%에 못 미침", { fontSize: 11, color: C.WHITE })],
      [R("→ Plus 설명을 '졸음 위험 미리 알림' 중심으로 바꾸고\n4,900원과 3,900원을 나눠 다시 측정", { fontSize: 11, color: C.WHITE })],
    ]), { x: dx + 0.25, y: sy + 0.1, w: dw - 0.5, h: shh - 0.2, valign: "middle", paraSpaceAfter: 4 });
    foot(ctx, s, [["※", "통과 기준은 테스트 전에 정함. v1 비소개 비율 33% = 15명 중 5명. 결과 수치는 {예시}이며 실제 응답으로 교체 예정."]]);
  }

  // ───────────── 06 비즈니스 모델과 시장 ─────────────
  divider(ctx, "Business Model & Market", "비즈니스 모델과 시장", "06"); P.s06 = ctx.page;
  {
    const s = S("비즈니스 모델과 시장", "Business Model & Market"); P.bm = ctx.page;
    label(ctx, s, "비즈니스 모델: 무료로 매일 쓰고, 정확도와 알림에 돈을 낸다");
    // 노드
    const dy = -0.3; const nU = { x: MX, y: 2.75 + dy, w: 1.75, h: 1.0 }, nC = { x: 3.55, y: 2.75 + dy, w: 2.05, h: 1.0 }, nO = { x: 6.95, y: 2.75 + dy, w: 1.7, h: 1.0 }, nF = { x: 3.55, y: 5.0 + dy, w: 2.05, h: 0.8 };
    const node = (n, txt, o = {}) => { box(ctx, s, n.x, n.y, n.w, n.h, { fill: o.fill || C.WHITE, line: o.line || C.NAVY, lw: 1.5 }); t(s, txt, { x: n.x + 0.05, y: n.y, w: n.w - 0.1, h: n.h, fontSize: o.size || 11.5, bold: true, color: o.color || C.NAVY, align: "center", valign: "middle" }); };
    node(nC, lines([[R("ON & OFF", { fontSize: 14 })], [R("㈜시차", { fontSize: 10.5, color: "C9D5E6" })]]), { fill: C.NAVY, line: C.NAVY, color: C.WHITE });
    node(nU, lines([[R("교대근무자")], [R("(개인)", { fontSize: 10, color: C.MUTED })]]));
    node(nO, lines([[R("병원 병동")], [R("공장 교대 조", {})]]), { size: 11 });
    node(nF, "가족, 연인", { line: C.LINE });
    // 개인 ↔ 엔진
    arrowLine(s, nC.x, 3.05 + dy, nU.x + nU.w, 3.05 + dy, { color: C.NAVY });
    t(s, "무료 플랜", { x: nU.x + nU.w, y: 2.72 + dy, w: nC.x - nU.x - nU.w, h: 0.28, fontSize: 10, color: C.NAVY, align: "center" });
    arrowLine(s, nU.x + nU.w, 3.45 + dy, nC.x, 3.45 + dy, { color: C.ORANGE });
    t(s, "Plus 월 4,900원", { x: nU.x + nU.w - 0.1, y: 3.5 + dy, w: nC.x - nU.x - nU.w + 0.2, h: 0.28, fontSize: 10, bold: true, color: C.ORANGE, align: "center" });
    // 단체 ↔ 엔진
    arrowLine(s, nO.x, 3.05 + dy, nC.x + nC.w, 3.05 + dy, { color: C.ORANGE });
    t(s, "단체 구독\n1인 월 3,000원", { x: nC.x + nC.w - 0.05, y: 2.47 + dy, w: nO.x - nC.x - nC.w + 0.1, h: 0.55, fontSize: 10, bold: true, color: C.ORANGE, align: "center", valign: "bottom" });
    arrowLine(s, nC.x + nC.w, 3.45 + dy, nO.x, 3.45 + dy, { color: C.NAVY });
    t(s, "조 단위 피로 현황\n(개인 정보 제외)", { x: nC.x + nC.w - 0.05, y: 3.5 + dy, w: nO.x - nC.x - nC.w + 0.1, h: 0.5, fontSize: 10, color: C.NAVY, align: "center" });
    // 공유
    arrowLine(s, nC.x + nC.w / 2, nC.y + nC.h, nC.x + nC.w / 2, nF.y, { color: C.NAVY });
    t(s, "리듬 공유 링크", { x: nC.x + nC.w / 2 + 0.1, y: 4.15 + dy, w: 1.6, h: 0.5, fontSize: 10, color: C.NAVY, valign: "middle" });
    arrowLine(s, nF.x, nF.y + nF.h / 2, nU.x + nU.w / 2, nU.y + nU.h, { color: C.MUTED, dash: "dash" });
    t(s, "함께 쓰기\n(새 사용자 유입)", { x: MX, y: 4.85 + dy, w: 2.0, h: 0.5, fontSize: 10, color: C.MUTED, align: "center", valign: "middle" });
    t(s, [R("돈의 흐름: ", { bold: true, color: C.NAVY }), R("B2C(개인 구독) 먼저, B2B(단체 구독)는 3단계")], { x: MX, y: 1.5, w: 8.2, h: 0.4, fontSize: 11.5, color: C.BODY, valign: "middle" });
    capt(ctx, s, 5.65, `${ctx.fig()} ON & OFF 비즈니스 모델 구조`, MX, 8.2);
    // 오른쪽 상품 카드
    const rx = 9.0, rw = SW - MX - rx;
    card(s, rx, 1.5, rw, 1.2, "무료", "근무표 등록, 오늘의 플랜, 이번 주 플랜, 아침 기록", { bar: C.GREY, size: 10 });
    card(s, rx, 2.85, rw, 1.55, "Plus  월 4,900원 (연 39,000원)", "근무 변경 자동 재설계와 알림, 졸음 위험 미리 알림, 리듬 공유 무제한, 내 몸에 맞춘 리듬 모델(2028년 추가)", { bar: C.ORANGE, size: 10, tcolor: C.ORANGE });
    card(s, rx, 4.55, rw, 1.9, "단체 구독  1인 월 3,000원", [R("병원 병동, 공장 교대 조 단위 (3단계). 근거(가설): 사업주의 야간작업자 건강관리 의무"), R("*", { color: C.ORANGE }), R(", 간호사 이직률 19.7%와 교대제 개선 시범사업"), R("**", { color: C.ORANGE }), R(" → 파일럿에서 지불 의향 확인")], { bar: C.NAVY, size: 10 });
    foot(ctx, s, [
      ["*", "산업안전보건법 제130조. 대상: 6개월간 22~06시 작업 월평균 4회 이상 또는 월평균 60시간 이상 (2014년부터 특수건강진단 대상)."],
      ["**", "구자현 (2025), 보건사회연구 45(4). 건강보험심사평가원 제2차 간호사 교대제 개선 시범사업 지침 (2025년 7월)."],
    ]);
  }
  {
    const s = S("비즈니스 모델과 시장", "Business Model & Market"); P.why = ctx.page;
    label(ctx, s, "왜 계속 쓰고, 왜 돈을 내는가");
    const lw = 6.0;
    let y = H(s, "계속 쓰는 이유: 쓸 일이 근무표에서 저절로 생긴다", MX, 1.48, lw);
    const rows = [
      ["매일", "오늘의 플랜", "출근 전과 퇴근길에 오늘 언제 자고 커피를 끊을지 확인"],
      ["매달", "근무표 공지일", "새 달 근무표를 넣으면 한 달 플랜이 생김"],
      ["수시", "근무 변경 재설계", ex("교대근무자 63%가 지난 4주에\n근무표 변경 1회 이상")],
      ["누적", "개인 리듬 모델", "아침 기록과 워치 기록이 쌓일수록 내 몸에 맞게 보정"],
    ];
    rows.forEach((r, i) => {
      const yy = y + i * 0.82;
      chip(ctx, s, MX, yy + 0.2, 0.75, r[0], { size: 10.5, fill: i === 2 ? C.ORANGE : C.NAVY });
      t(s, r[1], { x: MX + 0.9, y: yy, w: 1.75, h: 0.7, fontSize: 11.5, bold: true, color: C.NAVY, valign: "middle" });
      t(s, r[2], { x: MX + 2.65, y: yy, w: lw - 2.65, h: 0.7, fontSize: 10.5, color: C.BODY, valign: "middle" });
      if (i < 3) s.addShape(LINE, { x: MX, y: yy + 0.76, w: lw, h: 0, line: { color: C.LINE, width: 0.75, dashType: "dash" } });
    });
    greyBox(ctx, s, MX, y + 3.3, lw, 0.72, [R("v1과 다른 점: 매칭은 상대가 모여야 쓸모가 생기지만(콜드 스타트)\n리듬 코치는 혼자 써도 첫날부터 쓸모가 있음")], { size: 10.5 });
    const rx = 6.85, rw = SW - MX - rx;
    y = H(s, "돈을 내는 이유: 이미 쓰는 돈의 일부를 '타이밍'에", rx, 1.48, rw);
    const cw = (rw - 0.3) / 3;
    stat(ctx, s, rx, y, cw, 1.5, "70", "%", [R("{예시} ", { bold: true, color: C.EX }), R("수면에 지출")], "교대근무자 27명 중 19명", { vcolor: C.EX, vsize: 26 });
    stat(ctx, s, rx + cw + 0.15, y, cw, 1.5, "1만~3만", " 원", [R("{예시} ", { bold: true, color: C.EX }), R("월 지출")], "응답 중앙값", { vcolor: C.EX, vsize: 20 });
    stat(ctx, s, rx + 2 * (cw + 0.15), y, cw, 1.5, "5,500", "원", "비교 기준", "마이듀티 프리미엄 월 요금", { vsize: 24 });
    t(s, bl([
      "Plus 4,900원 = 이미 사 둔 수면 용품을 '언제' 쓸지 알려 주는 값",
      "돈을 내는 기능: 졸음 위험 미리 알림, 근무 변경 자동 재설계와 알림",
      "2028년부터: 내 몸에 맞춘 리듬 모델 (워치 수면 기록으로 보정)",
      [R("남은 숙제: ", { bold: true, color: C.INK }), ...ex("비소개 Plus 클릭 17%"), R(". 클릭은 결제가 아니므로 웹 Plus(2027.07) 실제 결제 전환 5%로 확인")],
    ]), { x: rx, y: y + 1.68, w: rw, h: 1.95, fontSize: 10.5, paraSpaceAfter: 6 });
    navyBox(ctx, s, MX, 6.12, CW, 0.6, [R("매일 쓰는 이유는 근무표가, 돈을 내는 이유는 "), R("졸음 위험과 근무 변경", { color: C.ORL }), R("이 만든다")], { size: 15, align: "center" });
  }
  {
    const s = S("비즈니스 모델과 시장", "Business Model & Market"); P.tam = ctx.page;
    label(ctx, s, "시장 규모: 교대근무자 약 260만 명에서 시작");
    const cx = 3.75, bars = [
      { w: 6.5, c: C.NAVY, a: "TAM  약 1,529억 원", b: "교대근무자 약 260만 명 × 연 58,800원" },
      { w: 5.0, c: C.NAVY3, a: "SAM  약 492억 원", b: "그중 수면장애 위험군 32.2%, 약 84만 명" },
      { w: 3.5, c: C.ORANGE, a: "SOM  연 약 9.8억 원", b: "3년 안 SAM의 2%, 유료 약 1.7만 명" },
    ];
    bars.forEach((b, i) => {
      const y = 1.6 + i * 1.22;
      box(ctx, s, cx - b.w / 2, y, b.w, 1.08, { fill: b.c, line: b.c });
      t(s, lines([[R(b.a, { fontSize: 17, bold: true, color: C.WHITE })], [R(b.b, { fontSize: 10.5, color: C.WHITE })]]), { x: cx - b.w / 2 + 0.1, y, w: b.w - 0.2, h: 1.08, align: "center", valign: "middle", paraSpaceAfter: 2 });
    });
    capt(ctx, s, 1.6 + 3 * 1.22 + 0.02, `${ctx.fig()} ON & OFF 목표 시장 (Plus 구독 기준, 단체 구독 제외)`, MX, 6.6);
    const rx = 7.3, rw = SW - MX - rx;
    let y = H(s, "산정 근거", rx, 1.48, rw);
    const rows = [
      ["구분", "산정식", "값"],
      ["TAM", [R("임금근로자 2,241만 명 × 교대근무 11.6%", { breakLine: true }), R("× 연 58,800원"), R("*", { color: C.ORANGE })], "약 1,529억 원"],
      ["SAM", [R("TAM 인원 × 수면장애 위험군 32.2%"), R("**", { color: C.ORANGE })], "약 492억 원"],
      ["SOM", "SAM 인원의 2% (3년 목표 유료 사용자)", "연 약 9.8억 원"],
    ];
    table(ctx, s, rows, { x: rx, y: y + 0.02, w: rw, colW: [0.8, rw - 2.2, 1.4], rowH: [0.36, 0.62, 0.62, 0.62], firstBold: true });
    capt(ctx, s, y + 0.02 + 2.22 + 0.06, `${ctx.tab()} 시장 규모 산정식`, rx, rw);
    card(s, rx, 4.85, rw, 1.55, "숫자에 넣지 않은 더 큰 시장", bl([
      "교대근무 비율 13.9%를 쓰면 TAM 약 1,832억 원",
      [R("국내 수면 시장 2021년 약 3조 원 (2011년 4,800억 원)"), R("***", { color: C.ORANGE })],
      "단체 구독(병원, 공장)과 확장 고객(격무 직장인, 연구직, 승무원)",
    ]), { bar: C.NAVY, size: 10 });
    foot(ctx, s, [
      ["*", "연 58,800원 = Plus 월 4,900원 × 12개월. 임금근로자 수는 국가데이터처 2025년 8월 근로형태별 부가조사."],
      ["**", "강동경희대병원 수면센터 연구(624명)의 32.2%를 전국에 적용한 추정 (이데일리, 2025년 3월 19일).   ***  한국수면산업협회 추정."],
      ["※", "TAM(전체 시장): 서비스가 닿을 수 있는 전체 규모, SAM(유효 시장): 지금 제품으로 노릴 수 있는 규모, SOM(수익 시장): 3년 안 확보 목표."],
    ]);
  }
  {
    const s = S("비즈니스 모델과 시장", "Business Model & Market"); P.gtm = ctx.page;
    label(ctx, s, "고객 확보 전략: 근무표가 나오는 날을 잡는다");
    const cols = [
      ["1단계  0~6개월", "무료 웹앱", ["고객: 간호사, 생산직 교대근무자", "채널: 간호사, 생산직, 소방 커뮤니티 글", "근무표 공지일 캠페인: 매달 근무표가 나오는 날 '이번 달 플랜 받기'", "인터뷰 참여자의 동료 추천"], "게이트: 4주 유지율 40%\nMAU(월간 활성 사용자) 3,000명"],
      ["2단계  6~12개월", "웹 Plus와 앱 출시", ["웹 Plus 출시 (2027.07, 실제 결제)", "가격 테스트 (4,900원과 3,900원)", "앱 출시 (iOS, Android, 2027.12)", "리듬 공유로 가족과 연인 유입, 워치 연동"], "게이트: 신규 가입자의\nPlus 유료 전환 5%"],
      ["3단계  12개월~", "단체 구독", ["고객: 병원 간호부, 공장 산업보건 담당자", "개인 사용자가 많은 병동과 교대 조부터 파일럿 (2028.01~06 무료)", "야간작업 특수건강진단과 연계해 제안", "조 단위 피로 현황 (개인 정보 제외)"], "게이트: 단체 구독 파일럿 2곳"],
    ];
    const cw = (CW - 0.6) / 3, y0 = 1.5, ch = 3.95;
    cols.forEach((c, i) => {
      const x = MX + i * (cw + 0.3);
      box(ctx, s, x, y0, cw, ch, { fill: C.WHITE, line: i === 0 ? C.ORANGE : C.LINE, lw: i === 0 ? 1.5 : 1 });
      s.addShape(RECT, { x, y: y0, w: cw, h: 0.75, fill: { color: i === 0 ? C.ORANGE : C.NAVY }, line: { color: i === 0 ? C.ORANGE : C.NAVY, width: 0 } });
      t(s, lines([[R(c[0], { fontSize: 10.5, color: "E6ECF5" })], [R(c[1], { fontSize: 14, bold: true, color: C.WHITE })]]), { x: x + 0.2, y: y0, w: cw - 0.4, h: 0.75, valign: "middle", paraSpaceAfter: 0 });
      t(s, bl(c[2]), { x: x + 0.2, y: y0 + 0.9, w: cw - 0.4, h: 2.2, fontSize: 10.5, paraSpaceAfter: 5 });
      box(ctx, s, x + 0.15, y0 + ch - 0.7, cw - 0.3, 0.55, { fill: C.BG, line: C.BG });
      t(s, c[3], { x: x + 0.25, y: y0 + ch - 0.7, w: cw - 0.5, h: 0.55, fontSize: 10.5, bold: true, color: C.NAVY, valign: "middle" });
      if (i < 2) arrowR(ctx, s, x + cw + 0.04, y0 + 0.24, 0.22, 0.27, C.GREY);
    });
    capt(ctx, s, y0 + ch + 0.06, `${ctx.fig()} 단계별 고객 확보 전략과 다음 단계로 가는 조건 (게이트)`);
    navyBox(ctx, s, MX, 5.95, CW, 0.65, [R("개인이 먼저 쓰고  →  같은 병동, 같은 조로 퍼지고  →  "), R("그 사용 현황으로 단체 구독을 제안", { color: C.ORL })], { size: 15, align: "center" });
  }

  // ───────────── 07 사업화 계획과 재무 ─────────────
  divider(ctx, "Plan & Financials", "사업화 계획과 재무", "07"); P.s07 = ctx.page;
  {
    const s = S("사업화 계획과 재무", "Plan & Financials"); P.gantt = ctx.page;
    label(ctx, s, "추진 일정: 시드 18개월 (2027년 1월~2028년 6월)");
    const nx = MX, nw = 3.45, ow = 0.85, X0 = nx + nw + ow, GW = SW - MX - X0, mw = GW / 18, y0 = 1.5;
    s.addShape(RECT, { x: nx, y: y0, w: SW - 2 * MX, h: 0.64, fill: { color: C.NAVY }, line: { color: C.NAVY, width: 0 } });
    t(s, "추진 내용", { x: nx + 0.1, y: y0, w: nw - 0.2, h: 0.64, fontSize: 10.5, bold: true, color: C.WHITE, valign: "middle" });
    t(s, "담당", { x: nx + nw, y: y0, w: ow, h: 0.64, fontSize: 10.5, bold: true, color: C.WHITE, align: "center", valign: "middle" });
    t(s, "2027년", { x: X0, y: y0, w: mw * 12, h: 0.32, fontSize: 10.5, bold: true, color: C.WHITE, align: "center", valign: "middle" });
    t(s, "2028년", { x: X0 + mw * 12, y: y0, w: mw * 6, h: 0.32, fontSize: 10.5, bold: true, color: C.WHITE, align: "center", valign: "middle" });
    ["1분기", "2분기", "3분기", "4분기", "1분기", "2분기"].forEach((q, i) => t(s, q, { x: X0 + i * mw * 3, y: y0 + 0.32, w: mw * 3, h: 0.32, fontSize: 10, color: "C9D5E6", align: "center", valign: "middle" }));
    s.addShape(LINE, { x: X0 + mw * 12, y: y0, w: 0, h: 0.64, line: { color: C.WHITE, width: 1 } });
    const tasks = [
      ["법인 설립과 시드 투자", "오승민", 1, 1],
      ["TIPS R&D 착수와 수행 (2029년 2월까지)", "오승민", 3, 18, true],
      ["웹앱 정식 공개, 커뮤니티 캠페인", "정연우", 1, 6],
      ["웹 Plus 출시와 가격 테스트", "정연우", 7, 12],
      ["앱 개발과 출시 (iOS, Android)", "정연우", 4, 12],
      ["워치 수면 기록 연동", "심채영", 6, 12],
      ["근무표 사진 인식 (베타 → 정식)", "심채영", 3, 14],
      ["수면일지, KSS 1차 검증", "정연우", 9, 12],
      ["개인 리듬 모델 연구 (2028년 12월까지)", "오승민", 9, 18, true],
      ["단체 구독 파일럿 (병동, 교대 조)", "오승민", 13, 18],
      ["Pre-A 라운드 준비", "오승민", 16, 18],
    ];
    const rh = 0.32, ty = y0 + 0.64;
    tasks.forEach((tk, i) => {
      const y = ty + i * rh;
      if (i % 2 === 1) s.addShape(RECT, { x: nx, y, w: SW - 2 * MX, h: rh, fill: { color: "F7F8FA" }, line: { color: "F7F8FA", width: 0 } });
      t(s, tk[0], { x: nx + 0.1, y, w: nw - 0.15, h: rh, fontSize: 10, color: C.INK, valign: "middle" });
      t(s, tk[1], { x: nx + nw, y, w: ow, h: rh, fontSize: 10, color: C.BODY, align: "center", valign: "middle" });
      const c = i === 9 ? C.ORANGE : C.NAVY3;
      s.addShape(RECT, { x: X0 + (tk[2] - 1) * mw + 0.03, y: y + 0.09, w: (tk[3] - tk[2] + 1) * mw - 0.06 - (tk[4] ? 0.2 : 0), h: rh - 0.18, fill: { color: c }, line: { color: c, width: 0 } });
      if (tk[4]) arrowR(ctx, s, X0 + GW - 0.26, y + 0.06, 0.2, 0.2, C.NAVY3);
    });
    for (let q = 0; q <= 6; q++) s.addShape(LINE, { x: X0 + q * 3 * mw, y: ty, w: 0, h: rh * tasks.length + 0.5, line: { color: C.LINE, width: 0.75 } });
    const my = ty + rh * tasks.length;
    s.addShape(RECT, { x: nx, y: my, w: SW - 2 * MX, h: 0.46, fill: { color: "FFF4EC" }, line: { color: "FFF4EC", width: 0 } });
    t(s, "마일스톤", { x: nx + 0.1, y: my, w: nw, h: 0.5, fontSize: 10.5, bold: true, color: C.ORANGE, valign: "middle" });
    [[2, "M2"], [6, "M6"], [12, "M12"], [18, "M18"]].forEach(([m, lb]) => {
      const x = X0 + (m - 0.5) * mw;
      s.addShape(ctx.pres.shapes.DIAMOND, { x: x - 0.12, y: my + 0.13, w: 0.24, h: 0.24, fill: { color: C.ORANGE }, line: { color: C.ORANGE, width: 0 } });
      t(s, lb, { x: m === 18 ? x - 0.75 : x + 0.15, y: my, w: 0.6, h: 0.5, fontSize: 10, bold: true, color: C.ORANGE, valign: "middle", align: m === 18 ? "right" : "left" });
    });
    s.addShape(LINE, { x: nx, y: my + 0.5, w: SW - 2 * MX, h: 0, line: { color: C.LINE, width: 0.75 } });
    capt(ctx, s, my + 0.56, `${ctx.fig()} 시드 투자 뒤 18개월 추진 일정과 마일스톤`);
    t(s, bl([
      "M2 TIPS R&D 착수 (2027.03)    M6 웹앱 MAU 3,000명, 4주 유지율 40%",
      "M12 웹 Plus 신규 가입자 유료 전환 5%, 앱 출시    M18 MAU 2만 명, 유료 1,000명, 단체 구독 파일럿 2곳 → Pre-A 라운드",
    ]), { x: MX, y: my + 0.86, w: CW, h: 0.5, fontSize: 10 });
  }
  {
    const s = S("사업화 계획과 재무", "Plan & Financials"); P.revenue = ctx.page;
    label(ctx, s, "매출 계획 (가정): 2029년 약 7억 원, 2030년 약 23억 원");
    vbars(ctx, s, 1.35, 2.05, 5.0, 3.15, ["2027", "2028", "2029", "2030"], [
      { name: "Plus 구독", color: C.NAVY, values: [4, 82, 573, 1823] },
      { name: "단체 구독", color: C.ORANGE, values: [0, 16, 124, 432] },
    ], { max: 2500, fmt: v => v.toLocaleString("en-US"), xTitle: "연도" });
    t(s, "단위: 백만 원", { x: 4.6, y: 1.9, w: 1.75, h: 0.24, fontSize: 9, color: C.MUTED, align: "right" });
    capt(ctx, s, 5.85, `${ctx.fig()} 연도별 매출 계획 (백만 원, 가정)`, MX, 6.2);
    const rx = 7.0, rw = SW - MX - rx;
    const rows = [
      ["구분", "2027", "2028", "2029", "2030"],
      ["연말 MAU (명)", "1만", "5만", "20만", "50만"],
      ["연말 유료 사용자 (명)", "300", "2,500", "1.7만", "4.5만"],
      ["유료 사용자 / MAU", "3%", "5%", "8.5%", "9%"],
      ["Plus 매출", "4", "82", "573", "1,823"],
      ["단체 구독 매출", "-", "16", "124", "432"],
      [{ text: "매출 합계", options: { bold: true, color: C.INK } }, { text: "4", options: { bold: true, color: C.INK } }, { text: "98", options: { bold: true, color: C.INK } }, { text: "697", options: { bold: true, color: C.INK } }, { text: "2,255", options: { bold: true, color: C.INK } }],
      ["연말 단체 구독 (곳)", "-", "3", "20", "60"],
      ["상시 고용 (명)", "3", "5", "8", "12"],
    ];
    table(ctx, s, rows, { x: rx, y: 1.5, w: rw, colW: [1.88, 1.0, 1.0, 1.0, 1.0], rowH: [0.36].concat(Array(8).fill(0.4)), firstBold: true, center: true });
    capt(ctx, s, 1.5 + 0.36 + 3.2 + 0.06, `${ctx.tab()} 연도별 사용자, 매출(백만 원), 고용 계획 (가정)`, rx, rw);
    t(s, bl([
      "Plus 매출 = 연중 평균 유료 사용자 × 연 58,800원 (월 결제 기준, 연간 결제 반영 시 최대 34% 감소)",
      "2027년은 웹 Plus 출시(7월) 뒤 6개월: 평균 150명 × 6개월 × 4,900원",
      "단체 구독 = 평균 곳 수 × 300명 × 월 3,000원 (2028년은 7월부터 3곳 유료)",
    ]), { x: rx, y: 5.5, w: rw, h: 1.4, fontSize: 10, paraSpaceAfter: 3 });
    t(s, lines([[R("시드 2억 원 (2027.01)  →  TIPS R&D 최대 8억 원 (2027.03~2029.02)")], [R("→  Pre-A 라운드 (2028년 하반기)")]]), { x: MX, y: 6.2, w: 6.2, h: 0.55, fontSize: 10, bold: true, color: C.NAVY, align: "center", valign: "middle" });
  }

  // ───────────── 08 팀과 회사 ─────────────
  divider(ctx, "Team & Company", "팀과 회사", "08"); P.s08 = ctx.page;
  {
    const s = S("팀과 회사", "Team & Company"); P.company = ctx.page;
    label(ctx, s, "회사 개요와 연혁");
    const lw = 5.75;
    const rows = [
      ["항목", "내용"],
      ["회사명", "㈜시차 (SICHA Inc.), 2027년 1월 설립 예정"],
      ["서비스", "ON & OFF (온앤오프), 교대근무자 AI 리듬 코치"],
      ["사업 분야", "디지털 수면 코칭 (생활 코칭, 의료 진단 아님)"],
      ["이름의 뜻", "SICHA = Same Interest, Different Clock, Happy Alignment"],
      ["구성원", "3명 (고려대학교 대학원 컴퓨터학과 2명, 반도체시스템공학과 1명)"],
      ["연락처", "osmnick@korea.ac.kr (대표 오승민)"],
      ["TIPS 운영사", "고려대학교기술지주(주) (가정)"],
    ];
    table(ctx, s, rows, { x: MX, y: 1.5, w: lw, colW: [1.35, lw - 1.35], rowH: [0.36].concat(Array(7).fill(0.52)), firstBold: true });
    capt(ctx, s, 1.5 + 0.36 + 3.64 + 0.06, `${ctx.tab()} 회사 개요`, MX, lw);
    const rx = 6.75, rw = SW - MX - rx, lx = rx + 0.25;
    t(s, "주요 연혁", { x: rx, y: 1.45, w: rw, h: 0.34, fontSize: 12.5, bold: true, color: C.NAVY });
    const hist = [
      ["2026.09", "팀 결성 (AAA725 기업가정신과 기술창업)", 0],
      ["2026.10", "공감하기와 문제 정의, 고객군 A~D 설정", 0],
      ["2026.11", "v1 프로토타입, 테스트 15명, 중간 발표", 0],
      ["2026.12", [R("v2 피벗 (AI 리듬 코치), 리듬 엔진 구현, "), ...ex("인터뷰 5명과 v2 테스트 32명"), R(", 특허 출원 준비")], 0],
      ["2027.01", "법인 설립, 시드 2억 원 유치 (계획)", 1],
      ["2027.03", "TIPS R&D 착수 (계획)", 1],
    ];
    const ty = 1.95, th = 0.78;
    s.addShape(LINE, { x: lx, y: ty + 0.12, w: 0, h: th * (hist.length - 1), line: { color: C.LINE, width: 2 } });
    hist.forEach((h, i) => {
      const y = ty + i * th, fut = h[2];
      s.addShape(OVAL, { x: lx - 0.1, y: y + 0.02, w: 0.2, h: 0.2, fill: { color: fut ? C.WHITE : C.ORANGE }, line: { color: C.ORANGE, width: 1.5 } });
      t(s, h[0], { x: lx + 0.25, y: y - 0.06, w: 1.0, h: 0.34, fontSize: 11.5, bold: true, color: fut ? C.MUTED : C.NAVY, valign: "middle" });
      t(s, h[1], { x: lx + 1.3, y: y - 0.06, w: rw - 1.55, h: 0.7, fontSize: 10.5, color: fut ? C.MUTED : C.BODY });
    });
    capt(ctx, s, ty + th * hist.length - 0.05, `${ctx.fig()} 팀 결성부터 TIPS 착수까지의 연혁 (속이 빈 점은 계획)`, rx, rw);
  }
  {
    const s = S("팀과 회사", "Team & Company"); P.team = ctx.page;
    label(ctx, s, "팀 소개");
    const people = [
      ["team_oh.png", "오승민", "대표 (COO)", "고려대학교 대학원 컴퓨터학과 석박통합과정", ["과제 총괄과 투자 유치", "개인 리듬 모델 연구", "단체 구독 제휴"], "osmnick@korea.ac.kr"],
      ["team_sim.png", "심채영", "CTO", "고려대학교 대학원 컴퓨터학과", ["리듬 엔진과 웹앱 개발", "근무표 사진 인식, 워치 연동", "서버, 보안, 데이터 연동"], "simcy1024@korea.ac.kr"],
      ["team_jeong.png", "정연우", "CPO", "고려대학교 대학원 반도체시스템공학과", ["서비스 기획과 화면 설계", "앱, 알림, 리듬 공유 책임", "인터뷰, 설문, 검증 운영"], "yw_jeong@korea.ac.kr"],
    ];
    const cw = (CW - 0.4) / 3, cy = 1.5, chh = 3.95;
    people.forEach((p, i) => {
      const x = MX + i * (cw + 0.2);
      box(ctx, s, x, cy, cw, chh, { fill: C.WHITE, line: C.LINE });
      s.addShape(RECT, { x, y: cy, w: cw, h: 0.06, fill: { color: i === 0 ? C.ORANGE : C.NAVY }, line: { color: i === 0 ? C.ORANGE : C.NAVY, width: 0 } });
      s.addImage({ path: FIG(p[0]), x: x + 0.25, y: cy + 0.3, w: 1.35, h: 1.35 });
      t(s, p[1], { x: x + 1.8, y: cy + 0.38, w: cw - 2.0, h: 0.45, fontSize: 18, bold: true, color: C.INK, valign: "middle" });
      chip(ctx, s, x + 1.8, cy + 0.9, 1.3, p[2], { size: 10.5, fill: i === 0 ? C.ORANGE : C.NAVY });
      t(s, p[3], { x: x + 1.8, y: cy + 1.25, w: cw - 2.0, h: 0.5, fontSize: 9.5, color: C.MUTED });
      s.addShape(LINE, { x: x + 0.25, y: cy + 1.9, w: cw - 0.5, h: 0, line: { color: C.LINE, width: 0.75 } });
      t(s, "담당", { x: x + 0.25, y: cy + 2.0, w: cw - 0.5, h: 0.3, fontSize: 10.5, bold: true, color: C.NAVY });
      t(s, bl(p[4]), { x: x + 0.25, y: cy + 2.32, w: cw - 0.5, h: 1.1, fontSize: 10.5, paraSpaceAfter: 3 });
      t(s, p[5], { x: x + 0.25, y: cy + chh - 0.42, w: cw - 0.5, h: 0.3, fontSize: 10, color: C.BODY });
    });
    capt(ctx, s, cy + chh + 0.06, `${ctx.fig()} 창업팀 구성 (COO 최고운영책임자, CTO 최고기술책임자, CPO 최고제품책임자, 사진 대신 캐릭터 아바타)`);
    const bw = (CW - 0.3) / 2, by = 5.85, bh = 0.9;
    box(ctx, s, MX, by, bw, bh, { fill: C.BG, line: C.BG });
    t(s, [R("채용 계획: ", { bold: true, color: C.NAVY }), R("상시 고용 2027년 3명 → 2028년 5명 → 2029년 8명 → 2030년 12명\n(개발, 데이터, 사업개발 순으로 충원)")], { x: MX + 0.2, y: by, w: bw - 0.4, h: bh, fontSize: 10.5, color: C.BODY, valign: "middle" });
    box(ctx, s, MX + bw + 0.3, by, bw, bh, { fill: C.BG, line: C.BG });
    t(s, [R("자문 계획: ", { bold: true, color: C.NAVY }), R("수면 전문가 (섭외 예정, 시드 0.15억 원 배정), 산업보건 전문가 (단체 구독 단계)")], { x: MX + bw + 0.5, y: by, w: bw - 0.4, h: bh, fontSize: 10.5, color: C.BODY, valign: "middle" });
  }

  // ───────────── 09 투자 요청 ─────────────
  divider(ctx, "Investment", "투자 요청", "09"); P.s09 = ctx.page;
  {
    const s = S("투자 요청", "Investment"); P.invest = ctx.page;
    label(ctx, s, "투자 요청: 시드 2억 원, 18개월 운영 자금");
    s.addShape(OVAL, { x: 0.85, y: 1.6, w: 2.95, h: 2.95, fill: { color: C.NAVY }, line: { color: C.ORANGE, width: 3 } });
    t(s, lines([[R("시드 투자 요청", { fontSize: 12.5, color: "C9D5E6" })], [R("2억 원", { fontSize: 36, bold: true, color: C.WHITE })], [R("투자 밸류: 별도 협의", { fontSize: 10, color: "C9D5E6" })]]), { x: 0.85, y: 1.6, w: 2.95, h: 2.95, align: "center", valign: "middle", paraSpaceAfter: 2 });
    t(s, "TIPS 연계", { x: MX, y: 4.75, w: 3.75, h: 0.3, fontSize: 12, bold: true, color: C.NAVY });
    t(s, bl([
      "TIPS 운영사가 1~2억 원을 먼저 투자하고 추천하면 정부가 R&D를 매칭*",
      "일반트랙 R&D 2년 최대 8억 원 (2026년부터)*",
      "시드는 회사 운영, TIPS R&D는 기술개발",
    ]), { x: MX, y: 5.08, w: 3.75, h: 1.6, fontSize: 10, paraSpaceAfter: 4 });
    const mx = 4.6, mw = 4.4;
    let y = H(s, "투자금 사용처", mx, 1.48, mw);
    const uses = [
      ["인건비", 1.1, 55, "팀원 2명 급여 (대표는 TIPS R&D 인건비)"],
      ["사용자 확보 마케팅", 0.35, 17.5, "커뮤니티, 근무표 공지일 캠페인"],
      ["앱 개발과 인프라", 0.3, 15, "서버, 앱스토어, 사진 인식 외부 서비스, 워치 연동"],
      ["수면 전문가 자문과 검증", 0.15, 7.5, "수면일지와 KSS 비교 검증"],
      ["특허, 법무, 개인정보 보호", 0.1, 5, "특허 출원, 개인정보 처리방침"],
    ];
    uses.forEach((u, i) => {
      const yy = y + i * 0.86;
      t(s, u[0], { x: mx, y: yy, w: 2.6, h: 0.28, fontSize: 11, bold: true, color: C.INK, valign: "middle" });
      t(s, `${u[1]}억 원 (${u[2]}%)`, { x: mx + 2.4, y: yy, w: 2.0, h: 0.28, fontSize: 11, bold: true, color: i === 0 ? C.ORANGE : C.NAVY, align: "right", valign: "middle" });
      s.addShape(RECT, { x: mx, y: yy + 0.33, w: mw, h: 0.14, fill: { color: C.BG2 }, line: { color: C.BG2, width: 0 } });
      s.addShape(RECT, { x: mx, y: yy + 0.33, w: mw * u[2] / 55, h: 0.14, fill: { color: i === 0 ? C.ORANGE : C.NAVY3 }, line: { color: i === 0 ? C.ORANGE : C.NAVY3, width: 0 } });
      t(s, u[3], { x: mx, y: yy + 0.5, w: mw, h: 0.26, fontSize: 10, color: C.MUTED, valign: "middle" });
    });
    capt(ctx, s, y + 5 * 0.86 + 0.02, `${ctx.fig()} 시드 2억 원 사용처 (막대 길이는 인건비 대비 비율)`, mx, mw);
    const rx = 9.4, rw = SW - MX - rx;
    y = H(s, "마일스톤 (투자 뒤)", rx, 1.48, rw);
    const ms = [["M2", "TIPS R&D 착수"], ["M6", "웹앱 MAU 3,000명, 4주 유지율 40%"], ["M12", "웹 Plus 신규 가입자 유료 전환 5%\n앱 출시"], ["M18", "MAU 2만 명, 유료 1,000명\n단체 구독 파일럿 2곳"]];
    ms.forEach((m, i) => {
      const yy = y + i * 1.0;
      box(ctx, s, rx, yy, rw, 0.86, { fill: i === 3 ? "FFF4EC" : C.BG, line: i === 3 ? C.ORANGE : C.BG });
      t(s, m[0], { x: rx + 0.12, y: yy, w: 0.7, h: 0.86, fontSize: 15, bold: true, color: C.ORANGE, valign: "middle" });
      t(s, m[1], { x: rx + 0.85, y: yy, w: rw - 0.95, h: 0.86, fontSize: 10.5, color: C.INK, valign: "middle" });
    });
    t(s, "→ Pre-A 라운드", { x: rx, y: y + 4.05, w: rw, h: 0.4, fontSize: 13, bold: true, color: C.NAVY, align: "center", valign: "middle" });
    foot(ctx, s, [["*", "중소벤처기업부 TIPS 일반트랙 R&D 지원단가 상향 (2년 5억 원 → 8억 원, 2026년부터, 헬로티 보도). 운영사는 고려대학교기술지주(주)로 가정."]]);
  }
  {
    const s = S("투자 요청", "Investment"); P.fund = ctx.page;
    label(ctx, s, "자금 소요 계획 (반기별, 백만 원)");
    const B = (x) => ({ text: x, options: { bold: true, color: C.INK } });
    const rows = [
      ["항목", "2027 상반기", "2027 하반기", "2028 상반기", "합계", "비중", "주요 내용"],
      ["인건비", "33", "36", "41", "110", "55%", "팀원 2명 급여 (1인 월 약 300만 원, 4대 보험 포함)"],
      ["앱 개발과 인프라", "12", "10", "8", "30", "15%", "서버, 앱스토어 등록, 근무표 사진 인식 외부 서비스, 워치 연동"],
      ["사용자 확보 마케팅", "5", "12", "18", "35", "17.5%", "교대근무자 커뮤니티, 근무표 공지일 캠페인, 앱 출시 홍보"],
      ["수면 전문가 자문과 검증", "5", "5", "5", "15", "7.5%", "수면일지와 KSS 비교 검증, 규칙 감수"],
      ["특허, 법무, 개인정보 보호", "6", "2", "2", "10", "5%", "특허 출원, 개인정보 처리방침, 법인 설립"],
      [B("지출 합계"), B("61"), B("65"), B("74"), B("200"), B("100%"), ""],
      ["매출 (가정)", "0", "4", "25", "29", "", "웹 Plus 2027.07부터 (단체 구독 파일럿은 무료)"],
      [B("기말 잔액"), B("139"), B("78"), B("29"), "", "", "시드 2억 원 기준, TIPS R&D 자금은 별도"],
    ];
    table(ctx, s, rows, { x: MX, y: 1.48, w: CW, colW: [2.55, 1.25, 1.25, 1.25, 1.0, 0.9, 4.23], rowH: [0.38].concat(Array(8).fill(0.46)), firstBold: true, center: true, leftCols: [6] });
    capt(ctx, s, 1.48 + 0.38 + 3.68 + 0.06, `${ctx.tab()} 시드 2억 원의 반기별 자금 소요 계획 (백만 원)`);
    navyBox(ctx, s, MX, 6.0, CW, 0.65, [R("18개월 뒤 잔액 약 0.3억 원 + TIPS R&D로 기술개발  →  "), R("MAU 2만 명, 유료 1,000명으로 Pre-A 라운드", { color: C.ORL })], { size: 15, align: "center" });
  }

  // ───────────── 비전과 마무리 ─────────────
  {
    const s = S("비전", "Vision"); P.vision = ctx.page;
    t(s, "모든 교대근무자의 OFF를 지킨다", { x: MX, y: 1.3, w: CW, h: 0.8, fontSize: 32, bold: true, color: C.NAVY, align: "center", valign: "middle" });
    t(s, "ON은 근무표가 정해도, OFF는 ON & OFF가 지켜요", { x: MX, y: 2.1, w: CW, h: 0.45, fontSize: 16, color: C.ORANGE, align: "center", valign: "middle" });
    const steps = [["2027", "교대근무자 개인", "간호사, 생산직, 소방, 관제"], ["2028", "단체 구독", "병원 병동, 공장 교대 조"], ["2029", "확장 고객", "격무 직장인, 연구직, 승무원 시차"], ["그다음", "일본 진출 검토", "간호, 제조 교대근무 시장 (방향)"]];
    const n = 4, w = 3.2, ov = 0.12, y = 3.2, h = 1.55;
    steps.forEach((st, i) => {
      const x = MX + i * (w - ov - 0.02);
      const c = i === 0 ? C.ORANGE : [C.NAVY, C.NAVY2, C.NAVY3][i - 1];
      s.addShape(ctx.pres.shapes.CHEVRON, { x, y, w, h, fill: { color: c }, line: { color: C.WHITE, width: 2 } });
      t(s, lines([[R(st[0], { fontSize: 11, color: "E6ECF5" })], [R(st[1], { fontSize: 15, bold: true, color: C.WHITE })], [R(st[2], { fontSize: 10, color: "E6ECF5" })]]), { x: x + 0.55, y, w: w - 1.1, h, align: "center", valign: "middle", paraSpaceAfter: 2 });
    });
    capt(ctx, s, y + h + 0.1, `${ctx.fig()} 고객 확장 순서`);
    navyBox(ctx, s, 1.6, 5.55, SW - 3.2, 0.85, [R("사회적 시차를 줄여, 교대근무자가 쉬는 날을 "), R("회복이 아니라 자기 삶에", { color: C.ORL }), R(" 쓰게 한다")], { size: 16, align: "center" });
  }
  {
    const s = ctx.pres.addSlide(); ctx.page++; P.thanks = ctx.page;
    s.background = { color: C.NAVY };
    s.addShape(RECT, { x: 0, y: 0, w: 0.22, h: SH, fill: { color: C.ORANGE }, line: { color: C.ORANGE, width: 0 } });
    t(s, "감사합니다", { x: 1.2, y: 1.9, w: 11, h: 0.9, fontSize: 40, bold: true, color: C.WHITE });
    t(s, "Thank you", { x: 1.2, y: 2.8, w: 11, h: 0.5, fontSize: 18, color: "AFC0D8" });
    s.addShape(LINE, { x: 1.2, y: 3.55, w: 2.2, h: 0, line: { color: C.ORANGE, width: 2 } });
    t(s, lines([
      [R("㈜시차  |  ON & OFF", { bold: true, color: C.WHITE, fontSize: 14 })],
      [R("오승민 (대표)  osmnick@korea.ac.kr", { color: "C9D5E6", fontSize: 12 })],
      [R("심채영 (CTO)  simcy1024@korea.ac.kr", { color: "C9D5E6", fontSize: 12 })],
      [R("정연우 (CPO)  yw_jeong@korea.ac.kr", { color: "C9D5E6", fontSize: 12 })],
    ]), { x: 1.2, y: 3.8, w: 8, h: 1.6, paraSpaceAfter: 4 });
    t(s, [R("ON ", { bold: true, color: C.WHITE }), R("& ", { bold: true, color: C.ORANGE }), R("OFF", { bold: true, color: C.WHITE }), R("   " + ctx.page, { color: "AFC0D8" })], { x: 10.4, y: 6.85, w: 2.48, h: 0.3, fontSize: 11, align: "right" });
  }

  // ───────────── 부록 ─────────────
  divider(ctx, "Appendix", "부록: 디자인 씽킹 과정, 엔진 규칙, 출처", "부록"); P.app = ctx.page;
  {
    const s = S("부록", "Appendix"); P.a1 = ctx.page;
    label(ctx, s, "부록 1. 디자인 씽킹: 테스트 뒤 어느 단계로 돌아가나");
    const names = [["공감하기", "Empathize"], ["문제 정의하기", "Define"], ["아이디어 내기", "Ideate"], ["프로토타입", "Prototype"], ["시험하기", "Test"]];
    const bw = 2.0, gap = (CW - 5 * bw) / 4, by = 1.55, bh = 0.75;
    names.forEach((n, i) => {
      const x = MX + i * (bw + gap), hl = i === 0 || i === 1;
      box(ctx, s, x, by, bw, bh, { fill: hl ? "FFF4EC" : C.WHITE, line: hl ? C.ORANGE : C.LINE, lw: hl ? 1.5 : 1 });
      t(s, lines([[R(n[0], { bold: true, color: hl ? C.ORANGE : C.NAVY, fontSize: 12 })], [R(n[1], { fontSize: 9.5, color: C.MUTED })]]), { x, y: by, w: bw, h: bh, align: "center", valign: "middle", paraSpaceAfter: 0 });
      if (i < 4) arrowR(ctx, s, x + bw + gap / 2 - 0.13, by + bh / 2 - 0.12, 0.26, 0.24, C.GREY);
    });
    const xT = MX + 4 * (bw + gap) + bw / 2, xI = MX + 2 * (bw + gap) + bw / 2, xE = MX + bw / 2;
    const yG = by + bh + 0.32, yR = by + bh + 0.78;
    arrowLine(s, xT - 0.3, by + bh, xT - 0.3, yG, { color: C.GREY, noArrow: true });
    arrowLine(s, xT - 0.3, yG, xI, yG, { color: C.GREY, noArrow: true });
    arrowLine(s, xI, yG, xI, by + bh + 0.03, { color: C.GREY });
    t(s, "해결책만 틀렸을 때: 기능을 고친다", { x: xI + 0.15, y: yG - 0.3, w: 3.6, h: 0.26, fontSize: 10, italic: true, color: C.MUTED });
    arrowLine(s, xT + 0.3, by + bh, xT + 0.3, yR, { color: C.ORANGE, noArrow: true, width: 2 });
    arrowLine(s, xT + 0.3, yR, xE, yR, { color: C.ORANGE, noArrow: true, width: 2 });
    arrowLine(s, xE, yR, xE, by + bh + 0.03, { color: C.ORANGE, width: 2 });
    t(s, "니즈가 진짜인지 의심될 때: 문제를 다시 찾는다 (우리 경우)", { x: xE + 0.15, y: yR + 0.04, w: 6, h: 0.28, fontSize: 10.5, bold: true, italic: true, color: C.ORANGE });
    capt(ctx, s, yR + 0.4, `${ctx.fig()} 디자인 씽킹 5단계에서 테스트 결과에 따라 돌아가는 단계`);
    const yy = 3.7, cw = (CW - 0.4) / 2;
    let y2 = H(s, "강의자료 근거", MX, yy, cw);
    t(s, bl([
      [R("서론: ", { bold: true, color: C.INK }), R("시험하기는 사용자에게 의견을 받고 반복 개선하는 단계. 테스트는 끝이 아니라 되돌아가는 출발점")],
      [R("1단계 공감하기: ", { bold: true, color: C.INK }), R("문제 발견은 YES, 해결책 탐색은 NO. v1 테스트는 해결책(가격, 기능)을 물었음")],
      [R("2단계 문제 정의하기: ", { bold: true, color: C.INK }), R("핵심 니즈는 Real, Valuable, Inspiring으로 고름. \"수요가 없을 수도\"는 Real에 대한 의문")],
    ]), { x: MX, y: y2, w: cw, h: 2.4, fontSize: 10.5, paraSpaceAfter: 6 });
    const rx = MX + cw + 0.4;
    y2 = H(s, "우리 경우에 적용하면", rx, yy, cw);
    const rr = [["해결책만 틀렸다", "아이디어나 프로토타입으로 돌아가 기능을 고침", false], ["니즈가 Real인지 의심된다", "공감하기로 돌아가 다시 인터뷰하고 POV를 새로 씀", true]];
    rr.forEach((r, i) => {
      const y3 = y2 + i * 0.62;
      t(s, r[0], { x: rx, y: y3, w: 2.2, h: 0.5, fontSize: 11, bold: true, color: r[2] ? C.ORANGE : C.INK, valign: "middle" });
      t(s, "→", { x: rx + 2.2, y: y3, w: 0.35, h: 0.5, fontSize: 12, color: r[2] ? C.ORANGE : C.MUTED, align: "center", valign: "middle" });
      t(s, r[1], { x: rx + 2.6, y: y3, w: cw - 2.6, h: 0.5, fontSize: 10.5, bold: r[2], color: r[2] ? C.ORANGE : C.BODY, valign: "middle" });
    });
    navyBox(ctx, s, rx, y2 + 1.45, cw, 0.8, [R("그래서 프로토타입을 고치는 대신, "), R("공감하기로 돌아가 POV를 다시 씀", { color: C.ORL })], { size: 13, align: "center" });
  }
  {
    const s = S("부록", "Appendix"); P.a2 = ctx.page;
    label(ctx, s, "부록 2. 5 Whys와 공감 지도");
    const steps = [
      ["출발점 (v1에서 본 문제)", "약속을 미루거나 취소한다", ex("5명 모두\n지난 4주에 1번 이상", { fontSize: 9.5 })],
      ["왜 1", "당일에 너무 피곤해서", ex("5명 중 4명", { fontSize: 9.5 })],
      ["왜 2", "쉬는 날에도 회복이 안 돼서", ex("나이트 다음 날\n오후까지 잠", { fontSize: 9.5 })],
      ["왜 3", "낮에 자면 깊게 못 자서", [R("몸은 낮을\n깨어 있을 시간으로 앎", { fontSize: 9.5 })]],
      ["왜 4", "근무가 며칠마다 바뀌어 몸이 따라갈 틈이 없어서", [R("3교대, 4조 2교대의\n공통점", { fontSize: 9.5 })]],
      ["왜 5", "언제 자고, 커피를 끊고, 빛을 피할지 몰라서", ex("도구는 있는데\n타이밍을 모름", { fontSize: 9.5 })],
    ];
    const n = 6, gap = 0.25, bw = (CW - gap * (n - 1)) / n, by = 1.5, bh = 1.6;
    steps.forEach((st, i) => {
      const x = MX + i * (bw + gap), hl = i === n - 1;
      box(ctx, s, x, by, bw, bh, { fill: hl ? "FFF4EC" : C.WHITE, line: hl ? C.ORANGE : C.LINE, lw: hl ? 1.5 : 1 });
      t(s, lines([[R(st[0], { fontSize: 9.5, bold: true, color: hl ? C.ORANGE : C.MUTED })], [R(st[1], { fontSize: 10.5, bold: true, color: hl ? C.ORANGE : C.INK })], st[2]]), { x: x + 0.1, y: by + 0.1, w: bw - 0.2, h: bh - 0.2, paraSpaceAfter: 4 });
      if (i < n - 1) arrowR(ctx, s, x + bw + 0.03, by + bh / 2 - 0.1, 0.19, 0.2, i === n - 2 ? C.ORANGE : C.GREY);
    });
    capt(ctx, s, by + bh + 0.06, `${ctx.fig()} 5 Whys로 찾은 근본 원인: 몸의 시계와 근무 시계의 어긋남, 그리고 맞추는 타이밍을 모름`);
    const gx = MX, gy = 3.62, gw = 7.4, gh = 2.85, cw = gw / 2, ch = gh / 2;
    const q = [
      ["말 (Say)", [ex("\"이제 적응됐어요. 다들 이렇게 살아요.\""), ex("\"약속은 잡아요. 근데 당일에 취소해요.\"")]],
      ["행동 (Do)", [ex("나이트 다음 날 오후 3시까지 잠"), ex("커피 하루 4잔, 끊는 시각은 따로 없음")]],
      ["생각 (Think)", [ex("\"피곤한 건 교대근무니까 어쩔 수 없다\""), ex("\"쉬는 날 계획을 세우면 오히려 스트레스\"")]],
      ["감정 (Feel)", [ex("약속을 취소할 때마다 미안함"), ex("쉬는 날이 없어진 것 같은 허무함")]],
    ];
    q.forEach((qq, i) => {
      const x = gx + (i % 2) * cw, y = gy + Math.floor(i / 2) * ch;
      box(ctx, s, x, y, cw, ch, { fill: C.WHITE, line: C.LINE });
      t(s, qq[0], { x: x + 0.15, y: y + 0.08, w: cw - 0.3, h: 0.3, fontSize: 11, bold: true, color: C.NAVY });
      t(s, bl(qq[1]), { x: x + 0.15, y: y + 0.42, w: cw - 0.3, h: ch - 0.5, fontSize: 10, paraSpaceAfter: 3 });
    });
    capt(ctx, s, gy + gh + 0.06, `${ctx.fig()} 교대근무자 5명 인터뷰의 공감 지도`, gx, gw);
    const rx = gx + gw + 0.35, rw = SW - MX - rx;
    box(ctx, s, rx, gy, rw, 1.6, { fill: C.NAVY, line: C.NAVY });
    t(s, lines([[R("인사이트", { fontSize: 11, bold: true, color: C.ORL })], [...exL("말(적응됐다)과 행동(쉬는 날을 잠으로 보냄)이 어긋남. 적응이 아니라 체념이고, 도구는 있는데 쓰는 타이밍을 모름", { fontSize: 11.5, color: C.WHITE })]]), { x: rx + 0.2, y: gy + 0.1, w: rw - 0.4, h: 1.4, valign: "middle", paraSpaceAfter: 4 });
    t(s, bl([`외부 연구: 교대근무자 624명 중 32.2%가 수면장애 위험군 (${pg("p1")}쪽)`, `이 어긋남을 연구에서는 사회적 시차라고 부름 (${pg("p2")}쪽)`]), { x: rx, y: gy + 1.75, w: rw, h: 1.15, fontSize: 10, paraSpaceAfter: 4 });
  }
  {
    const s = S("부록", "Appendix"); P.a3 = ctx.page;
    label(ctx, s, "부록 3. POV 다시 쓰기: 사람이 아니라 컨디션이 필요했다");
    const B = x => ({ text: x, options: { bold: true, color: C.INK } });
    const rows = [
      ["", "v1 (중간 발표)", "v2 (지금)"],
      [B("사용자"), "교대나 격무로 남들과 근무 시간이 다른 2030 미혼 직장인", "근무표가 며칠마다 바뀌는 교대근무자"],
      [B("니즈"), "일정 때문에 매번 해명하지 않고 관계를 이어 가고 싶다", "쉬는 날을 회복이 아니라 자기 삶에 쓰고 싶다"],
      [B("인사이트"), "쉬는 시간이 겹치는 사람을 만나면 해결된다", "몸의 시계가 근무를 못 따라가는데, 맞추는 타이밍을 모른다"],
      [B("Real"), "의문: 소개 10명, 매칭 흐름을 끝까지 간 사람 0명", [R("외부 연구 32.2%, "), ...ex("인터뷰 5명 모두 피로 때문에 약속 취소")]],
      [B("Valuable"), "상대가 모여야 가치가 생긴다 (콜드 스타트)", "혼자 써도 첫날부터 가치가 있다"],
      [B("Inspiring"), "팀 이름 '시차'에서 출발", "팀 이름 '시차'의 진짜 뜻(사회적 시차)을 찾음"],
    ];
    table(ctx, s, rows, { x: MX, y: 1.48, w: CW, colW: [1.35, 5.54, 5.54], rowH: [0.36].concat(Array(6).fill(0.42)), hl: [2] });
    capt(ctx, s, 1.48 + 0.36 + 2.52 + 0.06, `${ctx.tab()} v1과 v2의 POV 비교와 핵심 니즈 기준(Real, Valuable, Inspiring) 점검`);
    let y = H(s, "v2 POV (강의자료 양식: ___는 ___하므로 ___할 방법이 필요하다)", MX, 4.75, CW);
    box(ctx, s, MX, y, CW, 0.95, { fill: C.BG, line: C.BG });
    t(s, [
      R("근무표가 며칠마다 바뀌는 교대근무자", { bold: true, color: C.INK }), R("는 "),
      R("몸의 시계가 근무를 따라가지 못해 쉬는 날까지 피로 회복에 쓰므로", { bold: true, color: C.INK }), R(", "),
      R("바뀌는 근무표에 맞춰 언제 자고, 커피를 끊고, 빛을 쬐거나 피할지 미리 알", { bold: true, color: C.ORANGE }), R(" 방법이 필요하다."),
    ], { x: MX + 0.25, y, w: CW - 0.5, h: 0.95, fontSize: 13, color: C.BODY, valign: "middle", align: "center" });
    navyBox(ctx, s, MX, 6.2, CW, 0.55, [R("그들에게 부족한 건 만날 사람이 아니라, "), R("만날 수 있는 컨디션", { color: C.ORL }), R("이었다")], { size: 14, align: "center" });
  }
  {
    const s = S("부록", "Appendix"); P.a4 = ctx.page;
    label(ctx, s, "부록 4. HMW(How Might We) 질문과 아이디어 선정");
    box(ctx, s, MX, 1.45, CW, 0.62, { fill: C.WHITE, line: C.ORANGE, lw: 1.5 });
    t(s, [R("대표 HMW  ", { bold: true, color: C.ORANGE, fontSize: 10.5 }), R("어떻게 하면 교대근무자가 근무표가 바뀌어도 몸의 시계를 빨리 맞춰, 쉬는 날을 자기 삶에 쓰게 할 수 있을까?", { bold: true, color: C.INK, fontSize: 12.5 })], { x: MX + 0.2, y: 1.45, w: CW - 0.4, h: 0.62, valign: "middle" });
    const rows = [
      ["HMW 질문 (어떻게 하면 ___를 ___할 수 있을까?)", "기능", "프로토타입에서 하는 일"],
      ["어떻게 하면 나이트 다음 날 회복에 쓰는 시간을 줄일 수 있을까?", "오늘의 플랜", "회복 수면 3시간 30분, 퇴근길 빛 피하기, 일어난 뒤 햇빛 15분"],
      ["어떻게 하면 근무가 바뀌는 순간 계획도 같이 바뀌게 할 수 있을까?", "근무 변경 재설계", "근무 하루를 바꾸면 메인 수면, 낮잠, 카페인 마감을 다시 계산"],
      ["어떻게 하면 졸음이 오는 시간을 미리 알 수 있을까?", "각성도 곡선", "앞으로 36시간 각성도를 예측해 근무 끝 무렵과 퇴근길 위험 표시"],
      ["어떻게 하면 컨디션 좋은 시간을 소중한 사람과 맞출 수 있을까?", "리듬 공유", "가족, 연인에게 수면 상태 링크, 함께 깨어 있는 시간 추천"],
    ];
    table(ctx, s, rows, { x: MX, y: 2.22, w: CW, colW: [5.3, 1.9, 5.23], rowH: [0.36, 0.44, 0.44, 0.44, 0.44], firstBold: false, hl: [1] });
    capt(ctx, s, 2.22 + 0.36 + 1.76 + 0.05, `${ctx.tab()} HMW 질문과 연결한 기능`);
    const C3 = (v, h) => ({ text: String(v), options: { align: "center", bold: !!h, color: h ? C.ORANGE : C.BODY } });
    const rows2 = [
      ["후보", "한 줄 설명", "외부 근거", "계속 쓸 이유", "돈 낼 사람", "지금 검증 가능", "v1 자산", "합계"],
      ["관계 일정 비서", "아는 사람과 만날 시간을 대신 잡아 줌", C3(1), C3(1), C3(1), C3(3), C3(3), C3(9)],
      ["오프피크 할인 플랫폼", "쉬는 시간대에 손님이 적은 가게 할인 연결", C3(2), C3(1), C3(2), C3(2), C3(2), C3(9)],
      ["교대 부모 돌봄 매칭", "부부 근무가 겹쳐 비는 시간에 돌봄 연결", C3(3), C3(3), C3(3), C3(1), C3(2), C3(12)],
      [{ text: "생체 리듬 코치", options: { bold: true, color: C.ORANGE } }, { text: "근무표로 수면, 카페인, 빛 플랜을 짜 줌", options: { color: C.ORANGE } }, C3(3, 1), C3(3, 1), C3(2, 1), C3(3, 1), C3(3, 1), C3(14, 1)],
    ];
    table(ctx, s, rows2, { x: MX, y: 4.8, w: CW, colW: [2.05, 4.0, 1.05, 1.15, 1.05, 1.25, 1.0, 0.88], rowH: [0.34, 0.34, 0.34, 0.34, 0.34] });
    capt(ctx, s, 4.8 + 1.7 + 0.05, [R(`${ctx.tab()} 아이디어 후보 4개의 기준별 점수 (3점 높음, 1점 낮음, `), ...ex("팀원 3명이 각자 매긴 뒤 합의"), R(")")]);
  }
  {
    const s = S("부록", "Appendix"); P.a5 = ctx.page;
    label(ctx, s, "부록 5. 리듬 엔진 규칙 10개 (수면 의학 권고 규칙)");
    const rows = [
      ["번호", "규칙", "조건", "계산 (c = 통근, L = 필요 수면, 준비 60분)"],
      ["1", "나이트 뒤 메인 수면", "근무 종료가 05:00~10:00", "종료 + c + 15분에 잠들기, 길이 L"],
      ["2", "마지막 나이트 뒤 회복 수면", "다음 근무까지 36시간 넘게 남음", "3시간 30분만 자고, 그날 밤 평소 취침 시각에 메인 수면"],
      ["3", "평소 메인 수면", "그 밖의 빈 시간", "취침 23:30 + 위상(아침형 −60분, 저녁형 +60분), 다음 근무에 맞춰 앞당김"],
      ["4", "퀵 리턴", "빈 시간 < L + c × 2 + 60분", "가능한 시간 전부 자고 경고, 다음 근무 중 휴식 때 20분 낮잠 권고"],
      ["5", "첫 나이트 전 낮잠", "나이트가 나이트 아닌 날 뒤에 옴", "출근 90분 전에 끝나는 90분 낮잠"],
      ["6", "당번 24시간", "소방 당비비 당번", "근무 중 02:00~04:00 짧은 휴식, 비번 첫날 회복 수면 4시간"],
      ["7", "카페인 마감", "모든 메인 수면", "다음 메인 수면 시작 − 6시간"],
      ["8", "빛 피하기", "나이트, 야간, 당번 종료 뒤", "종료부터 수면 시작까지 선글라스, 집은 어둡게"],
      ["9", "빛 쬐기", "나이트 시작, 평소 기상", "나이트 시작부터 4시간 밝은 빛, 평소 기상 뒤 30분 안 햇빛 15분"],
      ["10", "졸음 위험 시간", "깨어 있는데 각성도 < 35", "2-프로세스 모델 계산, 퇴근길과 겹치면 운전 주의"],
    ];
    table(ctx, s, rows, { x: MX, y: 1.48, w: CW, colW: [0.75, 2.45, 3.2, 6.03], rowH: [0.36].concat(Array(10).fill(0.43)), firstBold: false, center: false });
    capt(ctx, s, 1.48 + 0.36 + 4.3 + 0.06, `${ctx.tab()} 리듬 엔진 1단계 규칙 (프로토타입 v2 구현, 자동 테스트로 계산값 확인)`);
  }
  {
    const s = S("부록", "Appendix"); P.a6 = ctx.page;
    label(ctx, s, "부록 6. v2 테스트 설계: 설문 문항과 행동 기록");
    const rows = [
      ["키", "문항", "선택지", "쓰는 곳"],
      ["ref", "어떻게 참여하게 되셨나요?", "팀원 소개 / 지인 소개 / 커뮤니티 글 / 기타", "편향 통제"],
      ["shift", "근무 형태", "간호사 3교대 / 4조 2교대 / 소방 당비비 / 4조 3교대 / 그 외 교대 / 교대 아님", "응답자 구분"],
      ["lostoff", "지난 4주, 쉬는 날 중 잠이나 회복으로 하루를 거의 다 쓴 날은?", "0일 / 1~2일 / 3~4일 / 5일 이상", "H1"],
      ["reason", "지난 4주 약속을 미루거나 취소했다면, 가장 큰 이유는?", "피곤해서, 자야 해서 / 시간이 안 맞아서 / 근무표가 바뀌어서 / 미룬 적 없음 / 기타", "H2"],
      ["spend, amount", "지난 한 달 잠이나 피로 회복에 돈을 쓴 것과 금액", "수면 보조제 / 암막 커튼 / 수면 앱 / 병원 / 에너지 음료 / 없음, 금액 5구간", "H3"],
      ["changes", "지난 4주, 근무표가 공지된 뒤 바뀐 횟수", "0회 / 1회 / 2~3회 / 4회 이상", "H4"],
      ["useful, lack", "가장 쓸모 있었던 기능, 아쉬운 점", "기능 6개 중 최대 2개, 장문", "개선"],
      ["행동 기록", "근무 등록, 근무 변경 횟수, 알림 신청, Plus 클릭, 공유 링크, 이메일", "앱이 자동 기록", "H5"],
    ];
    table(ctx, s, rows, { x: MX, y: 1.48, w: CW, colW: [1.5, 4.6, 5.33, 1.0], rowH: [0.36].concat(Array(8).fill(0.5)), firstBold: true });
    capt(ctx, s, 1.48 + 0.36 + 4.0 + 0.06, `${ctx.tab()} 프로토타입 안 설문 문항 (구글폼으로 전송, Apps Script로 폼과 응답 시트 자동 생성)`);
    t(s, [R("설계 원칙: ", { bold: true, color: C.NAVY }), R("의향(쓸 건가요?) 대신 지난 4주 행동을 묻고, 말 대신 앱 안 행동(근무 등록, Plus 클릭)을 함께 기록. 소개와 비소개 응답을 따로 집계")], { x: MX, y: 6.2, w: CW, h: 0.5, fontSize: 10.5, color: C.BODY, valign: "middle" });
  }
  {
    const s = S("부록", "Appendix"); P.a7 = ctx.page;
    label(ctx, s, "부록 7. 출처");
    const src = [
      "국가데이터처 (2025). 경제활동인구조사 근로형태별 부가조사 (2025년 8월).",
      "교대근무 비율 11.6~13.9%: 제8기 국민건강영양조사, 제6차 근로환경조사 분석. Annals of Occupational and Environmental Medicine.",
      "백경희, 하권철 (2019). 교대근로자의 업무특성과 건강상태에 대한 연구: 제5차 근로환경조사를 중심으로. 한국산업보건학회지 29(4).",
      "이순용 (2025.3.19). 밤낮 바뀌는 교대 근무자, 건강하게 숙면 취하려면. 이데일리 (강동경희대병원 수면센터 신원철, 변정익 교수팀 연구).",
      "메디게이트뉴스 (2020.7.13). [슬립테크] 교대근무 간호사들 수면장애 심각...3일 연속 야간근무하면 불면증 6.5배, 4일 연속 20배.",
      "Coyne P 외 (2025). Using night shift worker and employee health stakeholder perspectives to inform the development of Arcashift. BMC Digital Health 3(1):25.",
      "서연옥, 김숙영 (2016). 간호사의 교대근무내성 영향요인. 간호사 317명.",
      "최수정, 주은연, 김경숙 (2021). 순환교대근무 간호사의 일주기유형에 따른 근무조별 수면시간, 사회적 시차, 주관적 수면장애 비교.",
      "구자현 (2025). 간호사 교대제 시범사업이 간호사 이직과 퇴직률에 미친 영향. 보건사회연구 45(4).",
      "건강보험심사평가원 (2025.7). 제2차 간호사 교대제 개선 시범사업 지침.",
      "산업안전보건법 제130조 (특수건강진단), 같은 법 시행규칙 (야간작업 대상 기준).",
      "국민건강보험공단 (2023). 수면장애 진료 인원. 한국수면산업협회, 국내 수면 시장 규모 추정 (2011, 2021).",
      "Borbély AA (1982). A two process model of sleep regulation. Human Neurobiology 1. Daan S, Beersma DGM, Borbély AA (1984). Am J Physiol 246.",
      "중소벤처기업부 (2025.12). TIPS 성과공유회, 일반트랙 R&D 지원단가 2년 5억 원 → 8억 원 (헬로티, 머니투데이 보도).",
      "Timeshifter Shift Work, Clairoe(구 Arcashift) 앱스토어 설명 (2026년 12월 확인). Healthify NZ, Timeshifter Shift Work app 안내. 마이듀티 공식 안내.",
    ];
    const half = 8, cw = (CW - 0.4) / 2;
    [src.slice(0, half), src.slice(half)].forEach((arr, k) => {
      t(s, arr.map((x, i) => ({ text: `${k * half + i + 1}. ${x}`, options: i < arr.length - 1 ? { breakLine: true } : {} })), { x: MX + k * (cw + 0.4), y: 1.5, w: cw, h: 5.3, fontSize: 9.5, color: C.BODY, paraSpaceAfter: 7, lineSpacingMultiple: 1.1 });
    });
  }

  // 목차 쪽수는 첫 패스 결과로 채운다
  return { ctx, P };
}

const first = build({});
const second = build(first.P);
const same = JSON.stringify(first.P) === JSON.stringify(second.P);
console.log("pages:", second.ctx.page, "stable:", same, JSON.stringify(second.P));
second.ctx.pres.writeFile({ fileName: "/home/claude/v2/deck/ONOFF_IR.pptx" }).then(f => console.log("wrote", f));

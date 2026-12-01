"""각성도 곡선 (프로토타입 리듬 엔진의 series()를 그대로 내보낸 값으로 그림). 남색, 주황 IR 색."""
import json, math
from datetime import datetime, timedelta
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
for f in fm.findSystemFonts():
    if "NotoSansCJK" in f: fm.fontManager.addfont(f)
plt.rcParams["font.family"] = "Noto Sans CJK KR"; plt.rcParams["axes.unicode_minus"] = False
d = json.load(open("/home/claude/v2/deck/figs/engine_series.json"))
hx = [p[0] for p in d["ser"]]; Y = [p[1] for p in d["ser"]]; AS = [p[2] for p in d["ser"]]
NAVY, GREY, OR, INK, MUT = "#2A3B57", "#B9C2CF", "#EE6A1F", "#1D2A3F", "#7A8596"
fig, ax = plt.subplots(figsize=(11.2, 3.6), dpi=200)
for a, b, lab in d["W"]: ax.axvspan(max(a, 0), min(b, 48), color=NAVY, alpha=0.12, lw=0)
for a, b, k in d["S"]: ax.axvspan(max(a, 0), min(b, 48), color=GREY, alpha=0.45, lw=0)
ax.axhline(35, color=MUT, lw=0.9, ls=(0, (4, 3)))
ax.plot(hx, Y, color="#C3CAD5", lw=1.4)
ax.plot(hx, [Y[i] if not AS[i] else float("nan") for i in range(len(Y))], color=INK, lw=1.7)
ax.plot(hx, [Y[i] if (not AS[i] and Y[i] < 35) else float("nan") for i in range(len(Y))], color=OR, lw=3.2, solid_capstyle="butt")
ax.set_xlim(0, 48); ax.set_ylim(0, 116)
w0 = datetime(2026, 12, 8, 12)
ticks = list(range(0, 49, 6)); ax.set_xticks(ticks)
ax.set_xticklabels([f"{(w0+timedelta(hours=k)).month}/{(w0+timedelta(hours=k)).day}\n{(w0+timedelta(hours=k)).hour:02d}시" for k in ticks], fontsize=9, color=INK)
ax.set_yticks([0, 35, 50, 100]); ax.tick_params(axis="y", labelsize=9, colors=INK)
for s in ["top", "right"]: ax.spines[s].set_visible(False)
ax.spines["left"].set_color(MUT); ax.spines["bottom"].set_color(MUT)
ax.set_xlabel("시각 (12월 8일 12시부터 48시간)", fontsize=10, color=INK, labelpad=6)
ax.set_ylabel("각성도 (0~100)", fontsize=10, color=INK, labelpad=6)
ax.xaxis.set_label_coords(0.5, -0.24); ax.yaxis.set_label_coords(-0.055, 0.5)
S = d["S"]
ax.text((0 + S[0][1]) / 2, 106, "메인 수면", fontsize=9, color=INK, ha="center")
ax.text((d["W"][0][0] + d["W"][0][1]) / 2, 106, "나이트 근무 (마지막)", fontsize=9, color=NAVY, ha="center")
ax.text((S[1][0] + S[1][1]) / 2, 113, "회복 수면\n3시간 30분", fontsize=9, color=INK, ha="center", va="top", linespacing=1.15)
ax.text((S[2][0] + min(S[2][1], 48)) / 2, 106, "메인 수면 (낮 리듬 복귀)", fontsize=9, color=INK, ha="center")
ax.annotate("졸음 위험 시간\n(근무 끝 무렵과 퇴근길)", xy=(18.2, 22), xytext=(25.0, 10), fontsize=9, color=OR, arrowprops=dict(arrowstyle="-", color=OR, lw=0.9))
ax.text(47.6, 37, "졸음 위험 기준 35", fontsize=8.5, color=MUT, ha="right", va="bottom")
fig.tight_layout(); fig.savefig("/home/claude/v2/deck/figs/curve_ir.png", bbox_inches="tight")
for h in [16, 17 + 40/60, 18 + 40/60, 27]:
    i = min(range(len(hx)), key=lambda j: abs(hx[j] - h)); print(round(h, 2), Y[i], AS[i])

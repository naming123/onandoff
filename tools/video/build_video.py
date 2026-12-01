"""4분 이내 TIPS 과제 발표 영상 만들기: TIPS 제안서 쪽 + 프로토타입 시연 녹화 + 합성 음성 + 자막.
결과: /home/claude/v2/video/ONOFF_TIPS_발표영상.mp4"""
import json, os, subprocess, sys, shutil, math
import numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(__file__))
from script import SCENES

V = "/home/claude/v2/video"; W, H, FPS = 1920, 1080, 30
TIPS = "/home/claude/v2/tips/ONOFF_TIPS_제안서.pdf"
NAVY, NAVY2, ORANGE, WHITE, SOFT = (29, 42, 63), (42, 59, 87), (238, 106, 31), (255, 255, 255), (201, 213, 230)
FB = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"; FM = "/usr/share/fonts/opentype/noto/NotoSansCJK-Medium.ttc"; FR = "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"
font = lambda p, s: ImageFont.truetype(p, s, index=1)
ENC = ["-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS)]
# TIPS 제안서 쪽 대응 (영상에서 보여 줄 쪽)
PAGE = {"market": 4, "p1": 5, "feedback": 1, "pivot": 8, "product": 19, "engine": 11, "tech": 12, "v1": 7, "a6": 9, "bm": 27, "tam": 25, "team": 35, "invest": 33}
LEAD, GAP, SLIDE_W, SLIDE_H, SX, SY = 0.35, 0.5, 1600, 900, 160, 14
DEMO_STEP = {
    "d1": ("근무 형태 고르기", "간호사 3교대, 4조 2교대,\n소방 당비비, 4조 3교대"),
    "d2": ("오늘의 플랜", "12월 9일 05:40\n마지막 나이트 근무 중"),
    "d3": ("다음 회복 수면", "07:45~11:15\n3시간 30분만 자고 일어나기"),
    "d4": ("각성도 곡선", "2-프로세스 수면 모델\n빨간 구간 = 졸음 위험 시간"),
    "d5": ("시각과 이유", "카페인 마감, 빛 피하기,\n회복 수면, 메인 수면"),
    "d6": ("이번 주 플랜", "퀵 리턴, 나이트 진입,\n회복 수면을 미리 표시"),
    "d7": ("근무 변경", "12월 11일\n데이 → 나이트"),
    "d8": ("근무 변경 재설계", "바뀐 9개 항목을\n바로 비교"),
    "d9": ("리듬 공유", "지금 자는 중,\n11:15에 일어나요"),
    "d10": ("Plus", "월 4,900원\n졸음 위험 미리 알림"),
}

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0: print(r.stderr[-1500:]); raise SystemExit("ffmpeg failed")

def wrap(text, fnt, maxw, draw):
    words = text.split(" "); lines = [""]
    for w in words:
        t = (lines[-1] + " " + w).strip()
        if draw.textlength(t, font=fnt) <= maxw: lines[-1] = t
        else: lines.append(w)
    if len(lines) == 2:  # 두 줄 균형
        allw = text.split(" "); best = None
        for k in range(1, len(allw)):
            a, b = " ".join(allw[:k]), " ".join(allw[k:])
            la, lb = draw.textlength(a, font=fnt), draw.textlength(b, font=fnt)
            if la <= maxw and lb <= maxw and (best is None or abs(la - lb) < best[0]): best = (abs(la - lb), [a, b])
        if best: lines = best[1]
    return lines

def subtitle_layer(text):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im); f = font(FM, 38)
    lines = wrap(text, f, 1640, d)
    y0 = SY + SLIDE_H + 12 + (H - (SY + SLIDE_H + 12) - len(lines) * 54) // 2
    for i, ln in enumerate(lines):
        tw = d.textlength(ln, font=f); d.text(((W - tw) / 2, y0 + i * 54), ln, font=f, fill=WHITE)
    return im

def base_frame():
    im = Image.new("RGB", (W, H), NAVY); d = ImageDraw.Draw(im)
    d.rectangle([0, H - 6, W, H], fill=ORANGE)
    return im

def slide_img(key):
    p = PAGE[key]; out = f"{V}/work/page_{p:02d}.png"
    if not os.path.exists(out):
        run(["pdftoppm", "-png", "-r", "144", "-f", str(p), "-l", str(p), "-singlefile", TIPS, out[:-4]])
    return Image.open(out).convert("RGB").resize((SLIDE_W, SLIDE_H), Image.LANCZOS)

def card(name):
    im = base_frame(); d = ImageDraw.Draw(im)
    if name == "end":
        d.text((160, 250), "ON", font=font(FB, 120), fill=WHITE); x = 160 + d.textlength("ON ", font=font(FB, 120))
        d.text((x, 250), "&", font=font(FB, 120), fill=ORANGE); x += d.textlength("& ", font=font(FB, 120))
        d.text((x, 250), "OFF", font=font(FB, 120), fill=WHITE)
        d.text((165, 420), "ON은 근무표가 정해도, OFF는 ON & OFF가 지켜요", font=font(FM, 46), fill=SOFT)
        d.rectangle([165, 510, 365, 516], fill=ORANGE)
        d.text((165, 560), "㈜시차  |  오승민, 심채영, 정연우", font=font(FB, 40), fill=WHITE)
        d.text((165, 625), "TIPS 과제: 교대근무자 근무표 기반 개인 생체리듬 예측과 수면 계획 자동 재설계 AI 리듬 코치 개발", font=font(FR, 30), fill=SOFT)
        d.text((165, 675), "소스코드(GitHub)와 이 영상의 주소는 TIPS 과제 제안서 부록에 있습니다.", font=font(FR, 30), fill=SOFT)
        d.text((165, 725), "osmnick@korea.ac.kr", font=font(FR, 30), fill=SOFT)
    return im

def still_clip(img, sub, dur, out, fade_in=False, fade_out=False):
    fr = img.copy().convert("RGBA")
    if sub: fr.alpha_composite(subtitle_layer(sub))
    png = out[:-4] + ".png"; fr.convert("RGB").save(png)
    vf = f"format=yuv420p,loop=-1:1,trim=duration={dur:.3f},setpts=PTS-STARTPTS"
    if fade_in: vf += ",fade=t=in:st=0:d=0.5"
    if fade_out: vf += f",fade=t=out:st={max(0, dur - 0.6):.3f}:d=0.6"
    tmp = out[:-4] + ".tmp.mp4"
    run(["ffmpeg", "-y", "-v", "error", "-framerate", str(FPS), "-i", png, "-vf", vf] + ENC + [tmp]); os.replace(tmp, out)

def main():
    os.makedirs(f"{V}/work", exist_ok=True)
    dur = json.load(open(f"{V}/tts/read_durations.json"))
    demo = json.load(open(f"{V}/demo_steps.json"))
    clips, voice = [], []  # voice: (start_sec, wav)
    t = 0.0
    for sc in SCENES:
        if sc["id"] == "s05":
            # ---- 시연 구간: 녹화 영상 + 오른쪽 단계 설명 + 자막
            steps, t_start = demo["steps"], demo["t_start"]
            total = steps["end"]
            bg = base_frame(); d = ImageDraw.Draw(bg)
            px, py, ph = 300, 34, 900; pw = round(780 * ph / 1688 / 2) * 2
            d.rounded_rectangle([px - 14, py - 14, px + pw + 14, py + ph + 14], radius=34, fill=(245, 247, 250))
            d.text((900, 90), "프로토타입 시연", font=font(FB, 34), fill=ORANGE)
            d.text((900, 140), "실제 동작 화면 (간호사 3교대, 2026년 12월 예시 근무표)", font=font(FR, 26), fill=SOFT)
            bg.save(f"{V}/work/demo_bg.png")
            overlays = []
            for i, (vis, disp, _) in enumerate(sc["items"]):
                k = vis[1]; a = steps[k] + 0.25; b = (steps[f"d{i+2}"] if i < 9 else total)
                lay = subtitle_layer(disp); dd = ImageDraw.Draw(lay)
                ttl, desc = DEMO_STEP[k]
                dd.text((900, 330), f"{i+1:02d}", font=font(FB, 40), fill=ORANGE)
                dd.text((900, 385), ttl, font=font(FB, 64), fill=WHITE)
                for j, ln in enumerate(desc.split("\n")): dd.text((900, 490 + j * 58), ln, font=font(FM, 40), fill=SOFT)
                p = f"{V}/work/demo_ov_{i:02d}.png"; lay.save(p); overlays.append((p, steps[k], b))
                voice.append((t + a, dur[f"s05_{i:02d}"], disp))
            inputs = ["-framerate", str(FPS), "-loop", "1", "-t", f"{total:.3f}", "-i", f"{V}/work/demo_bg.png",
                      "-ss", f"{t_start:.3f}", "-t", f"{total:.3f}", "-i", f"{V}/demo_raw.webm"]
            fc = f"[1:v]fps={FPS},scale={pw}:{ph}:flags=lanczos,setpts=PTS-STARTPTS[ph];[0:v][ph]overlay={px}:{py}[v0]"
            last = "v0"
            for j, (p, a, b) in enumerate(overlays):
                inputs += ["-i", p]
                fc += f";[{last}][{j+2}:v]overlay=0:0:enable='between(t,{a:.3f},{b:.3f})'[v{j+1}]"; last = f"v{j+1}"
            fc += f";[{last}]format=yuv420p[vout]"
            out = f"{V}/work/c_{len(clips):03d}.mp4"; tmp = out[:-4] + ".tmp.mp4"
            run(["ffmpeg", "-y", "-v", "error"] + inputs + ["-filter_complex", fc, "-map", "[vout]", "-t", f"{total:.3f}"] + ENC + [tmp]); os.replace(tmp, out)
            clips.append(out); t += total
            continue
        for i, (vis, disp, _) in enumerate(sc["items"]):
            k = f"{sc['id']}_{i:02d}"
            if vis[0] == "ir":
                img = base_frame(); img.paste(slide_img(vis[1]), (SX, SY))
            elif vis[1] == "title":
                img = base_frame(); p = 2; out_p = f"{V}/work/page_02.png"
                if not os.path.exists(out_p): run(["pdftoppm", "-png", "-r", "144", "-f", "2", "-l", "2", "-singlefile", TIPS, out_p[:-4]])
                img.paste(Image.open(out_p).convert("RGB").resize((SLIDE_W, SLIDE_H), Image.LANCZOS), (SX, SY))
            else:
                img = card(vis[1])
            first = len(clips) == 0; last_item = sc["id"] == "s10" and i == len(sc["items"]) - 1
            dd = (LEAD if i == 0 else 0) + dur[k] + GAP + (1.4 if last_item else 0)
            voice.append((t + (LEAD if i == 0 else 0), dur[k], disp))
            out = f"{V}/work/c_{len(clips):03d}.mp4"
            still_clip(img, disp, dd, out, fade_in=first, fade_out=last_item)
            clips.append(out); t += dd
    # ---- 이어 붙이기
    lst = f"{V}/work/list.txt"; open(lst, "w").write("".join(f"file '{c}'\n" for c in clips))
    silent = f"{V}/work/video_only.mp4"
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", silent])
    # ---- 배경음: 직접 합성한 잔잔한 화음 (저작권 없음). 내레이션 음성은 넣지 않음 (자막으로 전달)
    sr = 44100; total = t; n = int(math.ceil(total * sr)); tt = np.arange(n) / sr
    chords = [[261.63, 329.63, 392.00, 493.88], [220.00, 261.63, 329.63, 392.00], [174.61, 220.00, 261.63, 329.63], [196.00, 246.94, 293.66, 392.00]]
    seg = 8.0; pad = np.zeros(n, dtype=np.float64)
    for ci in range(int(total // seg) + 2):
        f0 = chords[ci % 4]; a0 = ci * seg - 1.5; a1 = a0 + seg + 3.0
        i0, i1 = max(0, int(a0 * sr)), min(n, int(a1 * sr))
        if i0 >= i1: continue
        x = tt[i0:i1] - a0; env = np.minimum(1, x / 2.0) * np.minimum(1, (a1 - a0 - x) / 2.0)
        sig = sum(np.sin(2 * np.pi * f * x) * (0.6 if k == 0 else 0.35) + 0.12 * np.sin(2 * np.pi * 2 * f * x) for k, f in enumerate(f0))
        sig += 0.25 * np.sin(2 * np.pi * (f0[0] / 2) * x)
        pad[i0:i1] += sig * env
    pad *= (1 + 0.08 * np.sin(2 * np.pi * 0.11 * tt))
    fade = np.minimum(1, tt / 2.5) * np.minimum(1, (total - tt) / 3.0)
    pad = pad / np.abs(pad).max() * 0.22 * np.clip(fade, 0, 1)
    sf.write(f"{V}/work/bed.wav", np.stack([pad, pad], 1).astype(np.float32), sr)
    final = f"{V}/ONOFF_TIPS_발표영상.mp4"; tmp = final[:-4] + ".tmp.mp4"
    run(["ffmpeg", "-y", "-v", "error", "-i", silent, "-i", f"{V}/work/bed.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-af", "lowpass=f=2400,volume=0.6", "-shortest", "-movflags", "+faststart", tmp])
    os.replace(tmp, final)
    # 자막 파일 (유튜브 업로드용 SRT)과 녹음용 대본
    def ts(x): h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60; return f"{h:02d}:{m:02d}:{int(s):02d},{int((s % 1) * 1000):03d}"
    srt = [f"{n_}\n{ts(st)} --> {ts(st + d_)}\n{txt}\n" for n_, (st, d_, txt) in enumerate(voice, 1)]
    open(f"{V}/ONOFF_TIPS_발표영상_자막.srt", "w").write("\n".join(srt))
    lines = ["ON & OFF TIPS 과제 발표 영상 대본 (화면 자막과 같음, 시각은 영상 기준)", ""]
    for st, d_, txt in voice: lines.append(f"[{int(st // 60)}:{st % 60:04.1f}] {txt}")
    open(f"{V}/ONOFF_TIPS_발표영상_대본.txt", "w").write("\n".join(lines) + "\n")
    print("duration", round(total, 2), "clips", len(clips))

if __name__ == "__main__":
    main()

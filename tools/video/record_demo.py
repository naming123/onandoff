"""프로토타입 시연 녹화. 단계마다 내레이션 길이만큼 머문다. 결과: demo_raw.webm + demo_steps.json"""
import json, os, subprocess, sys, time, glob, shutil
from playwright.sync_api import sync_playwright

V = "/home/claude/v2/video"
PROTO = "/home/claude/v2/proto"
dur = json.load(open(f"{V}/tts/read_durations.json"))
D = {f"d{i+1}": dur[f"s05_{i:02d}"] for i in range(10)}
GAP = 0.55
PORT = 8771
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"], cwd=PROTO, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
BASE = f"http://127.0.0.1:{PORT}/index.html"
TOUCH = """
(() => { const add = () => { if (document.getElementById('__touchcss')) return; const st=document.createElement('style'); st.id='__touchcss';
 st.textContent='.__tp{position:fixed;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(238,106,31,.35);border:2px solid rgba(238,106,31,.9);pointer-events:none;z-index:99999;animation:__tp .55s ease-out forwards}@keyframes __tp{0%{transform:scale(.4);opacity:1}100%{transform:scale(1.4);opacity:0}}';
 document.head.appendChild(st); };
 document.addEventListener('pointerdown', e => { add(); const d=document.createElement('div'); d.className='__tp'; d.style.left=e.clientX+'px'; d.style.top=e.clientY+'px'; document.body.appendChild(d); setTimeout(()=>d.remove(),700); }, true);
})();
"""
ZOOM = """(() => { const f = () => { if (document.getElementById('__zoomcss')) return; const st=document.createElement('style'); st.id='__zoomcss';
 st.textContent='html{zoom:2}.guide{display:none!important}.stage{padding:0!important;display:block!important;height:100%!important}.phone{width:100%!important;height:100%!important;min-height:0!important;border:0!important;border-radius:0!important;box-shadow:none!important}';
 (document.head||document.documentElement).appendChild(st); }; if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', f); else f(); })();"""
SCROLL = """([sel, to, ms]) => new Promise(res => { const el = sel === 'sheet' ? document.querySelector('.sheet') : document.querySelector('.body');
  if (!el) return res(-1); const from = el.scrollTop; const target = typeof to === 'number' ? to : (() => { const h=[...el.querySelectorAll('h3')].find(x=>x.textContent.includes(to)); return h ? h.closest('.card').offsetTop - 8 : from; })();
  const t0 = performance.now(); const step = now => { const k = Math.min(1, (now - t0) / ms); const e = k<.5 ? 2*k*k : 1-Math.pow(-2*k+2,2)/2; el.scrollTop = from + (target - from) * e; if (k < 1) requestAnimationFrame(step); else res(el.scrollTop); }; requestAnimationFrame(step); })"""

steps = {}
try:
    with sync_playwright() as p:
        br = p.chromium.launch()
        out = f"{V}/rec"; shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
        ctx = br.new_context(viewport={"width": 780, "height": 1688}, device_scale_factor=1, has_touch=True, locale="ko-KR",
                             record_video_dir=out, record_video_size={"width": 780, "height": 1688})
        ctx.add_init_script(ZOOM)
        ctx.add_init_script(TOUCH)
        pg = ctx.new_page()
        T0 = time.time()
        pg.goto(BASE + "?reset=1&now=2026-12-09T05:40"); pg.wait_for_timeout(900)
        t_start = time.time() - T0
        def mark(k): steps[k] = round(time.time() - T0 - t_start, 3)
        def hold(k, used0):
            left = D[k] + GAP - (time.time() - used0)
            if left > 0: pg.wait_for_timeout(int(left * 1000))
        def tap(sel, wait=450):
            pg.locator(sel).first.click(); pg.wait_for_timeout(wait)
        # d1 근무 형태 고르기
        mark("d1"); u = time.time()
        pg.wait_for_timeout(1300); tap("[data-act=begin]", 1300); tap("[data-act=type][data-v=nurse]", 900)
        hold("d1", u)
        # d2 오늘 화면
        mark("d2"); u = time.time()
        tap("[data-act=setupDone]", 600); hold("d2", u)
        # d3 다음 회복 수면 카드 (맨 위)
        mark("d3"); u = time.time(); hold("d3", u)
        # d4 각성도 곡선
        mark("d4"); u = time.time()
        pg.evaluate(SCROLL, ["body", "각성도 곡선", 1200]); hold("d4", u)
        # d5 오늘의 플랜
        mark("d5"); u = time.time()
        pg.evaluate(SCROLL, ["body", "오늘의 플랜", 1100]); pg.wait_for_timeout(300)
        cur = pg.evaluate("() => document.querySelector('.body').scrollTop")
        pg.evaluate(SCROLL, ["body", cur + 420, 2200]); hold("d5", u)
        # d6 이번 주 플랜
        mark("d6"); u = time.time()
        pg.evaluate(SCROLL, ["body", 0, 500]); tap("[data-act=tab][data-v=week]", 900)
        pg.evaluate(SCROLL, ["body", 260, 1800]); hold("d6", u)
        # d7 근무표에서 12/11 데이 → 나이트
        mark("d7"); u = time.time()
        tap("[data-act=tab][data-v=roster]", 1300); tap('[data-act=day][data-v="2026-12-11"]', 1200)
        rest = D["d7"] + GAP - (time.time() - u) - 0.4
        if rest > 0: pg.wait_for_timeout(int(rest * 1000))
        tap("[data-act=setCode][data-v=N]", 400)
        # d8 바뀐 항목 비교
        mark("d8"); u = time.time()
        pg.wait_for_timeout(1500); pg.evaluate(SCROLL, ["sheet", 400, 2600]); pg.wait_for_timeout(600)
        rest = D["d8"] + GAP - (time.time() - u) - 0.6
        if rest > 0: pg.wait_for_timeout(int(rest * 1000))
        tap("[data-act=close]", 600)
        # d9 리듬 공유
        mark("d9"); u = time.time()
        tap("[data-act=tab][data-v=share]", 900); hold("d9", u)
        # d10 Plus
        mark("d10"); u = time.time()
        tap("[data-act=tab][data-v=today]", 600)
        pg.evaluate(SCROLL, ["body", "Plus로 더 정확하게", 1200]); pg.wait_for_timeout(500)
        tap("[data-act=go][data-v=plus]", 900); hold("d10", u)
        pg.wait_for_timeout(600)
        steps["end"] = round(time.time() - T0 - t_start, 3)
        vid = pg.video.path()
        ctx.close(); br.close()
        shutil.move(vid, f"{V}/demo_raw.webm")
        json.dump({"t_start": round(t_start, 3), "steps": steps}, open(f"{V}/demo_steps.json", "w"), indent=1)
        print(json.dumps(steps), "t_start", t_start)
finally:
    srv.terminate()

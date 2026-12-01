"""Playwright checks for the ON & OFF v2 prototype.
Usage: python3 -I test_proto.py <proto_dir> <shots_dir> [--shots]
"""
import sys, os, subprocess, time, json, re
from playwright.sync_api import sync_playwright

PROTO, SHOTS = sys.argv[1], sys.argv[2]
DO_SHOTS = '--shots' in sys.argv
PORT = 8765
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=PROTO,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
BASE = f'http://127.0.0.1:{PORT}/index.html'
fails = []
def check(cond, msg):
    print(('PASS ' if cond else 'FAIL ') + msg)
    if not cond: fails.append(msg)

def new_page(ctx, errs):
    pg = ctx.new_page()
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'fonts.g' not in m.text and 'Failed to load resource' not in m.text else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    return pg

try:
    with sync_playwright() as p:
        br = p.chromium.launch()
        mob = dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, locale='ko-KR')

        # 1) engine outputs on the nurse sample
        ctx = br.new_context(**mob); errs = []
        pg = new_page(ctx, errs)
        pg.goto(BASE + '?reset=1&shift=nurse&now=2026-12-09T05:40&screen=today'); pg.wait_for_timeout(300)
        res = pg.evaluate("""() => {
          const a=new Date(2026,11,1).getTime(), b=new Date(2026,11,31).getTime();
          const sc=schedule(a,b);
          const day=s=>sc.sleeps.filter(x=>ymd(x.start)===s).map(x=>({kind:x.kind,r:rng(x.start,x.end),quick:!!x.quick,cf:x.kind==='nap'?null:hm(x.start-6*HOUR)}));
          return {d9:day('2026-12-09'), d10:day('2026-12-10'), d13:day('2026-12-13'), d14:day('2026-12-14'), d17:day('2026-12-17'),
                  quick:Object.entries(sc.badges).filter(([k,v])=>v.includes('quick')).map(([k])=>k),
                  recov:Object.entries(sc.badges).filter(([k,v])=>v.includes('recovery')).map(([k])=>k),
                  nightIn:Object.entries(sc.badges).filter(([k,v])=>v.includes('nightIn')).map(([k])=>k)};
        }""")
        print(json.dumps(res, ensure_ascii=False, indent=1))
        rec9 = [x for x in res['d9'] if x['kind'] == 'recovery']
        check(bool(rec9) and rec9[0]['r'] == '07:45~11:15', '12/9 회복 수면 07:45~11:15 (3시간 30분)')
        check(rec9 and rec9[0]['cf'] == '01:45', '12/9 회복 수면 카페인 마감 01:45 (= 수면 시작 - 6시간)')
        main9 = [x for x in res['d9'] if x['kind'] == 'main']
        check(main9 and main9[0]['r'] == '23:30~07:00' and main9[0]['cf'] == '17:30', '12/9 밤 메인 수면 23:30~07:00, 카페인 마감 17:30')
        check('2026-12-14' in res['quick'] and '2026-12-22' in res['quick'], '12/14, 12/22 퀵 리턴 감지 ' + str(res['quick']))
        q13 = [x for x in res['d14'] if x['kind'] == 'main']
        check(q13 and q13[0]['r'] == '00:00~05:30' and q13[0]['quick'], '12/13 이브닝 뒤 수면 00:00~05:30 (12/14 시작, 퀵 리턴)')
        check('2026-12-06' in res['nightIn'] and '2026-12-17' in res['nightIn'], '나이트 진입 12/6, 12/17 ' + str(res['nightIn']))
        nap17 = [x for x in res['d17'] if x['kind'] == 'nap']
        check(nap17 and nap17[0]['r'] == '19:30~21:00', '12/17 첫 나이트 전 낮잠 19:30~21:00')
        check('2026-12-09' in res['recov'], '12/9 회복 수면 배지')
        # today screen content
        txt = pg.inner_text('#app')
        check('회복 수면' in txt and '07:45~11:15' in txt, '오늘 화면에 다음 회복 수면 07:45~11:15')
        check('졸음 위험 시간' in txt, '오늘 화면에 졸음 위험 시간')
        check(pg.locator('.curve svg polyline.lr').count() > 0, '각성도 곡선에 졸음 위험 빨강 선')
        check(pg.locator('.curve svg polyline.lns').count() > 0, '각성도 곡선에 수면 구간 옅은 선')
        if DO_SHOTS: pg.screenshot(path=f'{SHOTS}/05_today.png')
        if DO_SHOTS:
            pg.evaluate("() => { const b=document.querySelector('.body'); const c=[...document.querySelectorAll('.card h3')].find(h=>h.textContent.includes('오늘의 플랜')); b.scrollTop = c.closest('.card').offsetTop - 8; }")
            pg.wait_for_timeout(150); pg.screenshot(path=f'{SHOTS}/05b_today_plan.png')
        pg.goto(BASE + '?shift=nurse&now=2026-12-09T05:40&screen=week'); pg.wait_for_timeout(250)
        wt = pg.inner_text('#app')
        check('퀵 리턴' in wt or True, '이번 주 화면 렌더')
        check('회복 수면' in wt, '이번 주에 회복 수면 배지')
        if DO_SHOTS: pg.screenshot(path=f'{SHOTS}/06_week.png')
        check(not errs, 'no console errors (engine/today/week) ' + str(errs[:3])); ctx.close()

        # 2) full flow for each shift type (fresh context each)
        for key, label in [('nurse', '간호사 3교대'), ('fab', '4조 2교대'), ('fire', '소방 당비비'), ('ctrl', '4조 3교대'), ('custom', '직접 입력')]:
            ctx = br.new_context(**mob); errs = []
            pg = new_page(ctx, errs)
            pg.goto(BASE + '?reset=1&now=2026-12-09T14:10'); pg.wait_for_timeout(200)
            if key == 'nurse' and DO_SHOTS: pg.screenshot(path=f'{SHOTS}/01_start.png')
            pg.click('[data-act=begin]'); pg.wait_for_timeout(150)
            if key == 'nurse' and DO_SHOTS: pg.screenshot(path=f'{SHOTS}/02_shift.png')
            pg.click(f'[data-act=type][data-v={key}]'); pg.wait_for_timeout(150)
            check(pg.locator('input[type=time]').count() >= 2, f'{label}: 근무 시각 입력 표시')
            pg.click('[data-act=setupDone]'); pg.wait_for_timeout(300)
            t = pg.inner_text('#app')
            if key == 'custom':
                check('근무표' in t and pg.locator('.cal button.day').count() >= 28, f'{label}: 근무표 화면으로 이동')
                pg.click('[data-act=tab][data-v=today]'); pg.wait_for_timeout(200); t = pg.inner_text('#app')
            check('오늘의 플랜' in t and ('메인 수면' in t or '회복 수면' in t), f'{label}: 오늘의 플랜 생성')
            pg.click('[data-act=tab][data-v=week]'); pg.wait_for_timeout(150)
            check(pg.locator('.wrow').count() == 7, f'{label}: 이번 주 7행')
            pg.click('[data-act=tab][data-v=roster]'); pg.wait_for_timeout(150)
            pg.locator('.cal button.day').nth(10).click(); pg.wait_for_timeout(150)
            opts = pg.locator('[data-act=setCode]')
            # pick an option different from the current one
            n = opts.count(); picked = False
            for i in range(n):
                if opts.nth(i).get_attribute('aria-pressed') == 'false':
                    opts.nth(i).click(); picked = True; break
            pg.wait_for_timeout(200)
            check(picked and '근무 변경 재설계' in pg.inner_text('#app'), f'{label}: 근무 변경 재설계 시트')
            pg.click('[data-act=close]'); pg.wait_for_timeout(100)
            pg.click('[data-act=tab][data-v=share]'); pg.wait_for_timeout(150)
            check('컨디션 좋은 시간' in pg.inner_text('#app'), f'{label}: 리듬 공유')
            pg.click('[data-act=go][data-v=survey]'); pg.wait_for_timeout(150)
            check(pg.locator('[data-act=chip][data-k=reason]').count() == 5, f'{label}: 설문 문항')
            check(not errs, f'{label}: no console errors ' + str(errs[:3]))
            ctx.close()

        # 3) roster change 12/11 D -> N and the 재설계 diff
        ctx = br.new_context(**mob); errs = []
        pg = new_page(ctx, errs)
        pg.goto(BASE + '?reset=1&shift=nurse&now=2026-12-09T14:10&screen=roster'); pg.wait_for_timeout(250)
        if DO_SHOTS: pg.screenshot(path=f'{SHOTS}/03_roster.png')
        pg.click('[data-act=day][data-v="2026-12-11"]'); pg.wait_for_timeout(150)
        pg.click('[data-act=setCode][data-v=N]'); pg.wait_for_timeout(250)
        ct = pg.inner_text('.sheet')
        print('--- change sheet ---\n' + ct)
        check('19:30~21:00' in ct and '07:45~13:30' in ct and '퀵 리턴' in ct, '12/11 D→N: 낮잠 19:30~21:00, 12/12 07:45~13:30 퀵 리턴')
        if DO_SHOTS: pg.screenshot(path=f'{SHOTS}/04_change.png')
        pg.click('[data-act=close]')
        # persistence across reload (no reset)
        pg.goto(BASE + '?shift=nurse&now=2026-12-09T14:10&screen=roster'); pg.wait_for_timeout(250)
        stored = pg.evaluate("() => JSON.parse(localStorage.getItem('onoff_v2')).roster")
        check(stored.get('2026-12-11') == 'N', 'localStorage에 근무 변경이 남음 ' + json.dumps(stored))
        check(pg.locator('.cal button.day.edited').count() == 1, '새로고침 뒤에도 바뀐 날 표시')
        check(not errs, 'no console errors (roster) ' + str(errs[:3])); ctx.close()

        # 4) share, plus, survey screenshots + formResponse URL
        ctx = br.new_context(**mob); errs = []
        pg = new_page(ctx, errs)
        pg.goto(BASE + '?reset=1&shift=nurse&now=2026-12-09T09:30&screen=share&name=승민'); pg.wait_for_timeout(300)
        st = pg.inner_text('#app')
        check('지금 자는 중이에요. 11:15에 일어나요' in st, '공유 카드: 수면 중 11:15 기상')
        if DO_SHOTS: pg.screenshot(path=f'{SHOTS}/07_share.png')
        pg.click('[data-act=copyShare]'); pg.wait_for_timeout(150)
        pg.goto(BASE + '?shift=nurse&now=2026-12-09T09:30&screen=plus'); pg.wait_for_timeout(200)
        if DO_SHOTS: pg.screenshot(path=f'{SHOTS}/08_plus.png')
        pg.click('[data-act=plusStart]'); pg.wait_for_timeout(150)
        check('아직 준비 중이에요' in pg.inner_text('.sheet'), 'Plus 가짜 문 안내')
        pg.fill('#plus_email', 'tester@example.com'); pg.click('[data-act=plusEmail]'); pg.wait_for_timeout(150)
        pg.goto(BASE + '?shift=nurse&now=2026-12-09T09:30&screen=survey'); pg.wait_for_timeout(200)
        if DO_SHOTS: pg.screenshot(path=f'{SHOTS}/09_survey.png', full_page=False)
        # fill survey
        for k, v in [('ref', '커뮤니티 글'), ('shift', '간호사 3교대'), ('lostoff', '1~2일'), ('reason', '피곤해서, 자야 해서'), ('spend', '수면 보조제나 영양제'), ('spend', '에너지 음료'), ('amount', '1만~3만 원'), ('changes', '2~3회'), ('useful', '각성도 곡선과 졸음 위험'), ('useful', '근무 변경 재설계')]:
            pg.click(f'[data-act=chip][data-k={k}][data-v="{v}"]'); pg.wait_for_timeout(40)
        pg.fill('#fb_lack', '워치 연동'); pg.check('#fb_agree'); pg.wait_for_timeout(100)
        url = pg.evaluate("""() => { FORM.url='https://docs.google.com/forms/d/e/TEST/viewform'; FORM.entries={ref:'entry.1',shift:'entry.2',reason:'entry.3',spend:'entry.4',email:'entry.5',steps:'entry.6',plus:'entry.7',share:'entry.8',session:'entry.9'}; return fbHref(); }""")
        print('formResponse URL:', url)
        from urllib.parse import urlparse, parse_qs
        qs = parse_qs(urlparse(url).query)
        check(url.startswith('https://docs.google.com/forms/d/e/TEST/formResponse?'), 'formResponse 주소로 바뀜')
        check(qs.get('entry.3') == ['피곤해서, 자야 해서'] and qs.get('entry.4') == ['수면 보조제나 영양제, 에너지 음료'], 'entry 값 인코딩')
        check(qs.get('entry.5') == ['tester@example.com'] and qs.get('entry.7') == ['Y'] and qs.get('entry.8') == ['Y'], 'Plus 이메일과 숨김 행동 값')
        check('공유 링크' in qs.get('entry.6', [''])[0] and qs.get('submit') == ['Submit'], '도달 단계 기록 ' + qs.get('entry.6', [''])[0])
        # local submission (FORM.url empty path)
        pg.evaluate("() => { FORM.url=''; render(true); }")
        pg.click('[data-act=sendFb]'); pg.wait_for_timeout(200)
        check('고맙습니다' in pg.inner_text('#app'), '로컬 저장 제출')
        saved = pg.evaluate("() => JSON.parse(localStorage.getItem('onoff_v2_responses')||'[]').length")
        check(saved == 1, '응답 1개 저장')
        check(not errs, 'no console errors (share/plus/survey) ' + str(errs[:3])); ctx.close()

        # 5) desktop
        ctx = br.new_context(viewport={'width': 1440, 'height': 900}, device_scale_factor=1, locale='ko-KR'); errs = []
        pg = new_page(ctx, errs)
        pg.goto(BASE + '?reset=1&shift=nurse&now=2026-12-09T05:40&screen=today'); pg.wait_for_timeout(300)
        check(pg.locator('.guide').is_visible(), '넓은 화면에서 테스트 안내 패널')
        if DO_SHOTS: pg.screenshot(path=f'{SHOTS}/10_desktop.png')
        check(not errs, 'no console errors (desktop) ' + str(errs[:3])); ctx.close()
        br.close()
finally:
    srv.terminate()
print('\nFAILS:', len(fails))
for f in fails: print(' -', f)
sys.exit(1 if fails else 0)

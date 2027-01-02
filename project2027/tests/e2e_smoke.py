"""Browser smoke test: serves the app from a NON-ROOT path (like GitHub Pages),
visits every module on an iPhone-sized viewport, exercises key flows, and fails on
console errors or horizontal overflow.  Usage: python3 tests/e2e_smoke.py [--shots DIR]"""
import http.server, threading, socketserver, os, sys, json, functools
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARENT, NAME = os.path.dirname(ROOT), os.path.basename(ROOT)
SHOTS = sys.argv[sys.argv.index('--shots') + 1] if '--shots' in sys.argv else None

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
handler = functools.partial(Q, directory=PARENT)
srv = socketserver.TCPServer(('127.0.0.1', 0), handler)
port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{port}/{NAME}/' + os.environ.get('P27_QUERY', '')

ROUTES = ['today', 'health/hydration', 'health/fasting', 'health/nutrition', 'health/training', 'health/body', 'health/sleep', 'health/activity', 'health/habits',
          'work/finance', 'work/cars', 'work/business', 'work/study', 'work/projects',
          'life/family', 'life/relationship', 'life/household', 'life/pets', 'life/calendar', 'life/inbox', 'life/goals',
          'progress/overview', 'progress/achievements', 'progress/stats', 'progress/reviews', 'progress/logs', 'progress/rewards',
          'settings/profile', 'settings/schedule', 'settings/evening', 'settings/health', 'settings/training', 'settings/commander', 'settings/xp', 'settings/household', 'settings/appearance', 'settings/data', 'settings/about']

errors, fails = [], []
def check(cond, msg):
    (print('  ok  ', msg) if cond else (fails.append(msg), print('  FAIL', msg)))

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, timezone_id='Australia/Adelaide', accept_downloads=True)
    page = ctx.new_page()
    page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(BASE + '#/today'); page.wait_for_selector('.card.hero', timeout=10000)
    check('DAY' in page.inner_text('.card.hero') or 'T−' in page.inner_text('.card.hero'), 'Today shows campaign day')

    # Import a preset (weekly pattern) via the real import flow
    preset = {'app': 'project2027', 'kind': 'preset', 'name': 'test preset', 'settings': {'ownerName': 'Tester', 'week': {'wed': 'kindyFull', 'thu': 'kindyFull', 'fri': 'kindyShort'}, 'labels': {'business': 'SPE3DY', 'printers': ['P2S', 'A1']}}, 'collections': {'pets': [{'id': 'pet1', 'name': 'Stella', 'species': 'Dog'}]}}
    pf = '/tmp/p2027-preset.json'; json.dump(preset, open(pf, 'w'))
    page.goto(BASE + '#/settings/data'); page.wait_for_timeout(300)
    page.set_input_files('text=Import preset file… >> input[type=file]', pf); page.wait_for_selector('text=Apply preset'); page.click('text=Apply preset'); page.wait_for_timeout(400)
    check(page.evaluate("window.__app.settings.ownerName") == 'Tester', 'preset import applied settings')
    check(page.evaluate("window.__app.store.all('pets').length") == 1, 'preset import added pet')

    # Visit all routes
    for r in ROUTES:
        page.goto(BASE + '#/' + r); page.wait_for_timeout(250)
        ow = page.evaluate('document.documentElement.scrollWidth') - (page.viewport_size or {}).get('width', 390)
        check(ow <= 1, f'{r}: no horizontal overflow ({ow}px)')
        check(page.query_selector('.card.bad h3') is None or 'Something went wrong' not in page.inner_text('main'), f'{r}: rendered without error')
        if SHOTS: page.screenshot(path=f'{SHOTS}/{r.replace("/", "_")}.png', full_page=False)

    # Hydration flow + persistence
    page.goto(BASE + '#/health/hydration'); page.wait_for_timeout(300)
    for ml in ['+400', '+500', '+250']: page.click(f'button:has-text("{ml}")'); page.wait_for_timeout(150)
    tot = page.evaluate("window.__app.actions.fluidsOn(window.__app.today).reduce((s,f)=>s+f.ml,0)")
    check(tot == 1150, f'hydration total 1150 (got {tot})')
    page.click('button:has-text("Undo")'); page.wait_for_timeout(200)
    page.reload(); page.wait_for_selector('.card'); page.wait_for_timeout(300)
    tot = page.evaluate("window.__app.actions.fluidsOn(window.__app.today).reduce((s,f)=>s+f.ml,0)")
    check(tot == 900, f'hydration after undo + reload = 900 (got {tot})')

    # Check a timeline task, reload, persisted
    page.goto(BASE + '#/today'); page.wait_for_timeout(400)
    page.click('button:has-text("Expanded")'); page.wait_for_timeout(300)
    box = page.query_selector('details.sect .item:has-text("wind-down") .check[aria-checked="false"]')
    oid = None
    if box:
        box.click(); page.wait_for_timeout(300)
        oid = page.evaluate("window.__app.store.all('occurrences').find(o=>o.status==='complete')?.id")
    page.reload(); page.wait_for_selector('.card.hero'); page.wait_for_timeout(300)
    check(oid and page.evaluate(f"window.__app.store.get('occurrences','{oid}')?.status") == 'complete', 'task completion persisted across reload')

    # Evening engine visible with reasons
    check('Why:' in page.inner_text('main'), 'evening mission shows WHY')

    # Quick add sheet opens and closes
    page.click('.fab'); page.wait_for_selector('.sheet'); check(True, 'quick add opens'); page.keyboard.press('Escape')

    # Car flow: add vehicle via store API then check detail renders profit
    page.evaluate("""(async()=>{const s=window.__app.store; await s.put('vehicles',{id:'vt',label:'Test car',status:'listed',purchaseCents:100000,manualHours:10}); await s.put('vehicleExpenses',{vehicleId:'vt',date:'2026-12-11',cents:50000,category:'parts'}); await window.__app.actions.markVehicleSold('vt',250000,'2026-12-11');})()""")
    page.goto(BASE + '#/work/cars/v/vt'); page.wait_for_timeout(400)
    txt = page.inner_text('main')
    check('$1,000.00' in txt and '66.67%' in txt and '$100.00' in txt, 'car detail: $1,000 profit, 66.67% ROI, $100/h')

    # Workout flow: quick rotation workout, one tick per exercise, finishes itself
    page.goto(BASE + '#/health/training'); page.wait_for_timeout(300)
    check('Chest & triceps' in page.inner_text('main'), 'rotation shows today\'s workout')
    check(len(page.query_selector_all('main svg.movefig')) == 5, 'demo figure for each exercise')
    page.click('.item:has-text("Push-ups")'); page.wait_for_timeout(300)
    check(page.is_visible('.sheet svg.movefig.lg') and 'youtube.com' in (page.get_attribute('.sheet a.btn', 'href') or ''), 'how-to sheet with demo and video link')
    page.keyboard.press('Escape'); page.wait_for_timeout(200)
    page.click('button:has-text("Start Chest & triceps")'); page.wait_for_timeout(400)
    checks = page.query_selector_all('main .card .item .check')
    check(len(checks) == 5, f'quick workout lists 5 exercises ({len(checks)})')
    for c in checks: c.click(); page.wait_for_timeout(150)
    page.wait_for_timeout(500)
    check(page.evaluate("window.__app.store.all('workouts')[0].status") == 'complete', 'workout completed after ticking all 5')
    check(page.evaluate("window.__app.actions.workoutKeyFor(window.__app.store.today())") == 'chestTri', 'today stays on the done workout')
    page.goto(BASE + '#/today'); page.wait_for_timeout(500)
    check("Today's 100%" in page.inner_text('main'), 'core goals card on Today')
    check(page.evaluate("window.__app.actions.core(window.__app.store.today()).items.find(i => i.key === 'workout').state") == 'done', 'workout core goal ticked')
    page.click('.item:has-text("Morning routine")'); page.wait_for_timeout(800)
    check(page.evaluate("window.__app.actions.core(window.__app.store.today()).items.find(i => i.key === 'morning').state") in ('done', 'excused'), 'one tap ticks the whole morning routine')

    # Backup export download
    page.goto(BASE + '#/settings/data'); page.wait_for_timeout(300)
    with page.expect_download() as dl: page.click('button:has-text("Export backup")')
    data = json.load(open(dl.value.path()))
    check(data['app'] == 'project2027' and 'collections' in data, 'backup exported with schema')

    # Offline: service worker caches shell, reload offline
    page.goto(BASE + '#/today'); page.wait_for_timeout(1500)
    sw = page.evaluate("navigator.serviceWorker.controller ? 'yes' : 'no'")
    if sw == 'no': page.reload(); page.wait_for_timeout(1500)
    ctx.set_offline(True)
    page.reload(); page.wait_for_timeout(1000)
    check(page.query_selector('.card.hero') is not None, 'loads offline after first visit')
    ctx.set_offline(False)

    # Desktop layout
    page.set_viewport_size({'width': 1280, 'height': 900}); page.goto(BASE + '#/today'); page.wait_for_timeout(400)
    check(page.is_visible('.sidebar'), 'desktop sidebar visible')
    if SHOTS: page.screenshot(path=f'{SHOTS}/desktop_today.png')
    b.close()

srv.shutdown()
real = [e for e in errors if 'favicon' not in e]
check(not real, f'no console errors ({len(real)})')
for e in real[:10]: print('   ', e[:300])
print(f'\n{len(fails)} failure(s)')
sys.exit(1 if fails else 0)

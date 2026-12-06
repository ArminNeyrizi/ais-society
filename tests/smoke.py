from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
MISSION = 'To ensure that artificial general intelligence benefits all people of Iran.'
FA_MISSION = 'تضمین اینکه هوش مصنوعی عمومی به نفع تمامی مردم ایران باشد.'

def run():
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}'
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            for width, height in ((1440, 900), (768, 1024), (390, 844), (320, 700)):
                page = browser.new_page(viewport={'width': width, 'height': height}, reduced_motion='reduce')
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                assert page.goto(base).status == 200
                assert page.request.get(base + '/logo.svg').status == 200
                expect(page.locator('h1')).to_have_text(MISSION)
                expect(page.locator('html')).to_have_attribute('dir', 'ltr')
                for lang in ('en', 'fa'):
                    if lang == 'fa':
                        page.locator('#language').click()
                        expect(page.locator('h1')).to_have_text(FA_MISSION)
                        expect(page.locator('html')).to_have_attribute('dir', 'rtl')
                    for theme in ('light', 'dark'):
                        if page.locator('html').get_attribute('data-theme') != theme:
                            page.locator('#theme').click()
                        expect(page.locator('html')).to_have_attribute('data-theme', theme)
                        assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
                page.reload()
                expect(page.locator('html')).to_have_attribute('lang', 'fa')
                expect(page.locator('html')).to_have_attribute('data-theme', 'dark')
                if width <= 760:
                    page.locator('#menu').click()
                    expect(page.locator('#menu')).to_have_attribute('aria-expanded', 'true')
                    page.locator('#mobile-nav a[href="#mission"]').click()
                    expect(page.locator('#menu')).to_have_attribute('aria-expanded', 'false')
                else:
                    page.locator('.navlinks a[href="#mission"]').click()
                assert page.url.endswith('#mission')
                page.locator('#language').click()
                expect(page.locator('h1')).to_have_text(MISSION)
                assert not errors, errors
                print(f'PASS {width}x{height}')
                page.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__ == '__main__':
    run()

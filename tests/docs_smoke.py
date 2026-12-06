from playwright.sync_api import sync_playwright, expect
BASE = 'http://127.0.0.1:3000'
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for width in (1440,390):
        page = browser.new_page(viewport={'width':width,'height':900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        assert page.goto(BASE + '/').status == 200
        expect(page.locator('h1')).to_have_text('To ensure that artificial general intelligence benefits all people of Iran.')
        for slug in ('','/mission','/strategy','/ecosystem','/core','/agents','/roadmap','/growth','/safety'):
            response = page.goto(BASE + '/docs' + slug)
            assert response.status == 200, slug
            expect(page.locator('html')).to_have_attribute('dir','rtl')
            expect(page.locator('h1').first).to_be_visible()
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 2'), slug
        assert not errors, errors
        page.close()
    browser.close()

import subprocess
subprocess.run(['python3','tests/export_docs.py'],check=True)

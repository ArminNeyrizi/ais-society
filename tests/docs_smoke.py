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
        expect(page.locator('.actions a[href="/research"]')).to_be_visible()
        assert page.evaluate("getComputedStyle(document.body).fontFamily.startsWith('Inter')")
        page.locator('#language').click()
        expect(page.locator('html')).to_have_attribute('lang','fa')
        assert page.evaluate("getComputedStyle(document.body).fontFamily.startsWith('PeydaWeb')")
        assert page.evaluate("async () => { const faces = await document.fonts.load('400 16px PeydaWeb','فارسی'); return faces.length > 0 && faces.every(f => f.status === 'loaded'); }")
        assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 2'), 'home-fa'
        page.locator('#language').click()
        assert page.evaluate("getComputedStyle(document.body).fontFamily.startsWith('Inter')")
        assert page.goto(BASE + '/agi').status == 200
        expect(page.locator('h1')).to_be_visible()
        expect(page.locator('details')).to_have_count(6)
        expect(page.locator('#phase-01')).to_have_attribute('open', '')
        page.locator('#phase-02 summary').click()
        expect(page.locator('#phase-02')).to_have_attribute('open', '')
        expect(page.get_by_text('6219 8619 9674 3224', exact=True)).to_be_visible()
        original = page.get_by_test_id('projected-funding').inner_text()
        page.locator('#supporters').fill('10000')
        expect(page.get_by_test_id('projected-funding')).not_to_have_text(original)
        assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 2'), 'agi'
        for slug in ('','/mission','/visual-identity','/strategy','/ecosystem','/core','/agents','/roadmap','/growth','/safety'):
            response = page.goto(BASE + '/docs' + slug)
            assert response.status == 200, slug
            expect(page.locator('html')).to_have_attribute('dir','rtl')
            expect(page.locator('h1').first).to_be_visible()
            assert page.evaluate("getComputedStyle(document.body).fontFamily.startsWith('PeydaWeb')"), slug
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 2'), slug
        assert not errors, errors
        page.close()
    browser.close()

import subprocess
subprocess.run(['python3','tests/export_docs.py'],check=True)

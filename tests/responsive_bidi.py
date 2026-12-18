"""Render every public AIS page and assert layout/direction in Chromium.

Run against a built site: BASE_URL=http://127.0.0.1:3000 python3 tests/responsive_bidi.py
Optional BROWSER_EXECUTABLE selects a local Chromium binary.
"""
import asyncio
import json
import os
from pathlib import Path
from playwright.async_api import async_playwright

BASE = os.environ.get('BASE_URL', 'http://127.0.0.1:3000')
ROOT = Path(__file__).resolve().parents[1]
DOCS = json.loads((ROOT / 'content/docs/meta.json').read_text())['pages']
ROUTES = ['/', '/research', '/agi', '/physical-ai', '/project-reality', '/agentic-ai', '/ai-for-science', '/infrastructure', '/blog', '/blog/markov-chains']
ROUTES += ['/docs' + ('' if slug == 'index' else '/' + slug) for slug in DOCS]
WIDTHS = (320, 390, 768, 1440)
CASES = [(route, language, width) for route in ROUTES
         for language in (('fa', 'en') if route in ('/', '/research', '/blog', '/blog/markov-chains') else ('fa',))
         for width in WIDTHS]

CHECK = """() => {
  const issues = [];
  if (document.documentElement.scrollWidth > innerWidth + 2)
    issues.push('page overflow: ' + document.documentElement.scrollWidth + ' > ' + innerWidth);
  for (const e of document.querySelectorAll('[data-ais-bidi="block"]')) {
    if (!e.getClientRects().length || e.closest('.ais-diagram')) continue;
    const c = getComputedStyle(e);
    const dir = e.getAttribute('dir');
    if (dir && c.direction !== dir) issues.push('direction: ' + e.textContent.trim().slice(0, 60));
    const alignment = c.textAlign === 'start' ? (c.direction === 'rtl' ? 'right' : 'left') : c.textAlign;
    if (dir && alignment !== (dir === 'rtl' ? 'right' : 'left'))
      issues.push('alignment: ' + e.textContent.trim().slice(0, 60) + ' (' + alignment + ')');
  }
  for (const e of document.querySelectorAll('bdi[dir]')) {
    if (getComputedStyle(e).direction !== e.dir)
      issues.push('inline direction: ' + e.textContent.trim().slice(0, 60));
  }
  return issues;
}"""

async def main():
    async with async_playwright() as pw:
        launch = {'headless': True}
        if os.environ.get('BROWSER_EXECUTABLE'):
            launch['executable_path'] = os.environ['BROWSER_EXECUTABLE']
        browser = await pw.chromium.launch(**launch)
        semaphore = asyncio.Semaphore(4)
        async def run(route, language, width):
            async with semaphore:
                context = await browser.new_context(viewport={'width': width, 'height': 900}, reduced_motion='reduce')
                try:
                    page = await context.new_page()
                    page_errors = []
                    page.on('pageerror', lambda error: page_errors.append(str(error)))
                    await page.add_init_script(f"localStorage.setItem('ais-lang','{language}');localStorage.setItem('ais-theme','light');localStorage.setItem('theme','light');")
                    response = await page.goto(BASE + route, wait_until='networkidle')
                    assert response and response.status == 200
                    if route in ('/research', '/blog', '/blog/markov-chains'):
                        await page.wait_for_function(f"document.querySelector('main').lang === '{language}'")
                    await page.evaluate('document.fonts.ready')
                    assert await page.locator('h1').first.is_visible()
                    actual = await page.evaluate("document.querySelector('main[lang]')?.dir || document.documentElement.dir")
                    assert actual == ('rtl' if language == 'fa' else 'ltr'), actual
                    assert not (issues := await page.evaluate(CHECK)), issues
                    if route == '/docs' or route == '/docs/mission':
                        quote = page.locator('blockquote').first
                        assert await quote.evaluate("(el) => getComputedStyle(el).direction === 'ltr' && ['left','start'].includes(getComputedStyle(el).textAlign)")
                    if route.startswith('/docs') and width == 1440:
                        assert await page.locator('#toc-title').inner_text() == 'در این صفحه'
                        assert await page.locator('[data-search-full] > div').evaluate("(el) => getComputedStyle(el).direction === 'ltr'")
                    if route == '/project-reality':
                        assert await page.locator('#bom table tbody tr').count() == 26
                        assert await page.locator('#bom tbody a[href^="https://"]').count() == 26
                        assert '۲۱٬۶۷۴٬۴۷۵' in await page.locator('#bom tfoot').inner_text()
                        assert await page.locator('#roadmap h3').count() == 5
                        assert await page.locator('img[src="/images/project-reality-robot.webp"]').evaluate('(el) => el.complete && el.naturalWidth > 0')
                    if route == '/agi':
                        assert await page.locator('#roadmap details').count() == 4
                        assert await page.locator('#marketing h2').is_visible()
                        assert await page.get_by_test_id('monthly-chart').locator('> div').count() == 36
                        await page.locator('#roadmap details summary').nth(1).click()
                        await page.locator('#roadmap details summary').nth(2).click()
                        await page.locator('#roadmap details summary').nth(3).click()
                        assert not (issues := await page.evaluate(CHECK)), issues
                        bounds = await page.evaluate("""() => [...document.querySelectorAll('main section, main input[type=range], [data-testid=monthly-chart], [data-testid=funnel-grid]')]
                          .filter(e=>e.getClientRects().length).filter(e=>{const r=e.getBoundingClientRect();return r.left < -2 || r.right > innerWidth+2;}).map(e=>e.id || e.getAttribute('data-testid') || e.className)""")
                        assert not bounds, bounds
                        await page.locator('#sales').fill('0')
                        assert '۱۰۰' in await page.get_by_test_id('project-roi').inner_text()
                        await page.get_by_test_id('reset-finance').click()
                        assert '۹۹٫۸' in await page.get_by_test_id('total-revenue').inner_text()
                        assert not (issues := await page.evaluate(CHECK)), issues
                    if route == '/blog/markov-chains':
                        await page.locator('#lab button').nth(1).click()
                        expected = '۱۰۰' if language == 'fa' else '100'
                        assert (await page.get_by_test_id('steps').inner_text()) == expected
                        assert await page.get_by_test_id('observed').inner_text() != '—'
                        await page.locator('#sunny-prob').fill('50')
                        assert (await page.get_by_test_id('steps').inner_text()) == ('۰' if language == 'fa' else '0')
                        await page.locator('#lab button').first.click()
                        assert (await page.get_by_test_id('steps').inner_text()) == ('۱' if language == 'fa' else '1')
                        await page.locator('#lab button').last.click()
                        assert (await page.get_by_test_id('steps').inner_text()) == ('۰' if language == 'fa' else '0')
                        assert not (issues := await page.evaluate(CHECK)), issues
                    assert not page_errors, page_errors
                    print(f'PASS {route} {language} {width}', flush=True)
                finally:
                    await context.close()
        results = await asyncio.gather(*(run(*case) for case in CASES), return_exceptions=True)
        await browser.close()
        failures = [(case, str(result)) for case, result in zip(CASES, results) if isinstance(result, BaseException)]
        if failures:
            raise AssertionError(failures)
        print(f'{len(CASES)} responsive route/language/width cases passed.')

if __name__ == '__main__':
    asyncio.run(main())

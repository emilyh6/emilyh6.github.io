import { test, expect } from '@playwright/test';
import { PAGES } from './pages';
import { TRACKS } from '../src/lib/tracks';

test('internal links resolve', async ({ page, request }) => {
    const urls = new Set<string>()
    for (const path of PAGES.filter((p) => p !== '/404.html')) {
        await page.goto(path)
        const hrefs = await page.$$eval('a[href]', (as) =>
            as.map((a) => (a as HTMLAnchorElement).href),
        );
        for (const href of hrefs) {
            const url = new URL(href)
            if (url.origin !== new URL(page.url()).origin) {
                continue
            }
            url.hash = ''
            urls.add(url.toString())
        }
    }
    for (const url of urls) {
        const res = await request.get(url)
        expect(res.status(), url).toBeLessThan(400)
    }
})

test('home links to every track', async ({ page }) => {
    await page.goto('/');
    for (const t of TRACKS) {
        await expect(page.locator(`a[href="/${t}/"]`).first()).toBeVisible();
    }
})

test('clicking a door lands on a track page', async ({ page }) => {
    await page.goto('/');
    await page.locator('.door h2 a').first().click();
    await expect(page).toHaveURL(/\/(software|game|web)\/$/);
});
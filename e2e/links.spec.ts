import { test, expect } from '@playwright/test';
import { PAGES } from './pages';
import { TRACKS } from '../src/lib/tracks';

const MIN_PX = { md: 768, lg: 1024, xl: 1280 } as const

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
    await page.goto('/')
    for (const t of TRACKS) {
        await expect(page.locator(`a[href="/${t}/"]`).first()).toBeVisible()
    }
})

test('clicking a door lands on a track page', async ({ page }) => {
    await page.goto('/')
    await page.locator('.door h2 a').first().click()
    await expect(page).toHaveURL(/\/(software|game|web)\/$/)
})

test('width-limited demos swap to a note below their minimum', async ({ page }) => {
    for (const path of PAGES.filter((p) => p.startsWith('/projects/'))) {
        await page.setViewportSize({ width: 1400, height: 800 })
        await page.goto(path);
        const demo = page.locator('.demo[data-min-width]')
        if ((await demo.count()) === 0) {
            continue
        }
        const key = (await demo.getAttribute('data-min-width')) as keyof typeof MIN_PX

        await page.setViewportSize({ width: MIN_PX[key] - 16, height: 800 })
        await expect(demo.locator('.demo-note--width')).toBeVisible()
        await expect(demo.locator('.embed')).toBeHidden()

        await page.setViewportSize({ width: MIN_PX[key] + 16, height: 800 })
        await expect(demo.locator('.embed')).toBeVisible()
    }
});

test.describe('touch devices', () => {
    test.use({ hasTouch: true, isMobile: true })

    test('mouse-and-keyboard demos show a note and a link', async ({ page }) => {
        for (const path of PAGES.filter((p) => p.startsWith('/projects/'))) {
            await page.goto(path)
            const demo = page.locator('.demo[data-mouse-keyboard]')
            if ((await demo.count()) === 0) {
                continue
            }
            await expect(demo.locator('.demo-note--input')).toBeVisible()
            await expect(demo.locator('.embed')).toBeHidden()
        }
    })
})

test('hero stack chips are readable in light mode', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/software/')
    const chip = page.locator('.hero-stack li').first()
    test.skip((await chip.count()) === 0, 'no chips until the track has entries')
    const color = await chip.evaluate((el) => getComputedStyle(el).color)
    expect(color).not.toBe('rgb(255, 255, 255)')
})
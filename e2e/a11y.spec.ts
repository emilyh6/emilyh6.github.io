import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { PAGES } from './pages';

for (const colorScheme of ['light', 'dark'] as const) {
    test.describe(`axe, ${colorScheme}`, () => {
        test.use({ colorScheme, reducedMotion: 'reduce' })

        for (const path of PAGES) {
            test(path, async ({ page }) => {
                await page.goto(path);
                const results = await new AxeBuilder({ page })
                    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
                    .analyze();
                expect(results.violations).toEqual([])
            })
        }
    })
}

test('hovered overlay card has no axe violations', async ({ page }) => {
    await page.goto('/game-dev/')
    const card = page.locator('.card').first()
    test.skip((await card.count()) === 0, 'no cards on this track yet')
    await card.hover()
    const results = await new AxeBuilder({ page }).include('.card').analyze()
    expect(results.violations).toEqual([])
})
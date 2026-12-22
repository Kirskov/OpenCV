// Menus, keyboard, scrolling and printing.
import { test, expect } from '@playwright/test';

test('the theme menu works with the keyboard and the choice is kept', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator('#theme-toggle');
    const initial = await page.locator('html').getAttribute('data-theme');

    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');

    await expect(page.locator('#theme-menu')).toBeHidden();
    await expect(toggle).toBeFocused();
    const chosen = await page.locator('html').getAttribute('data-theme');
    expect(chosen).not.toBe(initial);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', chosen);
});

test('Escape closes the theme menu', async ({ page }) => {
    await page.goto('/');
    await page.click('#theme-toggle');
    await expect(page.locator('#theme-menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#theme-menu')).toBeHidden();
});

test('the navigation highlights the section being read', async ({ page }) => {
    await page.goto('/');
    const current = page.locator('.nav-links a[aria-current="true"]');
    await expect(current).toHaveAttribute('href', '#about');
    for (const id of ['skills', 'experience', 'contact']) {
        await page.evaluate(section => document.getElementById(section).scrollIntoView({ behavior: 'instant' }), id);
        await expect(current).toHaveCount(1);
        await expect(current).toHaveAttribute('href', `#${id}`);
    }
});

test('printing keeps the content and drops the interface', async ({ page }) => {
    await page.goto('/');
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('#name')).toBeVisible();
    await expect(page.locator('#experience')).toBeVisible();
    for (const selector of ['.main-nav', '#theme-toggle', '.back-to-top', '.skip-link']) {
        await expect(page.locator(selector)).toBeHidden();
    }
});

test('icons are centered in their round background', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const boxes = await page.locator('.contact-item i, .social-links a:not([hidden]) i').evaluateAll(icons => icons.map(icon => ({
        name: icon.className,
        width: icon.offsetWidth,
        height: icon.offsetHeight,
        overflows: icon.scrollWidth > icon.clientWidth
    })));
    expect(boxes.length).toBeGreaterThan(3);
    for (const { name, width, height, overflows } of boxes) {
        expect(width, name).toBe(height);
        expect(overflows, name).toBe(false);
    }
});

test.describe('on a phone', () => {
    test.use({ viewport: { width: 375, height: 740 } });

    test('the menu opens, leads to a section and closes', async ({ page }) => {
        await page.goto('/');
        const toggle = page.locator('.menu-toggle');
        const link = page.locator('.nav-links a[href="#skills"]');
        await expect(link).toBeHidden();
        await toggle.click();
        await expect(toggle).toHaveAttribute('aria-expanded', 'true');
        // click() fails if something, such as the overlay, covers the link
        await link.click();
        await expect(link).toBeHidden();
        await expect(page.locator('#skills-heading')).toBeInViewport();
    });

    test('the menu closes with the overlay or Escape', async ({ page }) => {
        await page.goto('/');
        const menu = page.locator('.nav-content');
        await page.click('.menu-toggle');
        await expect(menu).toBeVisible();
        await page.locator('.menu-overlay').click({ position: { x: 340, y: 300 } });
        await expect(menu).toBeHidden();
        await page.click('.menu-toggle');
        await expect(menu).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(menu).toBeHidden();
    });

    test('the closed menu cannot be reached with the keyboard', async ({ page }) => {
        await page.goto('/');
        for (let i = 0; i < 10; i++) {
            await page.keyboard.press('Tab');
            expect(await page.evaluate(() => Boolean(document.activeElement.closest('.nav-content')))).toBe(false);
        }
    });

    test('the layout fits and the floating buttons do not overlap', async ({ page }) => {
        await page.goto('/');
        await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
        await expect(page.locator('.back-to-top')).toBeVisible();
        const theme = await page.locator('#theme-toggle').boundingBox();
        const top = await page.locator('.back-to-top').boundingBox();
        expect(theme.y + theme.height <= top.y || top.y + top.height <= theme.y).toBe(true);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
    });
});

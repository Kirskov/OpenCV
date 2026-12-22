// Content, languages and themes driven by js/config.js.
import { test, expect } from '@playwright/test';
import { load, openWith } from './helpers.mjs';

const translations = load('js/translations.js', 'translations');
const themes = load('js/config.js', 'portfolioConfig').themeSettings.available;

test('the page loads without errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => message.type() === 'error' && errors.push(message.text()));
    await page.goto('/', { waitUntil: 'networkidle' });
    expect(errors).toEqual([]);
});

test('the primary language applies to the content and the interface', async ({ page }) => {
    await openWith(page, config => {
        config.languageSettings = { primary: 'fr', translations: ['en'] };
        config.content.fr.personal.name = 'Prénom Nom';
    });
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('#name')).toHaveText('Prénom Nom');
    await expect(page.locator('#about-heading')).toHaveText(translations.fr.section_about);
    await expect(page).toHaveTitle(/^Prénom Nom/);
});

test('the chosen language is kept after a reload', async ({ page }) => {
    await page.goto('/');
    await page.selectOption('#language-selector', 'fr');
    await page.reload();
    await expect(page.locator('#language-selector')).toHaveValue('fr');
    await expect(page.locator('#about-heading')).toHaveText(translations.fr.section_about);
});

test('project buttons and footer follow the language', async ({ page }) => {
    await openWith(page, config => {
        config.content.fr.projects = [{ title: 'Projet', demoLink: 'https://example.com/demo', sourceLink: '#' }];
    });
    await page.selectOption('#language-selector', 'fr');
    await expect(page.locator('.project-links a')).toHaveText([translations.fr.projects_demo]);
    await expect(page.locator('footer')).toContainText(translations.fr.rights_reserved);
});

test('the language picker is hidden with a single language', async ({ page }) => {
    await openWith(page, config => { config.languageSettings = { primary: 'en', translations: [] }; });
    await expect(page.locator('#name')).not.toBeEmpty();
    await expect(page.locator('#language-selector')).toBeHidden();
});

test('lists stay announced as lists after a language change', async ({ page }) => {
    await page.goto('/');
    const items = page.locator('main [role="listitem"]');
    const count = await items.count();
    expect(count).toBeGreaterThan(0);
    await page.selectOption('#language-selector', 'fr');
    await expect(items).toHaveCount(count);
});

test('configuration text is never interpreted as HTML', async ({ page }) => {
    const text = '<img src=x onerror="window.hacked=1"> "R&D"';
    await openWith(page, config => {
        config.content.en.skills = { [text]: [text] };
        config.content.en.projects = [{ title: text, image: `x" onerror="window.hacked=1`, demoLink: `https://example.com/" onclick="x` }];
    });
    await expect(page.locator('.skill-category h3')).toHaveText(text);
    await expect(page.locator('.skills-list li')).toHaveText(text);
    await expect(page.locator('.project-info h3')).toHaveText(text);
    await expect(page.locator('main [onerror], main [onclick]')).toHaveCount(0);
    expect(await page.evaluate(() => window.hacked)).toBeUndefined();
});

test('a configuration without optional sections still works', async ({ page }) => {
    await openWith(page, config => {
        const { personal } = config.content.en;
        config.content.en = { personal };
    });
    await expect(page.locator('#name')).toHaveText(/.+/);
    await expect(page.locator('main [role="listitem"]')).toHaveCount(0);
});

test('only the configured themes are offered, and the default one is applied', async ({ page }) => {
    await openWith(page, config => { config.themeSettings = { default: 'ocean', available: ['ocean', 'dark'] }; });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'ocean');
    await expect(page.locator('.theme-option')).toHaveCount(2);
});

for (const theme of themes) {
    test(`text contrast is at least 4.5:1 with the ${theme} theme`, async ({ page }) => {
        await openWith(page, config => {
            config.themeSettings.default = theme;
            config.content.en.projects = [{ title: 'Project', description: 'Text', demoLink: 'https://example.com' }];
        });
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

        const failures = await page.evaluate(() => {
            // Skip the color transitions to read the final colors
            document.getAnimations().forEach(animation => animation.finish());

            const parse = color => color.match(/[\d.]+/g).map(Number);
            const luminance = color => {
                const [r, g, b] = color.slice(0, 3)
                    .map(value => value / 255)
                    .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
                return 0.2126 * r + 0.7152 * g + 0.0722 * b;
            };
            const background = element => {
                for (let current = element; current; current = current.parentElement) {
                    const color = parse(getComputedStyle(current).backgroundColor);
                    if (color.length < 4 || color[3] === 1) return color;
                }
                return [255, 255, 255];
            };
            const selectors = [
                '#name', '#title', '.nav-links a[aria-current="true"]', '.nav-links a[aria-current="false"]',
                '.section h2', '#about-text', '.education-item h3', '.education-item .date', '.mention',
                '.skills-list li', '.project-info p', '.btn', '.interests-list li', '.contact-item p', 'footer p'
            ];
            return selectors.flatMap(selector => {
                const element = document.querySelector(selector);
                if (!element) return [`${selector}: not found`];
                const [low, high] = [parse(getComputedStyle(element).color), background(element)]
                    .map(luminance).sort((a, b) => a - b);
                const ratio = (high + 0.05) / (low + 0.05);
                return ratio < 4.5 ? [`${selector}: ${ratio.toFixed(2)}`] : [];
            });
        });
        expect(failures).toEqual([]);
    });
}

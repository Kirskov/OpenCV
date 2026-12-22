// Consistency of the project files, without a browser.
import { existsSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { load, read } from './helpers.mjs';

const config = load('js/config.js', 'portfolioConfig');
const translations = load('js/translations.js', 'translations');

test('every language has the same interface texts', () => {
    const expected = Object.keys(translations.en).sort();
    for (const [lang, texts] of Object.entries(translations)) {
        expect(Object.keys(texts).sort(), lang).toEqual(expected);
    }
});

test('texts used by the page exist in the translations', () => {
    const html = read('index.html');
    const keys = [...html.matchAll(/data-(?:translate|translate-label|tooltip)="([^"]+)"/g)].map(match => match[1]);
    expect(keys.length).toBeGreaterThan(0);
    expect(keys.filter(key => !translations.en[key])).toEqual([]);
});

test('every translated text is used', () => {
    const sources = ['index.html', 'js/render.js', 'js/themes.js', 'js/main.js'].map(read).join('\n');
    expect(Object.keys(translations.en).filter(key => !new RegExp(`\\b${key}\\b`).test(sources))).toEqual([]);
});

test('every configured language has content', () => {
    const { primary, translations: others } = config.languageSettings;
    expect([primary, ...others].filter(lang => !config.content[lang])).toEqual([]);
});

test('every configured theme has a palette', () => {
    const { default: defaultTheme, available } = config.themeSettings;
    const css = read('css/themes.css');
    expect(available).toContain(defaultTheme);
    // The default palette is declared on :root
    expect(available.filter(id => id !== 'default' && !css.includes(`[data-theme="${id}"]`))).toEqual([]);
});

test('every file cached for offline use exists, scripts and styles included', () => {
    const cached = [...read('sw.js').match(/PRECACHE = \[([^\]]*)\]/)[1].matchAll(/'([^']+)'/g)].map(match => match[1]);
    expect(cached.filter(file => !existsSync(new URL(`../${file}`, import.meta.url)))).toEqual([]);

    const used = [...read('index.html').matchAll(/<(?:script src|link rel="stylesheet" href)="([^"]+)"/g)].map(match => match[1]);
    expect(used.length).toBeGreaterThan(0);
    expect(used.filter(file => !cached.includes(file))).toEqual([]);
});

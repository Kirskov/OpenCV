import { readFileSync } from 'node:fs';
import vm from 'node:vm';

export const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

// Value of a top-level constant of one of the site's scripts
export const load = (file, name) => vm.runInNewContext(`${read(file)}\n;${name}`);

// Opens the page with a modified copy of the configuration
export async function openWith(page, change) {
    const config = structuredClone(JSON.parse(JSON.stringify(load('js/config.js', 'portfolioConfig'))));
    change(config);
    await page.route('**/js/config.js', route => route.fulfill({
        contentType: 'text/javascript',
        body: `const portfolioConfig = ${JSON.stringify(config)};`
    }));
    await page.goto('/');
}

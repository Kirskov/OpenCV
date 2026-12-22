// Service worker, on its own server so that the test can publish an update.
import { once } from 'node:events';
import { test, expect } from '@playwright/test';
import { createServer } from './server.mjs';

test.use({ serviceWorkers: 'allow' });

test('visitors get updates right away, and the last version offline', async ({ page, context }) => {
    let published = false;
    const server = createServer((pathname, body) => published && pathname === '/index.html'
        ? body.toString().replace('</footer>', '<p id="update">Updated</p></footer>')
        : body).listen(0, 'localhost');
    await once(server, 'listening');

    try {
        await page.goto(`http://localhost:${server.address().port}/`);
        await page.waitForFunction(() => navigator.serviceWorker.controller);
        await expect(page.locator('#update')).toHaveCount(0);

        published = true;
        await page.reload();
        await expect(page.locator('#update')).toHaveCount(1);

        // The cache is written after the response is displayed
        await expect.poll(() => page.evaluate(async () => (await (await caches.match('./')).text()).includes('id="update"'))).toBe(true);
        await context.setOffline(true);
        await page.reload();
        await expect(page.locator('#update')).toHaveCount(1);
        await expect(page.locator('.skill-category').first()).toBeVisible();
    } finally {
        server.closeAllConnections();
        server.close();
    }
});

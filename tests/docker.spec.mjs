// nginx configuration: only when BASE_URL points to the Docker image.
import { test, expect } from '@playwright/test';

test.skip(!process.env.BASE_URL, 'needs the Docker image');

for (const path of ['/', '/js/main.js', '/images/project-image.jpg', '/missing.html']) {
    test(`security headers are sent on ${path}`, async ({ request }) => {
        const headers = (await request.get(path)).headers();
        expect(headers['content-security-policy']).toContain("default-src 'self'");
        expect(headers['x-content-type-options']).toBe('nosniff');
        expect(headers['x-frame-options']).toBe('SAMEORIGIN');
    });
}

test('project files are not served', async ({ request }) => {
    for (const path of ['/.git/config', '/.git/HEAD', '/README.md', '/docker/Dockerfile', '/tests/package.json']) {
        expect((await request.get(path)).status(), path).toBe(404);
    }
});

test('scripts are compressed and revalidated, images are cached', async ({ request }) => {
    const script = (await request.get('/js/main.js')).headers();
    expect(script['content-encoding']).toBe('gzip');
    expect(script['cache-control']).toBe('no-cache');
    const image = (await request.get('/images/project-image.jpg')).headers();
    expect(image['cache-control']).toContain('max-age=604800');
});

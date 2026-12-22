import { defineConfig } from '@playwright/test';

// BASE_URL runs the suite against a site already served, such as the Docker image
const baseURL = process.env.BASE_URL || 'http://localhost:4173';

export default defineConfig({
    testDir: '.',
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    timeout: 15_000,
    reporter: 'list',
    use: {
        baseURL,
        // Service workers would bypass the config.js replaced by the tests
        serviceWorkers: 'block'
    },
    webServer: process.env.BASE_URL ? undefined : {
        command: 'node server.mjs 4173',
        url: baseURL,
        reuseExistingServer: false
    }
});

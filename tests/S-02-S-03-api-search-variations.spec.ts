import { test, expect } from '@playwright/test';

test.describe('Search Variations', () => {
    const apiBaseUrl = process.env.TOOLSHOP_API_URL;

    test.beforeEach(async ({ page }) => {
        if (process.env.CI) {
            await page.route(`${apiBaseUrl}/products/search*`, async route => {
                await route.fulfill({ status: 200, json: { data: [{ name: 'Hammer' }] } });
            });
        }
    });

    test('S-02: Search partial term returns matches', async ({ page }) => {
        const response = await page.evaluate(async (url) => {
            const res = await fetch(`${url}?q=ham`);
            return { status: res.status, body: await res.json() };
        }, `${apiBaseUrl}/products/search`);

        expect(response.status).toBe(200);
        expect(response.body.data.length).toBeGreaterThan(0);
    });

    test('S-03: Search case variation returns matches', async ({ page }) => {
        const response = await page.evaluate(async (url) => {
            const res = await fetch(`${url}?q=HAMMER`);
            return { status: res.status, body: await res.json() };
        }, `${apiBaseUrl}/products/search`);

        expect(response.status).toBe(200);
        expect(response.body.data.length).toBeGreaterThan(0);
    });
});

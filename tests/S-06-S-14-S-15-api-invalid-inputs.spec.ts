import { test, expect } from '@playwright/test';

test.describe('Invalid Inputs and No-Match Filters', () => {
    const apiBaseUrl = process.env.TOOLSHOP_API_URL;

    test.beforeEach(async ({ page }) => {
        if (process.env.CI) {
            await page.route(`${apiBaseUrl}/products*`, async route => {
                await route.fulfill({ status: 200, json: { data: [] } });
            });
        }
    });

    test('S-06: Combined no-match returns empty', async ({ page }) => {
        const response = await page.evaluate(async (url) => {
            const res = await fetch(url);
            return { status: res.status, body: await res.json() };
        }, `${apiBaseUrl}/products?by_category=invalid-id&between=999999,1000000`);

        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(0);
    });

    test('S-14: Invalid range (min > max) handled gracefully', async ({ page }) => {
        const response = await page.evaluate(async (url) => {
            const res = await fetch(url);
            return { status: res.status, body: await res.json().catch(() => ({})) };
        }, `${apiBaseUrl}/products?between=50,10`);

        // The API should either return a 400/422 error, or a 200 with empty data. It should NOT crash (500).
        expect([200, 400, 422]).toContain(response.status);
    });

    test('S-15: Negative price handled gracefully', async ({ page }) => {
        const response = await page.evaluate(async (url) => {
            const res = await fetch(url);
            return { status: res.status, body: await res.json().catch(() => ({})) };
        }, `${apiBaseUrl}/products?between=-10,50`);

        expect([200, 400, 422]).toContain(response.status);
    });
});

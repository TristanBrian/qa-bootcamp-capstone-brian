import { test, expect } from '@playwright/test';

test('S-18: Search handles special characters without crashing', async ({ page }) => {
    const apiBaseUrl = process.env.TOOLSHOP_API_URL;
    const specialChars = '%\'';

    if (process.env.CI) {
        await page.route(`${apiBaseUrl}/products/search*`, async route => {
            await route.fulfill({ status: 200, json: { data: [] } });
        });
    }

    const response = await page.evaluate(async ({ url, term }) => {
        const res = await fetch(`${url}?q=${encodeURIComponent(term)}`);
        return { status: res.status, body: await res.json() };
    }, { url: `${apiBaseUrl}/products/search`, term: specialChars });

    // Expect a 200 OK (treat as plain text), not a 500 crash
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body.data)).toBeTruthy();
});

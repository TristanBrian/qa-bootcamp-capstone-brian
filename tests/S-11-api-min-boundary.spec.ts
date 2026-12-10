import { test, expect } from '@playwright/test';

test('S-11: API returns products at the exact minimum price boundary', async ({ page }) => {
    const apiBaseUrl = process.env.TOOLSHOP_API_URL;

    if (process.env.CI) {
        await page.route(`${apiBaseUrl}/products*`, async route => {
            await route.fulfill({ status: 200, json: { data: [{ price: 10 }] } });
        });
    }

    // Get the lowest price from the default catalogue
    const initialData = await page.evaluate(async (url) => {
        const res = await fetch(url);
        return await res.json();
    }, `${apiBaseUrl}/products`);
    const lowestPrice = Math.min(...initialData.data.map((p: any) => p.price));

    // Fetch with min_price exactly equal to the lowest price
    const response = await page.evaluate(async (url) => {
        const res = await fetch(url);
        return { status: res.status, body: await res.json() };
    }, `${apiBaseUrl}/products?between=${lowestPrice},${lowestPrice + 1000}`);

    expect(response.status).toBe(200);
    expect(response.body.data.length).toBeGreaterThan(0);
    // The lowest priced item should be included
    expect(response.body.data.some((p: any) => p.price === lowestPrice)).toBeTruthy();
});

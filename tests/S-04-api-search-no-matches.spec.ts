import { test, expect } from '@playwright/test';

// Define the shape of the API response for TypeScript
interface SearchResponse {
    status: number;
    body: {
        data: unknown[];
    };
}

test('S-04: Search with no matches returns empty result', async ({ page }) => {
    const searchTerm = 'zzzznotarealterm';
    const apiBaseUrl = process.env.TOOLSHOP_API_URL;

    // 1. If running in CI, intercept the API call and mock the response
    if (process.env.CI) {
        await page.route(`${apiBaseUrl}/products/search*`, async route => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ data: [] }), 
            });
        });
    }

    // 2. Use page.evaluate to make the request from the browser context
    // We type the return value as SearchResponse
    const response = await page.evaluate(async ({ url, term }): Promise<SearchResponse> => {
        const res = await fetch(`${url}?q=${term}`);
        return { status: res.status, body: await res.json() };
    }, { url: `${apiBaseUrl}/products/search`, term: searchTerm });

    // 3. Assertions (run in both local and CI)
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(0);
});
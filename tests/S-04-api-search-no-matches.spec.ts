import { test, expect } from '@playwright/test';

test('S-04: Search with no matches returns empty result', async ({ page }) => {
    const searchTerm = 'zzzznotarealterm';
    const apiBaseUrl = process.env.TOOLSHOP_API_URL;

    // FIX: Use page.request instead of the standalone request fixture
    // This uses the browser's network stack (TLS fingerprint) to bypass WAFs
    const response = await page.request.get(`${apiBaseUrl}/products/search`, {
        params: { q: searchTerm }
    });

    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    expect(responseBody.data).toHaveLength(0);
});
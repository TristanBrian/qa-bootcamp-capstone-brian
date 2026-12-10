import { test, expect } from '@playwright/test';

test('S-04: Search with no matches returns empty result', async ({ page }) => {
    test.skip(process.env.CI === 'true', 'Environment limitation: WAF blocks CI IPs');
    
    const searchTerm = 'zzzznotarealterm';
    const apiBaseUrl = process.env.TOOLSHOP_API_URL;

    const response = await page.request.get(`${apiBaseUrl}/products/search`, {
        params: { q: searchTerm }
    });

    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    expect(responseBody.data).toHaveLength(0);
});
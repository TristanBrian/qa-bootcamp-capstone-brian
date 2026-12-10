import { test, expect } from '@playwright/test';

test('S-04: Search with no matches returns empty result', async ({ request }) => {
    const searchTerm = 'zzzznotarealterm';
    
    // No fallback. If TOOLSHOP_API_URL is not set in .env, it will fail loudly.
    const apiBaseUrl = process.env.TOOLSHOP_API_URL;

    const response = await request.get(`${apiBaseUrl}/products/search`, {
        params: { q: searchTerm }
    });

    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    expect(responseBody.data).toHaveLength(0);
});
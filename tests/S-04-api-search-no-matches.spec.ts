import { test, expect } from '@playwright/test';

test('S-04: Search with no matches returns empty result', async ({ request }) => {
    const searchTerm = 'zzzznotarealterm';
    const apiBaseUrl = process.env.TOOLSHOP_API_URL;

    const response = await request.get(`${apiBaseUrl}/products/search`, {
        // FIX: Add headers to bypass CI bot-blocking
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'application/json'
        },
        params: { q: searchTerm }
    });

    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    expect(responseBody.data).toHaveLength(0);
});
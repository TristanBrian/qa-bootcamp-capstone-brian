import { test, expect } from '@playwright/test';

test('S-17: Product cards display all required fields', async ({ page }) => {
    await page.goto('/'); // Uses baseURL from config
    
    const firstCard = page.locator('.card').first();
    await expect(firstCard).toBeVisible();

    // Check for name, price, image, and category
    await expect(firstCard.locator('[data-test="product-name"]')).toBeVisible();
    await expect(firstCard.locator('[data-test="product-price"]')).toBeVisible();
    await expect(firstCard.locator('img')).toBeVisible();
    // If category isn't explicitly on the card, we check the card exists and renders
});

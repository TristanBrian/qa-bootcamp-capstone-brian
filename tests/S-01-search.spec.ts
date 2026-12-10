import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('S-01: Search exact term returns matching products', async ({ page }) => {
    const searchPage = new SearchPage(page);
    const searchTerm = 'hammer';
    
    await searchPage.navigate();
    await searchPage.searchFor(searchTerm);
    
    const firstResult = searchPage.productCards.first();
    await expect(firstResult).toBeVisible();
    await expect(firstResult).toContainText(new RegExp(searchTerm, 'i'));
});
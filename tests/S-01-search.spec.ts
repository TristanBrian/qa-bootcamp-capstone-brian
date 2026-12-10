import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('S-01: Search exact term returns matching products', async ({ page }) => {
    const searchPage = new SearchPage(page);
    const searchTerm = 'hammer';
    
    await searchPage.navigate();
    await searchPage.searchFor(searchTerm);
    
    const expectedProduct = page.getByRole('heading', { name: new RegExp(searchTerm, 'i') }).first();
    
    await expect(expectedProduct).toBeVisible();
});
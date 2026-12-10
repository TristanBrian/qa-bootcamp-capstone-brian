import { Page, Locator } from '@playwright/test';

export class SearchPage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly productCards: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.getByPlaceholder('Search'); 
        // Using heading role for resilient locator
        this.productCards = page.getByRole('heading', { level: 5 }); 
    }

    async navigate() {
        //relative url
        await this.page.goto('/'); 
    }

    async searchFor(term: string) {
        await this.searchInput.fill(term);
        await this.searchInput.press('Enter');
    }
}
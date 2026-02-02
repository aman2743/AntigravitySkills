import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly inventoryList: Locator;
    readonly inventoryItems: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryList = page.locator('.inventory_list');
        this.inventoryItems = page.locator('.inventory_item');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    async validatePageLoaded() {
        await expect(this.inventoryList).toBeVisible();
    }

    async getInventoryCount(): Promise<number> {
        return await this.inventoryItems.count();
    }

    async addProductToCart(productName: string) {
        // Dynamic locator based on product name to click strictly "Add to cart"
        const product = this.page.locator('.inventory_item').filter({ hasText: productName });
        const addButton = product.getByRole('button', { name: 'Add to cart' });
        await addButton.click();
    }

    async getCartCount(): Promise<number> {
        if (await this.cartBadge.isVisible()) {
            const count = await this.cartBadge.textContent();
            return parseInt(count || '0', 10);
        }
        return 0;
    }
}

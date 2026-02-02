import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('SauceDemo E2E Tests', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        await loginPage.navigate();
    });

    test('should login successfully with valid credentials and check inventory', async ({ page }) => {
        await loginPage.login('standard_user', 'secret_sauce');

        // Validation: Redirected to inventory
        await expect(page).toHaveURL(/.*inventory.html/);
        await inventoryPage.validatePageLoaded();

        // Validation: Verify items exist
        const itemCount = await inventoryPage.getInventoryCount();
        console.log(`Inventory Items found: ${itemCount}`);
        expect(itemCount).toBeGreaterThan(0);
    });

    test('should add item to cart', async () => {
        await loginPage.login('standard_user');

        await inventoryPage.addProductToCart('Sauce Labs Backpack');

        const cartCount = await inventoryPage.getCartCount();
        expect(cartCount).toBe(1);
    });

    test('should fail login with locked out user', async () => {
        await loginPage.login('locked_out_user');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
    });
});

const { test, expect } = require('@playwright/test');

async function randomUser() {
  const response = await fetch('https://randomuser.me/api/?nat=US,BR&inc=name,email,login,location,phone');
  const data = await response.json();
  const user = data.results[0];
  return {
    firstName: user.name.first,
    lastName: user.name.last,
    email: user.email,
    password: user.login.password,
    city: user.location.city,
    postcode: user.location.postcode,
    street: `${user.location.street.number} ${user.location.street.name}`,
    phone: user.phone,
    state: user.location.state || 'California',
    country: 'United States',
  };
}

test.describe('demo.hyva.io workflow', () => {
  test('homepage loads correctly', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/demo.hyva.io/);
    await expect(page.locator('header')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Hyvä Theme/i })).toBeVisible({ timeout: 20000 });
    await expect(page.locator('main')).toBeVisible();
  });

  test('search shirt and click last suggestion', async ({ page }) => {
    await page.goto('/');
    const searchOpenButton = page.locator('button[aria-label="Search"], button[title="Search"], button[aria-label*="search"]').first();
    await expect(searchOpenButton).toBeVisible({ timeout: 15000 });
    await searchOpenButton.click();

    const searchInput = page.locator('#search, input[type="search"], input[placeholder*="Search"], input[name*="q"]');
    await expect(searchInput.first()).toBeVisible({ timeout: 15000 });
    await searchInput.first().fill('shirt');

    const suggestions = page.locator('ul[role="listbox"] li, [role="option"], .autocomplete-results li, .search-autocomplete li');
    const count = await suggestions.count();
    if (count > 0) {
      await suggestions.nth(count - 1).click();
    } else {
      await Promise.all([
        page.waitForResponse(resp => resp.url().includes('search') && resp.status() === 200),
        page.keyboard.press('Enter'),
      ]);
    }

    await expect(page).toHaveURL(/search|shirt/i, { timeout: 20000 });
    await expect(page.getByText(/shirt/i)).toBeVisible({ timeout: 20000 });
  });

  test('add product to cart and checkout as guest', async ({ page }) => {
    await page.goto('/');
    const productCards = page.locator('.product-item, .product-card, [data-testid="product-card"], .grid .product-item, .products-grid .product-item');
    await expect(productCards.first()).toBeVisible({ timeout: 15000 });
    await productCards.first().click();

    const addToCart = page.locator('button:has-text("Add to Cart"), button:has-text("Add to bag"), button[title*="Add to Cart"]');
    await expect(addToCart.first()).toBeVisible({ timeout: 15000 });
    await addToCart.first().click();

    const cartButton = page.locator('a[href*="cart"], [aria-label="Cart"], button:has-text("Cart")').first();
    await expect(cartButton).toBeVisible({ timeout: 15000 });
    await cartButton.click();

    await expect(page.getByText(/Shopping Cart|Your bag|Cart/i).first()).toBeVisible({ timeout: 15000 });
    await page.locator('button:has-text("Proceed to Checkout"), a:has-text("Proceed to Checkout"), button:has-text("Checkout")').first().click();
    await expect(page).toHaveURL(/checkout|onepage/);

    const user = await randomUser();
    await page.fill('input[name="firstname"], input[name*="first"], input[id*="firstname"]', user.firstName);
    await page.fill('input[name="lastname"], input[name*="last"], input[id*="lastname"]', user.lastName);
    await page.fill('input[name="email"], input[type="email"], input[id*="email"]', user.email);
    await page.fill('input[name="street[0]"], input[name*="street"], input[id*="street"]', user.street);
    await page.fill('input[name="city"], input[id*="city"]', user.city);
    await page.fill('input[name="postcode"], input[id*="postcode"]', String(user.postcode));
    await page.fill('input[name="telephone"], input[id*="telephone"], input[name*="phone"]', user.phone);

    const placeOrder = page.locator('button:has-text("Place Order"), button:has-text("Place order"), button:has-text("Place Order")');
    if (await placeOrder.count()) {
      await placeOrder.first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(1000);
      await expect(placeOrder.first()).toBeVisible();
    }
  });
});

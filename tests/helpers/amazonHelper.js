import { expect } from '@playwright/test';

// Require the base phone model followed by typical listing delimiters or
// attributes. Storage also distinguishes phone listings from many accessories.
const accessory = /\b(?:case|screen protector|charging cable|wallet case|protective cover)\b/i;
export const phones = {
  iphone: {
    searchTerm: 'iPhone 15',
    title: /^(?:Apple\s+)?iPhone\s+15(?=\s*,|\s*[-–—]|\s*\(|\s+\d+\s*(?:GB|TB)\b).*\b\d+\s*(?:GB|TB)\b/i,
  },
  galaxy: {
    searchTerm: 'Samsung Galaxy S24',
    title: /^(?:Samsung\s+)?Galaxy\s+S24(?:\s+5G)?(?=\s*,|\s*[-–—]|\s*\(|\s+\d+\s*(?:GB|TB)\b).*\b\d+\s*(?:GB|TB)\b/i,
  },
};

export class AmazonHelper {
  static async searchAndAddToCart(page, { searchTerm, title }, {
    origin = 'https://www.amazon.com',
    timeout = 15_000,
  } = {}) {
    await page.goto(origin, { waitUntil: 'domcontentloaded' });
    const search = page.getByRole('searchbox').or(page.getByPlaceholder(/search amazon/i)).first();
    await search.fill(searchTerm, { timeout });
    await search.press('Enter', { timeout });

    const heading = page.getByRole('heading', { level: 2, name: title });
    const result = page.locator('[data-component-type="s-search-result"][data-asin]')
      .filter({ has: heading, hasNot: page.getByRole('heading', { level: 2, name: accessory }) }).first();
    await expect(result, `Expected search result for ${searchTerm}`).toBeVisible({ timeout });
    const name = (await result.getByRole('heading', { level: 2, name: title }).first().innerText()).trim();

    const asin = await result.getAttribute('data-asin');
    expect(asin, `Expected an ASIN for ${name}`).toMatch(/^[A-Z0-9]{10}$/);
    const priceText = result.locator('.a-price .a-offscreen').first();
    const usd = /^\$\s*(?:\d{1,3}(?:,\d{3})+|\d+)\.\d{2}$/;
    await expect(priceText, `Expected a USD price for ${name}`).toHaveText(usd, { timeout });
    const price = (await priceText.textContent()).trim();
    expect(Number(price.replace(/[$,\s]/g, '')), `Expected a positive price for ${name}`)
      .toBeGreaterThan(0);

    await result.locator(`a[href*="/dp/${asin}"], a[href*="/gp/product/${asin}"]`)
      .first().click({ timeout });
    const addButton = page.locator('#add-to-cart-button')
      .or(page.getByRole('button', { name: /^add to (?:shopping )?cart$/i })).first();
    await expect(addButton, `Expected Add to Cart for ${name}`).toBeVisible({ timeout });
    // Wait for a post-add state before opening the cart. A persistent header
    // link alone is not evidence that the add request has completed.
    await addButton.click({ timeout });
    const activeCart = page.locator('#sc-active-cart');
    const cartConfirmation = page.getByText(/^added to (?:shopping )?cart$/i)
      .or(page.locator('#sw-gtc, #attach-sidesheet-view-cart-button'));
    await expect(activeCart.or(cartConfirmation).and(page.locator(':visible')).first(),
      `Expected an add-to-cart confirmation for ${name}`).toBeVisible({ timeout });
    if (!await activeCart.isVisible()) await page.locator('#nav-cart').click({ timeout });

    const cartItem = activeCart.locator(`[data-asin="${asin}"]`).first();
    await expect(cartItem, `Expected cart to contain ${name} (ASIN ${asin})`).toBeVisible({ timeout });
    return { name, price, asin };
  }
}

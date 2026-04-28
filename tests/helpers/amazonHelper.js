export class AmazonHelper {
  static async navigateToAmazon(page) {
    console.log('Navigating to Amazon.com...');
    // Increase delay to avoid Amazon rate-limiting
    await page.waitForTimeout(2000);
    await page.goto('https://www.amazon.com', { waitUntil: 'domcontentloaded', timeout: 60000 });
    // Additional wait for JavaScript to render
    await page.waitForTimeout(3000);
    console.log('Successfully navigated to Amazon.com');
  }

  static async searchProduct(page, searchTerm) {
    console.log(`Searching for: ${searchTerm}`);
    
    // Wait for page stability before searching
    await page.waitForTimeout(2000);
    
    // Try to find search box with extended timeout
    const searchBox = page.locator('input[placeholder*="Search"]').first();
    await searchBox.waitFor({ state: 'visible', timeout: 60000 });
    
    // Add delay before interaction
    await page.waitForTimeout(1000);
    await searchBox.click();
    await page.waitForTimeout(500);
    
    await searchBox.fill(searchTerm);
    await page.keyboard.press('Enter');
    
    await page.waitForSelector('[data-component-type="s-search-result"]', { timeout: 30000 });
    console.log(`Search results loaded for: ${searchTerm}`);
  }

  static async getFirstProduct(page) {
    await page.waitForSelector('[data-component-type="s-search-result"]', { timeout: 10000 });
    
    const firstProduct = page.locator('[data-component-type="s-search-result"]').first();
    
    let productName = await firstProduct.locator('h2 a span').first().textContent().catch(() => null);
    if (!productName) {
      productName = await firstProduct.locator('span[data-component-type="s-highlighted-search-result"]').first().textContent().catch(() => null);
    }
    if (!productName) {
      productName = await firstProduct.locator('a h2 span').textContent().catch(() => null);
    }
    
    let price = await firstProduct.locator('[data-a-price-whole]').first().textContent().catch(() => null);
    if (!price) {
      price = await firstProduct.locator('.a-price-whole').first().textContent().catch(() => null);
    }
    if (!price) {
      price = await firstProduct.locator('span[data-a-price-whole]').first().textContent().catch(() => null);
    }
    if (!price) {
      price = await firstProduct.locator('[data-a-price]').first().textContent().catch(() => null);
    }
    
    const trimmedName = productName?.trim() || 'Product';
    const trimmedPrice = price?.trim() || 'Price not available';
    
    console.log(`Product: ${trimmedName}`);
    console.log(`Price: ${trimmedPrice}`);
    
    return {
      name: trimmedName,
      price: trimmedPrice,
      element: firstProduct
    };
  }

  static async addToCart(page, product) {
    await product.element.click();
    await page.waitForTimeout(2000);
    
    const addToCartButton = page.locator('input[aria-label*="Add to Shopping Cart"], input[value="Add to Cart"]').first();
    await addToCartButton.waitFor({ state: 'visible', timeout: 15000 }).catch(() => null);
    
    if (await addToCartButton.isVisible().catch(() => false)) {
      await addToCartButton.click();
      await page.waitForTimeout(2000);
      console.log('Product added to cart');
    } else {
      console.log('Add to cart button not found - product may not be available');
    }
  }

  static async getCartCount(page) {
    try {
      const cartCount = await page.locator('#nav-cart-count').textContent();
      return cartCount;
    } catch (error) {
      return '0';
    }
  }

  static async searchAndAddToCart(page, searchTerm) {
    await this.navigateToAmazon(page);
    await this.searchProduct(page, searchTerm);
    const product = await this.getFirstProduct(page);
    await this.addToCart(page, product);
    
    const cartCount = await this.getCartCount(page);
    console.log(`Items in cart: ${cartCount}`);
    
    return product;
  }
}

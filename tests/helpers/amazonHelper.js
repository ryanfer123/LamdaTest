export class AmazonHelper {
  static async navigateToAmazon(page) {
    console.log('Navigating to Amazon.com...');
    await page.goto('https://www.amazon.com', { waitUntil: 'networkidle', timeout: 30000 });
    console.log('Successfully navigated to Amazon.com');
  }

  static async searchProduct(page, searchTerm) {
    console.log(`Searching for: ${searchTerm}`);
    
    const searchBox = page.locator('input[placeholder*="Search"]').first();
    await searchBox.waitFor({ state: 'visible', timeout: 10000 });
    await searchBox.click();
    await searchBox.fill(searchTerm);
    await page.keyboard.press('Enter');
    
    await page.waitForLoadState('networkidle');
    console.log(`Search results loaded for: ${searchTerm}`);
  }

  static async getFirstProduct(page) {
    await page.waitForSelector('[data-component-type="s-search-result"]', { timeout: 10000 });
    
    const firstProduct = page.locator('[data-component-type="s-search-result"]').first();
    const productName = await firstProduct.locator('h2 a span').first().textContent();
    
    let price = await firstProduct.locator('[data-a-price-whole]').first().textContent();
    if (!price) {
      price = await firstProduct.locator('.a-price-whole').first().textContent();
    }
    
    const trimmedName = productName?.trim();
    const trimmedPrice = price?.trim();
    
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
    await page.waitForLoadState('networkidle');
    
    const addToCartButton = page.locator('input[aria-label*="Add to Shopping Cart"], input[value="Add to Cart"]').first();
    await addToCartButton.waitFor({ state: 'visible', timeout: 10000 });
    await addToCartButton.click();
    
    await page.waitForTimeout(2000);
    console.log('Product added to cart');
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

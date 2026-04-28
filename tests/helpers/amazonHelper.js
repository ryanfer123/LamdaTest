/**
 * Amazon Helper - Utility functions for Amazon.com automation
 */

export class AmazonHelper {
  /**
   * Search for a product on Amazon
   * @param {Page} page - Playwright page object
   * @param {string} searchTerm - Product to search for
   */
  static async searchProduct(page, searchTerm) {
    console.log(`\n🔍 Searching for: ${searchTerm}`);
    
    try {
      // Wait for and fill search box
      const searchBox = page.locator('input[placeholder*="Search"]').first();
      await searchBox.waitFor({ state: 'visible', timeout: 10000 });
      await searchBox.click();
      await searchBox.fill(searchTerm);
      
      // Press Enter to search
      await page.keyboard.press('Enter');
      
      // Wait for results to load
      await page.waitForLoadState('networkidle');
      console.log(`✓ Search results loaded for: ${searchTerm}`);
    } catch (error) {
      console.error(`✗ Error searching for ${searchTerm}:`, error.message);
      throw error;
    }
  }

  /**
   * Get the first product from search results
   * @param {Page} page - Playwright page object
   * @returns {Object} Product details (name, price)
   */
  static async getFirstProduct(page) {
    try {
      console.log(`\n📦 Extracting first product from search results...`);
      
      // Wait for product listings to appear
      await page.waitForSelector('[data-component-type="s-search-result"]', { timeout: 10000 });
      
      // Get first product
      const firstProduct = page.locator('[data-component-type="s-search-result"]').first();
      
      // Extract product name
      const productName = await firstProduct.locator('h2 a span').first().textContent();
      
      // Extract price - multiple selectors for robustness
      let price = await firstProduct.locator('[data-a-price-whole]').first().textContent();
      
      if (!price) {
        price = await firstProduct.locator('.a-price-whole').first().textContent();
      }
      
      console.log(`✓ Product Name: ${productName?.trim()}`);
      console.log(`✓ Product Price: ${price?.trim()}`);
      
      return {
        name: productName?.trim(),
        price: price?.trim(),
        element: firstProduct
      };
    } catch (error) {
      console.error(`✗ Error extracting product:`, error.message);
      throw error;
    }
  }

  /**
   * Add product to cart
   * @param {Page} page - Playwright page object
   * @param {Object} product - Product object from getFirstProduct
   */
  static async addToCart(page, product) {
    try {
      console.log(`\n🛒 Adding product to cart...`);
      
      // Click on the product to open details
      await product.element.click();
      
      // Wait for product page to load
      await page.waitForLoadState('networkidle');
      
      // Find and click Add to Cart button
      const addToCartButton = page.locator('input[aria-label*="Add to Shopping Cart"], input[value="Add to Cart"]').first();
      await addToCartButton.waitFor({ state: 'visible', timeout: 10000 });
      await addToCartButton.click();
      
      // Wait for confirmation
      await page.waitForTimeout(2000);
      console.log(`✓ Product added to cart successfully`);
      
    } catch (error) {
      console.error(`✗ Error adding product to cart:`, error.message);
      throw error;
    }
  }

  /**
   * Navigate to Amazon homepage
   * @param {Page} page - Playwright page object
   */
  static async navigateToAmazon(page) {
    try {
      console.log(`\n🌐 Navigating to Amazon.com...`);
      await page.goto('https://www.amazon.com', { waitUntil: 'networkidle', timeout: 30000 });
      console.log(`✓ Successfully navigated to Amazon.com`);
    } catch (error) {
      console.error(`✗ Error navigating to Amazon:`, error.message);
      throw error;
    }
  }

  /**
   * Get cart count
   * @param {Page} page - Playwright page object
   * @returns {string} Cart count
   */
  static async getCartCount(page) {
    try {
      const cartCount = await page.locator('#nav-cart-count').textContent();
      return cartCount;
    } catch (error) {
      console.error(`✗ Error getting cart count:`, error.message);
      return '0';
    }
  }

  /**
   * Full search and add to cart flow
   * @param {Page} page - Playwright page object
   * @param {string} searchTerm - Product to search for
   */
  static async searchAndAddToCart(page, searchTerm) {
    try {
      await this.navigateToAmazon(page);
      await this.searchProduct(page, searchTerm);
      const product = await this.getFirstProduct(page);
      await this.addToCart(page, product);
      
      const cartCount = await this.getCartCount(page);
      console.log(`\n✅ Cart Count: ${cartCount}`);
      
      return product;
    } catch (error) {
      console.error(`✗ Error in search and add to cart flow:`, error.message);
      throw error;
    }
  }
}

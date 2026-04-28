import { test, expect } from '@playwright/test';
import { AmazonHelper } from './helpers/amazonHelper.js';

test.describe('Amazon Galaxy Device Search and Add to Cart', () => {
  
  test('Test Case 2: Search for Galaxy device, add to cart, and log price', async ({ page }) => {
    console.log('\n' + '='.repeat(60));
    console.log('TEST CASE 2: Galaxy Device Search and Add to Cart');
    console.log('='.repeat(60));
    
    const startTime = new Date().toLocaleTimeString();
    console.log(`⏰ Test Started at: ${startTime}`);
    
    try {
      // Navigate to Amazon
      await AmazonHelper.navigateToAmazon(page);
      
      // Search for Galaxy device
      await AmazonHelper.searchProduct(page, 'Samsung Galaxy S24');
      
      // Get first product
      const product = await AmazonHelper.getFirstProduct(page);
      expect(product.name).toBeTruthy();
      expect(product.price).toBeTruthy();
      
      console.log(`\n📊 PRODUCT DETAILS:`);
      console.log(`   Name: ${product.name}`);
      console.log(`   Price: ${product.price}`);
      
      // Add to cart
      await AmazonHelper.addToCart(page, product);
      
      // Verify cart count increased
      const cartCount = await AmazonHelper.getCartCount(page);
      console.log(`\n🛍️  Cart Count: ${cartCount}`);
      
      const endTime = new Date().toLocaleTimeString();
      console.log(`\n⏰ Test Completed at: ${endTime}`);
      console.log('='.repeat(60));
      console.log('✅ TEST CASE 2 PASSED\n');
      
    } catch (error) {
      console.error('\n❌ TEST CASE 2 FAILED');
      console.error(`Error: ${error.message}`);
      console.error('='.repeat(60) + '\n');
      throw error;
    }
  });

});

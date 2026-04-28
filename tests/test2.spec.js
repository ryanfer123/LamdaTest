import { test, expect } from '@playwright/test';
import { AmazonHelper } from './helpers/amazonHelper.js';

test('Test Case 2: Search Galaxy device, add to cart, and print price', async ({ page }) => {
  console.log('Test Case 2: Galaxy Device Search and Cart Addition');
  console.log('===================================================');
  
  const product = await AmazonHelper.searchAndAddToCart(page, 'Samsung Galaxy S24');
  
  expect(product.name).toBeTruthy();
  expect(product.price).toBeTruthy();
  
  console.log('Test Case 2 completed successfully');
});


import { test, expect } from '@playwright/test';
import { AmazonHelper } from './helpers/amazonHelper.js';

test('Test Case 2: Search Galaxy device, add to cart, and print price', async ({ page }) => {
  const product = await AmazonHelper.searchAndAddToCart(page, 'Samsung Galaxy S24');
  
  expect(product.name).toBeTruthy();
  expect(product.price).toBeTruthy();
});


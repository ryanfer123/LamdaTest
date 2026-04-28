import { test, expect } from '@playwright/test';
import { AmazonHelper } from './helpers/amazonHelper.js';

test('Test Case 1: Search iPhone, add to cart, and print price', async ({ page }) => {
  console.log('Test Case 1: iPhone Search and Cart Addition');
  console.log('=============================================');
  
  const product = await AmazonHelper.searchAndAddToCart(page, 'iPhone 15');
  
  expect(product.name).toBeTruthy();
  expect(product.price).toBeTruthy();
  
  console.log('Test Case 1 completed successfully');
});


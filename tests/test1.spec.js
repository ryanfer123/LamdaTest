import { test } from '@playwright/test';
import { AmazonHelper, phones } from './helpers/amazonHelper.js';

test('iPhone 15: verify price and exact cart item', async ({ page }) => {
  await AmazonHelper.searchAndAddToCart(page, phones.iphone);
});

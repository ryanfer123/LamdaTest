import { test } from '@playwright/test';
import { AmazonHelper, phones } from './helpers/amazonHelper.js';

test('Galaxy S24: verify price and exact cart item', async ({ page }) => {
  await AmazonHelper.searchAndAddToCart(page, phones.galaxy);
});

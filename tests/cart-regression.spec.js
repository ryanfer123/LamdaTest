import { expect, test } from '@playwright/test';
import { AmazonHelper, phones } from './helpers/amazonHelper.js';

const origin = 'http://cart-fixture.test';
const iphone = { asin: 'B000PHONE1', title: 'Apple iPhone 15, 128GB, Blue' };
const galaxy = { asin: 'B000PHONE2', title: 'Samsung Galaxy S24 5G, US Version, 256GB' };
const unrelated = { asin: 'B000PHONE3', title: 'Apple iPhone 14, 128GB, Blue' };
const cart = (item) => `<main id="sc-active-cart">${item ?
  `<article data-asin="${item.asin}">${item.title}</article>` : ''}</main>`;
const productRow = ({ asin, title }, hasPrice) => `
  <article data-component-type="s-search-result" data-asin="${asin}">
    <a href="/dp/${asin}"><h2>${title}</h2></a>
    ${hasPrice ? '<span class="a-price"><span class="a-offscreen">$529.99</span></span>' : ''}
  </article>`;
const links = '<a id="nav-cart" href="/cart">Cart</a>';

async function installFixture(page, {
  candidates = [iphone], cartItem = candidates.at(-1), price = true, add = true,
  directToCart = false,
} = {}) {
  await page.route('**/*', async (route) => {
    const request = new URL(route.request().url());
    if (request.origin !== origin) return route.abort();
    const path = request.pathname;
    let body;
    if (path === '/') {
      body = '<form action="/s"><input type="search" aria-label="Search Amazon" name="k"></form>';
    } else if (path === '/s') {
      body = candidates.map((item) => productRow(item, price)).join('');
    } else if (path.startsWith('/dp/')) {
      body = add ? '<form action="/added"><button id="add-to-cart-button">Add to Cart</button></form>' : '';
    } else if (path === '/added') {
      body = directToCart ? cart(cartItem) : '<h1>Added to Cart</h1>';
    } else if (path === '/cart') {
      body = cart(cartItem);
    } else {
      return route.fulfill({ status: 404, body: 'Unknown fixture path' });
    }
    return route.fulfill({ contentType: 'text/html', body: `<!doctype html>${links}${body}` });
  });
}

const run = (page, phone = phones.iphone) =>
  AmazonHelper.searchAndAddToCart(page, phone, { origin, timeout: 2_500 });

test('selects the exact iPhone instead of the first search hit', async ({ page }) => {
  await installFixture(page, { candidates: [unrelated, iphone] });
  await expect(run(page)).resolves.toEqual({ name: iphone.title, price: '$529.99', asin: iphone.asin });
});

test('verifies Galaxy S24 when the add action goes directly to the cart', async ({ page }) => {
  await installFixture(page, { candidates: [galaxy], directToCart: true });
  await expect(run(page, phones.galaxy)).resolves.toMatchObject({ asin: galaxy.asin });
});

test('fails when search contains only the wrong iPhone and an accessory', async ({ page }) => {
  await installFixture(page, { candidates: [
    unrelated,
    { asin: 'B000PHONE4', title: 'Apple iPhone 15, 128GB, Compatible Case' },
    { asin: 'B000PHONE5', title: 'Apple iPhone 15 Pro, 128GB, Blue' },
  ] });
  await expect(run(page)).rejects.toThrow('Expected search result for iPhone 15');
});

test('fails when the matching phone has no price', async ({ page }) => {
  await installFixture(page, { price: false });
  await expect(run(page)).rejects.toThrow('Expected a USD price');
});

test('fails when Add to Cart is missing', async ({ page }) => {
  await installFixture(page, { add: false });
  await expect(run(page)).rejects.toThrow('Expected Add to Cart');
});

test('fails when a confirmation is shown but the cart is empty', async ({ page }) => {
  await installFixture(page, { cartItem: null });
  await expect(run(page)).rejects.toThrow('Expected cart to contain');
});

test('fails when the cart has a different ASIN', async ({ page }) => {
  await installFixture(page, { cartItem: unrelated });
  await expect(run(page)).rejects.toThrow('Expected cart to contain');
});

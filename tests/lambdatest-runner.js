/**
 * LambdaTest Runner for Playwright Tests
 * This file runs tests on LambdaTest Cloud platform
 */

import { chromium } from 'playwright';
import { AmazonHelper } from './helpers/amazonHelper.js';
import dotenv from 'dotenv';

dotenv.config();

const LAMBDATEST_URL = 'wss://cdp.lambdatest.com/playwright';
const capabilities = {
  'browserName': 'chromium',
  'browserVersion': 'latest',
  'LT:Options': {
    'platform': 'Mac Sonoma',
    'project': 'Amazon Test Automation',
    'w3c': true,
    'plugin': 'node_js-node_js',
  }
};

async function runTestOnLambdaTest(testName, searchTerm) {
  let browser;
  try {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`Running: ${testName} on LambdaTest Cloud`);
    console.log(`${'='.repeat(60)}`);
    
    const username = process.env.LAMBDATEST_USERNAME;
    const accessKey = process.env.LAMBDATEST_ACCESS_KEY;
    
    if (!username || !accessKey) {
      throw new Error('LAMBDATEST_USERNAME and LAMBDATEST_ACCESS_KEY environment variables are required');
    }
    
    // Connect to LambdaTest
    const wsEndpoint = `${LAMBDATEST_URL}?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`;
    browser = await chromium.connectOverCDP(wsEndpoint, {
      timeout: 60000,
      headers: {
        'Authorization': `Basic ${Buffer.from(`${username}:${accessKey}`).toString('base64')}`,
      },
    });
    
    const context = await browser.newContext();
    const page = await context.newPage();
    
    console.log(`✓ Connected to LambdaTest Cloud`);
    
    // Run test
    await AmazonHelper.searchAndAddToCart(page, searchTerm);
    
    // Mark test as passed
    await page.evaluate(() => {
      setTestStatus(true, `${testName} passed`);
    });
    
    console.log(`\n✅ ${testName} PASSED on LambdaTest`);
    
    await context.close();
    await browser.close();
    
  } catch (error) {
    console.error(`\n❌ ${testName} FAILED on LambdaTest`);
    console.error(`Error: ${error.message}`);
    
    if (browser) {
      await browser.close();
    }
    throw error;
  }
}

async function runAllTests() {
  try {
    console.log('\n' + '='.repeat(60));
    console.log('🚀 STARTING LAMBDATEST CLOUD PARALLEL EXECUTION');
    console.log('='.repeat(60));
    
    // Run tests in parallel
    await Promise.all([
      runTestOnLambdaTest('Test Case 1: iPhone', 'iPhone 15'),
      runTestOnLambdaTest('Test Case 2: Galaxy', 'Samsung Galaxy S24')
    ]);
    
    console.log('\n' + '='.repeat(60));
    console.log('✅ ALL LAMBDATEST TESTS COMPLETED SUCCESSFULLY');
    console.log('='.repeat(60) + '\n');
    
  } catch (error) {
    console.error('\n' + '='.repeat(60));
    console.error('❌ LAMBDATEST EXECUTION FAILED');
    console.error('='.repeat(60));
    process.exit(1);
  }
}

// Run tests
runAllTests().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});

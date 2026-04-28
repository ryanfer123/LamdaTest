# Amazon Test Automation Suite

Automated test cases for Amazon.com using **Playwright** with **parallel execution** and **LambdaTest Cloud** integration.

## 📋 Overview

This project contains two automated test cases that:
- Navigate to Amazon.com
- Search for products (iPhone and Galaxy device)
- Add products to cart
- Extract and log product prices to console
- Execute in parallel

### Test Cases

**Test Case 1:** Search for iPhone, add to cart, and print price  
**Test Case 2:** Search for Galaxy device, add to cart, and print price

## 🎯 Features

✅ **Parallel Execution** - Both tests run simultaneously  
✅ **Multiple Browser Support** - Chrome, Firefox, Safari  
✅ **LambdaTest Cloud Integration** - Run on cloud infrastructure  
✅ **Comprehensive Logging** - Detailed console output with emojis  
✅ **Screenshot on Failure** - Automatic screenshots for debugging  
✅ **Video Recording** - Retain videos of failed tests  
✅ **HTML Reports** - Beautiful test reports  
✅ **Error Handling** - Robust error handling and retry logic  

## 🛠️ Tech Stack

- **Framework:** Playwright 1.40+
- **Language:** JavaScript (Node.js)
- **Parallel Runner:** Native Playwright workers + Concurrently
- **Cloud Platform:** LambdaTest
- **Reporting:** HTML + JSON + JUnit XML

## 📦 Installation

### Prerequisites

- **Node.js** 16+ ([Download](https://nodejs.org/))
- **npm** 8+ (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- **LambdaTest Account** ([Sign up free](https://accounts.lambdatest.com/register))

### Step 1: Clone the Repository

```bash
git clone https://github.com/ryanfer123/amazon-test-automation.git
cd amazon-test-automation
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- `@playwright/test` - Test framework
- `@lambdatest/playwright` - LambdaTest integration
- `dotenv` - Environment variable management
- `concurrently` - Parallel execution tool

### Step 3: Install Playwright Browsers

```bash
npm run install
# OR
npx playwright install
```

### Step 4: Configure LambdaTest Credentials

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Get your LambdaTest credentials:
   - Go to [LambdaTest Dashboard](https://accounts.lambdatest.com/detail/profile)
   - Copy your **Username**
   - Go to Access Keys section and copy your **Access Key**

3. Update `.env` file with your credentials:
   ```
   LAMBDATEST_USERNAME=your_username
   LAMBDATEST_ACCESS_KEY=your_access_key
   ```

**⚠️ IMPORTANT:** Never commit `.env` file to GitHub. The `.gitignore` will prevent this.

## 🚀 Running Tests

### Option 1: Run Tests Locally (Recommended for Development)

#### Run all tests in parallel
```bash
npm run test:parallel
```

#### Run in headed mode (see browser)
```bash
npm run test:headed
```

#### Run specific test
```bash
npm run test:case1    # Run only iPhone test
npm run test:case2    # Run only Galaxy test
```

#### Run with debug mode
```bash
npm run test:debug
```

#### Run on specific browser
```bash
npm run test:chrome    # Chromium only
npm run test:firefox   # Firefox only
npm run test:webkit    # Safari only
```

### Option 2: Run Tests on LambdaTest Cloud

First, ensure your `.env` file has valid LambdaTest credentials.

```bash
npm run test:lambdatest
```

This will run both tests in parallel on LambdaTest cloud infrastructure.

### Option 3: Run All Tests Concurrently (Sequential Execution)

```bash
npm run test:all
```

## 📊 Test Output

When tests run, you'll see detailed console output:

```
============================================================
TEST CASE 1: iPhone Search and Add to Cart
============================================================
⏰ Test Started at: 10:30:45 AM

🌐 Navigating to Amazon.com...
✓ Successfully navigated to Amazon.com

🔍 Searching for: iPhone 15
✓ Search results loaded for: iPhone 15

📦 Extracting first product from search results...
✓ Product Name: iPhone 15 Pro Max - 256GB
✓ Product Price: $1,199.00

🛒 Adding product to cart...
✓ Product added to cart successfully

🛍️  Cart Count: 1

⏰ Test Completed at: 10:31:20 AM
============================================================
✅ TEST CASE 1 PASSED
```

## 📁 Project Structure

```
amazon-test-automation/
├── tests/
│   ├── test1.spec.js              # iPhone test case
│   ├── test2.spec.js              # Galaxy device test case
│   ├── helpers/
│   │   └── amazonHelper.js        # Reusable Amazon utilities
│   └── lambdatest-runner.js       # LambdaTest cloud runner
├── playwright.config.js            # Playwright configuration
├── package.json                    # Dependencies and scripts
├── .env.example                    # Environment variables template
├── .env                            # Local environment (not in git)
├── .gitignore                      # Git ignore patterns
└── README.md                       # This file
```

## 🧪 Test Architecture

### AmazonHelper Utility Class

The `tests/helpers/amazonHelper.js` file contains reusable functions:

```javascript
// Navigate to Amazon
await AmazonHelper.navigateToAmazon(page);

// Search for product
await AmazonHelper.searchProduct(page, 'iPhone 15');

// Get first product details
const product = await AmazonHelper.getFirstProduct(page);
// Returns: { name, price, element }

// Add to cart
await AmazonHelper.addToCart(page, product);

// Get cart count
const count = await AmazonHelper.getCartCount(page);

// Complete flow (search + add to cart)
const product = await AmazonHelper.searchAndAddToCart(page, 'iPhone 15');
```

## 🔄 Parallel Execution Details

### Local Parallel Execution
Playwright runs tests with 2 workers by default:
```javascript
// From playwright.config.js
workers: process.env.CI ? 1 : 2,
```

This means Test Case 1 and Test Case 2 run **simultaneously**, reducing execution time by ~50%.

### LambdaTest Parallel Execution
The `lambdatest-runner.js` uses `Promise.all()` to run both tests in parallel:
```javascript
await Promise.all([
  runTestOnLambdaTest('Test Case 1: iPhone', 'iPhone 15'),
  runTestOnLambdaTest('Test Case 2: Galaxy', 'Samsung Galaxy S24')
]);
```

## 📈 Test Reports

After running tests, check the generated reports:

### HTML Report
```bash
# Generated in: html-report/index.html
open html-report/index.html
```

### JSON Report
```bash
# Generated in: test-results.json
cat test-results.json
```

### JUnit XML Report
```bash
# Generated in: junit-results.xml
# Useful for CI/CD integration
```

## 🔧 Playwright Configuration

Key settings in `playwright.config.js`:

| Setting | Value | Purpose |
|---------|-------|---------|
| `fullyParallel` | true | Run all tests in parallel |
| `workers` | 2 | Number of parallel workers |
| `retries` | 0 | Retries on failure (2 in CI) |
| `timeout` | 120000 | Test timeout (2 minutes) |
| `trace` | on-first-retry | Collect traces for failed tests |
| `screenshot` | only-on-failure | Capture screenshots on failure |
| `video` | retain-on-failure | Record video on failure |

## 🐛 Troubleshooting

### Issue: Tests timeout on Amazon

**Solution:**
- Amazon might be blocking automated traffic
- Increase timeout in `playwright.config.js`:
  ```javascript
  timeout: 180000, // 3 minutes
  ```

### Issue: Credentials not working

**Solution:**
- Verify `.env` file is in project root
- Check credentials match exactly from LambdaTest dashboard
- Ensure `.env` is NOT in `.gitignore` (it shouldn't be committed)

### Issue: Playwright browsers not installed

**Solution:**
```bash
npm run install
# OR
npx playwright install chromium
```

### Issue: Port conflicts (if running multiple instances)

**Solution:**
- Tests use different ports automatically
- No manual port configuration needed

### Issue: Product not found or prices not displayed

**Solution:**
- Amazon's UI changes frequently
- Update selectors in `tests/helpers/amazonHelper.js`
- Use browser inspector to find new element selectors:
  ```bash
  npm run test:debug
  ```

## 🚀 CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/test.yml`:

```yaml
name: Amazon Test Automation

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18.x, 20.x]

    steps:
      - uses: actions/checkout@v3
      
      - name: Use Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
      
      - name: Install dependencies
        run: npm ci
      
      - name: Install Playwright browsers
        run: npx playwright install --with-deps
      
      - name: Run tests
        run: npm run test:parallel
      
      - name: Upload test report
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: test-report
          path: html-report/
```

## 🎓 Learning Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [LambdaTest Playwright Guide](https://www.lambdatest.com/support/docs/playwright-testing/)
- [Web Scraping Ethics](https://www.lawfareblog.com/web-scraping-legal-issues)

## 📝 Best Practices

1. **Always wait for elements** - Use explicit waits, not timeouts
2. **Handle dynamic content** - Amazon's page is highly dynamic
3. **Respect rate limits** - Add delays if running multiple tests
4. **Use selectors wisely** - Prefer `[data-*]` attributes over CSS classes
5. **Log important events** - Makes debugging easier
6. **Clean up resources** - Close browsers and contexts properly

## ⚠️ Legal Notice

This project is for **educational purposes only**. 

When automating web scraping:
- ✅ Always check the website's `robots.txt` and Terms of Service
- ✅ Use appropriate delays between requests
- ✅ Respect the server's resources
- ✅ Consider using official APIs when available
- ❌ Do not overload servers with requests
- ❌ Do not scrape personal or sensitive data

Amazon's Terms of Service may restrict automated access. Use this for testing purposes only.

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🔗 Useful Links

- [Amazon.com](https://www.amazon.com)
- [Playwright Official](https://playwright.dev)
- [LambdaTest](https://www.lambdatest.com)
- [Node.js](https://nodejs.org)
- [GitHub](https://github.com)

## 📧 Support

For issues or questions:
1. Check existing [GitHub Issues](https://github.com/ryanfer123/amazon-test-automation/issues)
2. Create a new issue with detailed description
3. Include console output and error messages
4. Attach screenshots if possible

## 🎉 Success Checklist

- [ ] Repository created on GitHub
- [ ] All files cloned locally
- [ ] Dependencies installed (`npm install`)
- [ ] Browsers installed (`npm run install`)
- [ ] `.env` file configured with LambdaTest credentials
- [ ] Local tests run successfully (`npm run test:parallel`)
- [ ] LambdaTest tests run successfully (`npm run test:lambdatest`)
- [ ] HTML report generated and reviewed
- [ ] README updated with your repository URL

---

**Last Updated:** April 28, 2026  
**Version:** 1.0.0  
**Author:** ryanfer123

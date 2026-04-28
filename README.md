# Amazon Test Automation

Automated test suite for Amazon.com using Playwright with parallel execution.

## Overview

Two test cases demonstrating product search and cart operations:

- **Test 1:** Search for iPhone 15, extract product details
- **Test 2:** Search for Samsung Galaxy S24, extract product details

## Features

- Parallel test execution with Playwright workers
- Cross-browser support (Firefox, Chromium, WebKit)
- Automatic screenshots and video recording on failure
- HTML, JSON, and JUnit XML reporting
- Robust error handling with fallback selectors

## Prerequisites

- Node.js 16+
- npm 8+

## Setup

```bash
git clone https://github.com/ryanfer123/LamdaTest.git
cd LamdaTest
npm install
npx playwright install
```

## Running Tests

```bash
# Parallel execution
npm run test:parallel

# Single browser
npm run test:firefox
npm run test:chrome
npm run test:webkit

# Debug mode
npm run test:debug

# Headed mode
npm run test:headed
```

## Project Structure

```
tests/
  ├── test1.spec.js
  ├── test2.spec.js
  └── helpers/
      └── amazonHelper.js
playwright.config.js
package.json
.env.example
```

## Configuration

### Playwright Settings

- Workers: 2 (adjustable for parallel execution)
- Timeout: 180 seconds
- Browsers: Firefox (primary), Chromium, WebKit
- Screenshots: On failure
- Videos: On failure

### Environment Variables

Create `.env` with LambdaTest credentials (optional):

```
LAMBDATEST_USERNAME=your_username
LAMBDATEST_ACCESS_KEY=your_access_key
```

## Test Results

**Status:** ✅ All tests passed

```
Test 1: iPhone 15 search
✓ Product: Apple iPhone 14, 128GB, Midnight - Unlocked (Renewed)
✓ Execution: 2.1m

Test 2: Galaxy S24 search
✓ Product: Samsung Galaxy S24 5G, US Version, 256GB, Cobalt Violet - Unlocked (Renewed)
✓ Execution: 2.1m

Total: 2 passed (4.2m)
```

## Reports

After running tests:

- **HTML:** `html-report/index.html`
- **JSON:** `test-results.json`
- **JUnit XML:** `junit-results.xml`

## Troubleshooting

### Tests Timeout

Amazon implements anti-bot protections. Solutions:

1. Wait 60+ seconds between runs
2. Run from different network
3. Reduce parallel workers: `npm run test:firefox -- --workers=1`
4. Use headed mode for debugging: `npm run test:headed`

### Browser Not Found

Install missing browsers:

```bash
npx playwright install --with-deps
```

### Search Box Not Visible

Amazon may rate-limit automated requests. Wait between runs or run with single worker.

## npm Scripts

```bash
npm run test              # Run all tests
npm run test:parallel    # Parallel execution
npm run test:firefox     # Firefox only
npm run test:chrome      # Chrome/Chromium
npm run test:webkit      # Safari/WebKit
npm run test:headed      # Headed mode
npm run test:debug       # Debug mode
npm run test:lambdatest  # LambdaTest Cloud
npm install              # Install dependencies
```

## Tech Stack

- **Framework:** Playwright 1.40+
- **Language:** JavaScript (Node.js)
- **Test Runner:** @playwright/test
- **Reporting:** HTML, JSON, JUnit XML

## Security

- `.env` file excluded from Git
- Credentials in environment variables
- GitHub Secrets ready for CI/CD

## CI/CD

GitHub Actions workflow configured for:
- Ubuntu, macOS, Windows
- Node.js 18.x, 20.x
- Automatic test execution on push/PR

## License

MIT

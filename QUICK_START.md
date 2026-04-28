# Quick Start Guide ⚡

Get your Amazon test automation suite running in 5 minutes!

## 📋 Prerequisites Check

Before starting, make sure you have:

- ✅ **Node.js 16+** installed
- ✅ **npm 8+** installed  
- ✅ **LambdaTest account** with credentials
- ✅ **Git** installed (optional, for cloning)

Check your versions:
```bash
node --version   # Should be 16.0.0 or higher
npm --version    # Should be 8.0.0 or higher
```

---

## 🚀 5-Minute Setup

### Step 1: Setup Project (1 minute)

```bash
# Clone or download the repository
git clone https://github.com/ryanfer123/amazon-test-automation.git
cd amazon-test-automation

# Or if you have the folder already:
cd amazon-test-automation
```

### Step 2: Install Dependencies (2 minutes)

```bash
npm install
```

### Step 3: Install Browsers (1 minute)

```bash
npx playwright install
```

This installs Chromium, Firefox, and WebKit browsers.

### Step 4: Configure LambdaTest (1 minute)

**Create `.env` file:**
```bash
cp .env.example .env
```

**Update `.env` with your credentials:**
```
LAMBDATEST_USERNAME=ryanfds2006
LAMBDATEST_ACCESS_KEY=LT_1rhUH5CUAXBBdngT0dp2ny519e0GxSgjtpE9lNcGE6utJg7
```

> ⚠️ Keep this file **private** - never commit it to GitHub!

---

## ▶️ Run Your Tests

### Option A: Run Tests Locally (Recommended First Time)

```bash
# Run both tests in parallel
npm run test:parallel

# Run in browser (see what's happening)
npm run test:headed

# Run only iPhone test
npm run test:case1

# Run only Galaxy test
npm run test:case2
```

### Option B: Run Tests on LambdaTest Cloud

```bash
npm run test:lambdatest
```

### Option C: Run Tests on Specific Browser

```bash
npm run test:chrome     # Chrome only
npm run test:firefox    # Firefox only
npm run test:webkit     # Safari only
```

---

## 📊 View Test Results

After tests complete, you'll see:

1. **Console Output** - Detailed logs with prices
2. **HTML Report** - Open `html-report/index.html` in browser
3. **JSON Report** - Machine-readable results in `test-results.json`

---

## 🎯 What the Tests Do

### Test Case 1: iPhone
```
1. Navigate to Amazon.com
2. Search for "iPhone 15"
3. Click first result
4. Add to cart
5. Print price to console ✓
```

### Test Case 2: Galaxy Device
```
1. Navigate to Amazon.com
2. Search for "Samsung Galaxy S24"
3. Click first result
4. Add to cart
5. Print price to console ✓
```

Both tests run **in parallel** 🚀

---

## 🐛 Common Issues & Solutions

### ❌ Error: "Cannot find module '@playwright/test'"

**Solution:**
```bash
npm install
npx playwright install
```

### ❌ Error: "Playwright browsers not installed"

**Solution:**
```bash
npx playwright install --with-deps
```

### ❌ Error: "Port already in use"

**Solution:** This project doesn't use ports. If you see this, restart your terminal.

### ❌ Tests timeout on Amazon

**Reason:** Amazon blocks automated traffic  
**Solution:** Tests include retry logic. Try again in a few moments.

---

## 📁 Project Structure

```
amazon-test-automation/
├── tests/
│   ├── test1.spec.js           ← iPhone test
│   ├── test2.spec.js           ← Galaxy test
│   ├── helpers/
│   │   └── amazonHelper.js    ← Shared utilities
│   └── lambdatest-runner.js   ← Cloud execution
├── playwright.config.js        ← Playwright settings
├── package.json                ← Dependencies
├── .env                        ← Your credentials (DON'T COMMIT)
├── .env.example                ← Template
├── .gitignore                  ← Ignore rules
├── README.md                   ← Full documentation
└── QUICK_START.md             ← This file
```

---

## 🔧 Useful npm Commands

```bash
# Run all tests
npm test

# Run with parallel workers (default: 2)
npm run test:parallel

# See browser while running
npm run test:headed

# Debug mode (pause execution)
npm run test:debug

# Specific test file
npm run test:case1

# Specific browser
npm run test:chrome

# Run on LambdaTest Cloud
npm run test:lambdatest

# See all available commands
npm run
```

---

## 💡 Tips & Tricks

### Tip 1: Use Debug Mode
```bash
npm run test:debug

# Then in browser console:
# Press 'C' to continue
# Press 'S' to step
# Press 'O' to step over
```

### Tip 2: Headed Mode Shows Progress
```bash
# See the browser in action
npm run test:headed
```

### Tip 3: Check One Test First
```bash
# Start with just iPhone test
npm run test:case1
```

### Tip 4: Clear Test Data
```bash
# Remove previous test artifacts
rm -rf html-report test-results.json
npm run test:parallel
```

---

## 📈 Next Steps

1. ✅ Run tests locally first
2. ✅ Review HTML report
3. ✅ Try LambdaTest Cloud
4. ✅ Push to GitHub
5. ✅ Setup CI/CD (GitHub Actions)

---

## 🎓 Learn More

- **Playwright Docs:** https://playwright.dev
- **LambdaTest Guide:** https://www.lambdatest.com/support/docs/playwright-testing/
- **Full README:** See `README.md`

---

## ❓ Need Help?

1. Check the **Full README** for detailed docs
2. Review **Console Output** for error messages
3. Check **Playwright Inspector** with `npm run test:debug`
4. Visit https://github.com/ryanfer123/amazon-test-automation/issues

---

**Good luck! 🚀**

Questions? Open an issue on GitHub!

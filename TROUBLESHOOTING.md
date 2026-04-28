# Troubleshooting Guide

Solutions to common issues and how to debug problems.

## Installation Issues

### npm ERR! code ERESOLVE

**Error:**
```
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solution:**
```bash
npm install --legacy-peer-deps
```

### Permission denied errors

**Error:**
```
EACCES: permission denied
```

**Solution (macOS/Linux):**
```bash
# Run with sudo
sudo npm install

# OR fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

### Playwright browsers won't install

**Error:**
```
Error: Request to ... timed out
```

**Solution:**
```bash
# Retry with increased timeout
npm install --verbose

# OR install manually
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

### Node version incompatibility

**Error:**
```
The engine "node" is incompatible with this module
```

**Solution:**
```bash
# Update Node.js to 16 or higher
node --version  # Check current version

# Install correct Node version via nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18
```

---

## Runtime Issues

### Tests timeout

**Error:**
```
Test timeout of 120000ms exceeded
```

**Causes & Solutions:**
1. **Slow internet** - Increase timeout in `playwright.config.js`
2. **Amazon blocking** - Amazon detects automated traffic, wait and retry
3. **Resource bottleneck** - Close other browser tabs/apps

**Fix:**
```javascript
// In playwright.config.js
timeout: 180000  // Increase from 120000
```

### Element not found errors

**Error:**
```
Timeout waiting for locator
```

**Causes & Solutions:**
1. **Amazon's UI changed** - Selectors may be outdated
2. **Page load incomplete** - Increase wait times
3. **Dynamic content** - Use explicit waits

**Debug Steps:**
```bash
# Use debug mode
npm run test:debug

# Use headed mode to see what's happening
npm run test:headed

# Check element selectors in browser inspector
```

**Fix selectors in `tests/helpers/amazonHelper.js`:**
```javascript
// Open Amazon.com in browser
// Right-click element → Inspect
// Find correct selector
// Update in amazonHelper.js
```

### Cart count not updating

**Error:**
```
Cart Count: 0 (expected > 0)
```

**Causes:**
1. Product not actually added
2. Cart element selector changed
3. Amazon session issue

**Solution:**
```bash
# Run in headed mode to see progress
npm run test:headed

# Check browser console for errors
npm run test:debug
```

### LambdaTest authentication fails

**Error:**
```
401 Unauthorized
Invalid credentials
```

**Solution:**
1. Verify `.env` file exists and is NOT in git
2. Check credentials in LambdaTest dashboard
3. Ensure no extra whitespace in `.env`

```bash
# Verify .env file
cat .env

# Should look like:
# LAMBDATEST_USERNAME=ryanfds2006
# LAMBDATEST_ACCESS_KEY=LT_1rhUH5CUAXBBdngT0dp2ny519e0GxSgjtpE9lNcGE6utJg7
```

---

## Amazon-Specific Issues

### Amazon detects bot

**Error:**
```
Page blocked by Amazon
403 Forbidden
```

**Causes:**
- Too many requests in short time
- Missing browser headers
- Detected as automation

**Solutions:**
1. **Add delays:**
   ```javascript
   await page.waitForTimeout(2000); // Add 2s delay
   ```

2. **Use stealth options:**
   ```javascript
   const context = await browser.newContext();
   // Playwright includes stealth by default
   ```

3. **Space out test runs:**
   - Don't run tests more than once per hour
   - Use different IPs for different tests

4. **Check robots.txt:**
   ```bash
   # Amazon's policies
   curl https://amazon.com/robots.txt
   ```

### Prices not displaying

**Error:**
```
Product Price: undefined
```

**Causes:**
1. Amazon's HTML structure changed
2. Price element uses different selector
3. Dynamic content not loaded

**Debug:**
```bash
# Run in headed mode
npm run test:headed

# Run in debug mode to step through
npm run test:debug

# Check element in browser inspector
```

**Update selector:**
```javascript
// In amazonHelper.js - getFirstProduct()

// Try different selectors:
let price = await firstProduct.locator('[data-a-price-whole]').first().textContent();
// OR
price = await firstProduct.locator('.a-price-whole').first().textContent();
// OR
price = await firstProduct.locator('span.a-price').first().textContent();
```

---

## Parallel Execution Issues

### Tests interfere with each other

**Problem:**
- Test 1 adds to cart
- Test 2 can't add (cart might be full)

**Solution:**
```javascript
// Each test uses isolated browser context
const context = await browser.newContext();
// Cookies/storage are separate per test
```

### Workers not utilizing parallelism

**Error:**
```
Tests running sequentially despite workers=2
```

**Check:**
```bash
# Verify parallelism in config
grep "workers:" playwright.config.js

# Should show: workers: 2 (or higher)

# Run with explicit worker count
npx playwright test --workers=2
```

---

## LambdaTest Issues

### Test doesn't appear in LambdaTest dashboard

**Causes:**
1. Credentials invalid
2. Network error during upload
3. Test script has errors

**Solution:**
```bash
# Check environment variables
echo $LAMBDATEST_USERNAME
echo $LAMBDATEST_ACCESS_KEY

# Run with verbose logging
node --inspect tests/lambdatest-runner.js

# Check LambdaTest dashboard: 
# https://app.lambdatest.com/automated/builds
```

### Connection timeout to LambdaTest

**Error:**
```
Connection timeout to wss://cdp.lambdatest.com
```

**Causes:**
1. Network blocked by firewall
2. LambdaTest service down
3. Invalid endpoint

**Solution:**
```bash
# Test connectivity
curl https://www.lambdatest.com

# Check firewall/VPN
# Wait a few minutes and retry
```

---

## GitHub Actions Issues

### Tests fail on GitHub but pass locally

**Causes:**
1. Different environment
2. Missing dependencies
3. Node version mismatch

**Solution:**
```yaml
# In .github/workflows/test.yml
- name: Debug environment
  run: |
    node --version
    npm --version
    npx playwright --version
```

### Artifacts not uploading

**Error:**
```
Failed to upload artifacts
```

**Solution:**
```bash
# Ensure paths exist
ls html-report/
ls test-results.json

# Check workflow syntax
npx -y actionlint .github/workflows/test.yml
```

---

## Debugging Techniques

### 1. Debug Mode

```bash
npm run test:debug

# In the debugger:
# 'C' = Continue
# 'S' = Step
# 'O' = Step over
# 'Out' = Step out
```

### 2. Headed Mode (See Browser)

```bash
npm run test:headed
```

### 3. Verbose Logging

```javascript
// Add in test file
page.on('console', msg => console.log('PAGE LOG:', msg.text()));

// Or enable in playwright.config.js
launchOptions: {
  logger: {
    isEnabled: (name, severity) => true,
    log: (name, severity, message, args) => console.log(`${name} ${message}`)
  }
}
```

### 4. Take Screenshots

```javascript
await page.screenshot({ path: 'debug.png' });
```

### 5. Trace Recording

```bash
npm run test:local
# Traces saved automatically on failure
# Check: test-results/
```

### 6. Browser Inspector

```bash
PLAYWRIGHT_INSPECTOR_PORT=3000 npx playwright test
# Then visit http://localhost:3000
```

---

## Performance Issues

### Tests running slow

**Solutions:**
1. **Check network:**
   ```javascript
   await page.waitForLoadState('networkidle'); // Slower
   await page.waitForLoadState('domcontentloaded'); // Faster
   ```

2. **Reduce timeouts:**
   ```javascript
   // In helpers
   await searchBox.waitFor({ state: 'visible', timeout: 5000 });
   ```

3. **Use headless mode:**
   ```bash
   npm run test:parallel  # Headless is default
   ```

4. **Increase workers:**
   ```javascript
   // In playwright.config.js
   workers: 4  // Increase from 2
   ```

### High memory usage

**Solutions:**
```bash
# Monitor usage
npm run test:parallel

# If memory spikes:
# - Reduce worker count
# - Close other apps
# - Increase system RAM
```

---

## Reporting Issues

When reporting a bug:

1. **Collect information:**
   ```bash
   node --version
   npm --version
   npx playwright --version
   uname -a  # OS info
   ```

2. **Enable verbose logging:**
   ```bash
   npm run test:local -- --reporter=list
   ```

3. **Capture error:**
   ```bash
   npm run test:local 2>&1 | tee error-log.txt
   ```

4. **Create GitHub issue** with:
   - Error message (full stack trace)
   - Steps to reproduce
   - Environment info (Node version, OS)
   - Screenshots/video if applicable

---

## Quick Reference

| Issue | Command to Try |
|-------|---|
| Module not found | `npm install` |
| Browser not found | `npx playwright install` |
| Tests timeout | `npm run test:headed` |
| Debug test | `npm run test:debug` |
| See console output | `npm run test:headed` |
| Check selectors | `npm run test:debug` |
| LambdaTest fail | Check `.env` file |

---

## Resources

- **Playwright Docs:** https://playwright.dev/docs/troubleshooting
- **LambdaTest Support:** https://www.lambdatest.com/support/
- **Node.js Help:** https://nodejs.org/
- **GitHub Issues:** https://github.com/ryanfer123/amazon-test-automation/issues

---

**Still stuck?** Open an issue on GitHub with details from above!

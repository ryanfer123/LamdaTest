# Deployment Guide: Push to GitHub

Your Amazon Test Automation project is ready! Follow these steps to push it to GitHub.

## Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click **New Repository**
3. Repository name: `amazon-test-automation`
4. Description: "Automated test cases for Amazon.com using Playwright with parallel execution and LambdaTest Cloud integration"
5. **Public** (so others can see it)
6. ✅ **Do NOT** initialize with README (we have one!)
7. Click **Create repository**

## Step 2: Add Remote and Push

Run these commands in your project directory:

```bash
# Add GitHub as remote
git remote add origin https://github.com/ryanfer123/amazon-test-automation.git

# Verify remote
git remote -v

# Push to GitHub
git branch -M main
git push -u origin main
```

Expected output:
```
Counting objects: 15, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (12/12), done.
Writing objects: 100% (15/15)
...
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

## Step 3: Verify on GitHub

1. Go to: https://github.com/ryanfer123/amazon-test-automation
2. Verify all files are there
3. Check that `.env` is NOT visible (should be in .gitignore)
4. Check that `node_modules` is NOT visible

## Step 4: Setup GitHub Secrets (for LambdaTest in CI/CD)

1. Go to repository → **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add:
   - **Name:** `LAMBDATEST_USERNAME`
   - **Value:** `ryanfds2006`
4. Click **Add secret**
5. Repeat for:
   - **Name:** `LAMBDATEST_ACCESS_KEY`
   - **Value:** `LT_1rhUH5CUAXBBdngT0dp2ny519e0GxSgjtpE9lNcGE6utJg7`

This allows GitHub Actions to run tests on LambdaTest safely!

## Step 5: Enable GitHub Actions

1. Go to repository → **Actions** tab
2. Workflows should auto-run on push
3. Click workflow to see results

## Step 6: Add Repository Badge (Optional)

Add this to the top of README.md to show test status:

```markdown
[![Test Status](https://github.com/ryanfer123/amazon-test-automation/workflows/Amazon%20Test%20Automation/badge.svg)](https://github.com/ryanfer123/amazon-test-automation/actions)
```

## What's in Your Repository

```
amazon-test-automation/
├── 📄 README.md                           # Main documentation
├── 📄 QUICK_START.md                      # 5-minute setup guide
├── 📄 TROUBLESHOOTING.md                  # Problem solving
├── 📄 DEPLOYMENT.md                       # This file
├── 📄 package.json                        # Dependencies
├── 📄 playwright.config.js                # Playwright settings
├── 📄 .env.example                        # Template (no secrets)
├── 📄 .gitignore                          # Ignore rules
├── 📁 .github/
│   └── workflows/
│       └── test.yml                       # GitHub Actions CI/CD
├── 📁 tests/
│   ├── test1.spec.js                      # iPhone test
│   ├── test2.spec.js                      # Galaxy test
│   ├── lambdatest-runner.js              # Cloud execution
│   └── helpers/
│       └── amazonHelper.js               # Shared utilities
└── 📁 node_modules/                       # Dependencies (not in git)
```

## Next Steps

### 1. Share the Repository
```
Your repo is now public at:
https://github.com/ryanfer123/amazon-test-automation
```

### 2. Add Collaborators (Optional)
- Go to **Settings** → **Collaborators**
- Add GitHub usernames to allow others to contribute

### 3. Enable Branch Protection (Optional)
- Go to **Settings** → **Branches**
- Add rule for `main` branch
- Require pull request reviews before merging

### 4. Setup CI/CD Notifications (Optional)
- Go to **Settings** → **Notifications**
- Enable email alerts for workflow failures

## Verify Everything Works

Test your GitHub setup:

```bash
# Make a small change
echo "# Updated" >> README.md

# Push to GitHub
git add README.md
git commit -m "Test commit"
git push

# Check GitHub Actions
# Go to Actions tab and verify workflow runs
```

## Troubleshooting GitHub Push

### Error: Authentication failed

```bash
# Make sure you're using HTTPS, not SSH
git remote -v
# Should show: https://github.com/...
```

### Error: Remote already exists

```bash
git remote remove origin
git remote add origin https://github.com/ryanfer123/amazon-test-automation.git
```

### Files not pushing

```bash
# Check git status
git status

# Add all changes
git add .

# Commit
git commit -m "Your message"

# Push
git push origin main
```

## View Your Project

- **Repository:** https://github.com/ryanfer123/amazon-test-automation
- **Actions/CI:** https://github.com/ryanfer123/amazon-test-automation/actions
- **Test Results:** See Actions tab → workflow runs

## Summary

✅ Project created locally at `/Volumes/Seagate/LamdaTest/`
✅ Git repository initialized with 2 commits
✅ All documentation included
✅ Ready to push to GitHub
✅ GitHub Actions workflow configured
✅ LambdaTest integration ready

**Next:** Push to GitHub using the commands above!

---

Questions? See README.md or TROUBLESHOOTING.md

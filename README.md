# SauceDemo — Playwright Test Automation Framework

[![CI - tests and report deployment](https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/actions/workflows/ci.yml/badge.svg)](https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/actions/workflows/ci.yml)
[![Live test report](https://img.shields.io/badge/report-GitHub%20Pages-2563eb)](https://mariam-amtullah.github.io/saucedemo-playwright/)
![Playwright](https://img.shields.io/badge/Playwright-Test-2EAD33?logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Node%2020-F7DF1E?logo=javascript&logoColor=black)

End-to-end UI tests for the demo shop [saucedemo.com](https://www.saucedemo.com/), built with **Playwright** and the **Page Object Model**. Every push and pull request runs the suite on **GitHub Actions**, and the HTML report is published to **GitHub Pages** only when `main` is green.

📊 **Live report:** https://mariam-amtullah.github.io/saucedemo-playwright/

## Highlights

- **15 test cases** covering login, cart, sorting, product details and the full checkout journey, including **3 negative cases**
- **Page Object Model** with custom **Playwright fixtures**, so tests read like user steps and locators live in one place
- **No fixed sleeps.** Tests rely on Playwright's auto-waiting plus `expect.poll` for list re-ordering, which keeps them stable
- **Stable locators** using SauceDemo's `data-test` attributes
- **Money checked in integer cents**, so price and total assertions never hit floating-point errors
- **CI/CD quality gate**: if a test fails, the deploy job is skipped and the last good report stays online
- Screenshots and traces are kept for failed tests

## Tech stack

| Purpose | Tool |
|---|---|
| Browser automation and test runner | Playwright Test (JavaScript) |
| Design pattern | Page Object Model + fixtures |
| Application under test | SauceDemo |
| CI/CD | GitHub Actions |
| Report hosting | GitHub Pages |

## Project structure

```
saucedemo-playwright/
├── pages/                  Page objects (locators + actions)
│   ├── LoginPage.js
│   ├── InventoryPage.js    product list, product detail, header, menu
│   ├── CartPage.js
│   └── CheckoutPage.js     info form, overview totals, confirmation
├── tests/
│   ├── fixtures.js         gives tests ready page objects and a logged-in state
│   └── tc01 … tc15 *.spec.js
├── utils/
│   ├── testData.js         users, products, sample customer
│   └── price.js            "$29.99" -> 2999 cents
├── scripts/build-site.js   builds the Pages site with the tested commit ID
├── .github/workflows/ci.yml
└── playwright.config.js
```

### What a test looks like

```js
test('TC06 - valid checkout shows the order confirmation', async ({ page, loggedIn, cartPage, checkoutPage }) => {
  await loggedIn.addToCart(PRODUCTS.backpack);
  await loggedIn.openCart();
  await cartPage.checkout();

  await checkoutPage.fillInfo(CUSTOMER);
  await checkoutPage.continue();
  await checkoutPage.finish();

  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});
```

## Run it locally

Requirements: Node.js 20+ and Git.

```bash
git clone https://github.com/MARIAM-AMTULLAH/saucedemo-playwright.git
cd saucedemo-playwright
npm ci                              # exact versions from package-lock.json
npx playwright install chromium     # browser
npm test                            # full suite, headless
npm run report                      # open the HTML report
```

```bash
npx playwright test tc07            # one file
npx playwright test -g "TC10"       # by test title
npm run test:headed                 # watch in a visible browser
npm run test:ui                     # Playwright UI mode
```

## Test plan (15 cases)

Data: valid user `standard_user`, locked user `locked_out_user`, password `secret_sauce`. Sample customer: Ayesha Khan, postal code 54000.

| ID | Area | Scenario | Expected result (asserted) |
|---|---|---|---|
| TC01 | Login | Valid credentials | Inventory page opens and products are visible |
| TC02 | Login ❌ | Wrong password | Error "do not match any user", still on login page |
| TC03 | Cart | Add Backpack | Cart has exactly 1 line, correct name, quantity 1 |
| TC04 | Cart | Add then remove Backpack | Cart empty, no badge |
| TC05 | Checkout ❌ | First name left empty | "First Name is required", checkout does not advance |
| TC06 | Checkout | Full purchase journey | Confirmation "Thank you for your order!" |
| TC07 | Login ❌ | Locked-out user | "locked out" error, login form still shown |
| TC08 | Session | Logout from burger menu | Back on login form |
| TC09 | Product | Open product details | Detail page shows the same name and price as the list |
| TC10 | Sorting | Price low → high | All 6 prices in ascending order |
| TC11 | Sorting | Name Z → A | All 6 names in descending order |
| TC12 | Cart | Add two products | Badge shows 2, both products in cart |
| TC13 | Cart | Continue Shopping | Back on inventory, cart item kept |
| TC14 | Checkout | Overview totals | Item total = sum of prices; Total = item total + tax |
| TC15 | Checkout | Cancel on info page | Back in cart, item still there |

Every test runs in a **fresh browser context** (no shared cookies or cart), and `retries: 0` means a failed assertion always fails the build.

## CI/CD pipeline

```
pull request to main  ──▶  test
push to main          ──▶  test  ──▶  deploy to GitHub Pages (only if test passed)
```

- **test**: clean `ubuntu-latest` runner → `npm ci` → install Chromium → `npm test`. The HTML report and failure screenshots/traces are uploaded as artifacts for every run, passed or failed.
- **deploy**: `needs: test`. It builds a landing page showing the **tested commit ID** and publishes it with the report. If tests fail, deploy is **skipped**, so a broken build never replaces the last good report.

### Proof that the quality gate works

I pushed a deliberately wrong assertion (TC01 expecting `cart.html` after login) to check the pipeline:

| Run | Commit | Result |
|---|---|---|
| [Baseline](https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/actions/runs/48332581714) | `07d3682` | ✅ 15 passed, report deployed |
| [Pull request #1](https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/pull/1) ([run](https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/actions/runs/48334038107)) | `7fb9f8f` | ✅ tests ran, no deploy (PRs never deploy) |
| [Deliberate failure](https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/actions/runs/48334049365) | `f75ce6a` | ❌ 1 failed / 14 passed, deploy **skipped**, old report stayed online |
| [Restored](https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/actions/runs/48335663074) | `aebfb52` | ✅ 15 passed, new report deployed |

<details>
<summary>Screenshots</summary>

**Failed assertion in CI**
![Failed assertion](screenshots/02-failed-assertion.png)

**Workflow history**
![Workflow runs](screenshots/03-workflow-runs.png)

**Report site showing the tested commit**
![Site updated](screenshots/06-site-updated.png)

</details>

## Future improvements

- Run on Firefox and WebKit as well as Chromium
- Cover SauceDemo's `problem_user` and `performance_glitch_user` to catch UI bugs and slow pages
- Accessibility checks with `@axe-core/playwright`
- API-level tests for a backend project (see [DentaFlow](https://github.com/MARIAM-AMTULLAH/DentaFlow))

## Author

**Mariam Amtullah**, Software Engineering student (QA & Full Stack)
[GitHub](https://github.com/MARIAM-AMTULLAH) · [LinkedIn](https://www.linkedin.com/in/mariam-amtullah)

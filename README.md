# SauceDemo Automated Tests with a CI/CD Pipeline

Automated browser tests for the demo shop https://www.saucedemo.com/ using **Playwright**, with a **GitHub Actions** pipeline that publishes the HTML test report to **GitHub Pages** only when the `main` branch passes.

- **Repository:** https://github.com/MARIAM-AMTULLAH/saucedemo-playwright
- **Report website:** https://mariam-amtullah.github.io/saucedemo-playwright/

## Tools

| Purpose | Tool |
|---|---|
| Browser automation + test runner | Playwright Test (JavaScript) |
| Application under test | SauceDemo |
| CI/CD | GitHub Actions |
| Report website | GitHub Pages |

## Setup and run commands

Requirements: Node.js 20 or newer and Git.

```bash
git clone https://github.com/MARIAM-AMTULLAH/saucedemo-playwright.git
cd saucedemo-playwright
npm ci                              # install exact versions from package-lock.json
npx playwright install chromium     # install the browser
npm test                            # run the full suite (headless)
npm run report                      # open the HTML report
```

Run a single case:

```bash
npx playwright test tc07            # by file name
npx playwright test -g "TC10"       # by test title
npx playwright test tc03 --headed   # watch it in a visible browser
```

## Test design rules

- Each case is its own file in `tests/` and runs separately.
- Playwright creates a **fresh browser context for every test** (no shared cookies or cart).
- No fixed sleeps. Playwright auto-waits, and `expect(...)` / `expect.poll(...)` wait for observable page conditions.
- Locators use SauceDemo's `data-test` attributes (`testIdAttribute: 'data-test'` in `playwright.config.js`).
- Retries are off (`retries: 0`), so a failed assertion always fails the job.
- Failed tests keep a screenshot and a trace inside the report.

## 15-case test plan

Common data: valid user `standard_user`, locked user `locked_out_user`, password `secret_sauce`. Sample customer: Ayesha Khan, postal code 54000.

| ID | Starting state | Inputs | Steps | Expected result (asserted) |
|---|---|---|---|---|
| TC01 | Fresh browser, login page | standard_user / secret_sauce | Open login page, enter credentials, click Login | URL is inventory page, inventory container visible |
| TC02 | Fresh browser, login page | standard_user / wrong_password | Open login page, enter credentials, click Login | Error visible ("do not match any user"), login button still shown, no inventory |
| TC03 | Logged in, empty cart | Sauce Labs Backpack | Add product, click cart icon | Cart has exactly 1 line, name is Sauce Labs Backpack, quantity is 1 |
| TC04 | Logged in, empty cart | Sauce Labs Backpack | Add product, open cart, click Remove | Product name gone, 0 cart lines, no cart badge |
| TC05 | Logged in, backpack in cart | First name empty, last name Khan, postal 54000 | Cart, Checkout, fill form without first name, Continue | "First Name is required" shown, still on checkout-step-one |
| TC06 | Logged in, backpack in cart | Valid customer details | Cart, Checkout, fill form, Continue, Finish | URL checkout-complete, header "Thank you for your order!" |
| TC07 | Fresh browser, login page | locked_out_user / secret_sauce | Open login page, enter credentials, click Login | Error contains "locked out", login form still visible |
| TC08 | Logged in | standard_user | Open burger menu, click Logout | Login button and username field visible, not on inventory |
| TC09 | Logged in, inventory page | Sauce Labs Backpack | Read name and price in list, click the product name | Detail page has the same name and the same price as the list |
| TC10 | Logged in, 6 products shown | Sort = Price (low to high) | Select sort option, read all prices | All 6 prices in ascending numeric order |
| TC11 | Logged in, 6 products shown | Sort = Name (Z to A) | Select sort option, read all names | All 6 names in descending alphabetical order |
| TC12 | Logged in, empty cart | Backpack and Bike Light | Add both, open cart | Badge shows 2, both names appear in the cart |
| TC13 | Logged in, empty cart | Sauce Labs Backpack | Add, open cart, click Continue Shopping, open cart again | Inventory reopens, badge 1, Remove button shown, product still in cart |
| TC14 | Logged in, empty cart | Backpack and Bike Light, valid customer | Add both, Checkout, fill form, Continue | Item total = sum of listed prices; Total = item total + tax |
| TC15 | Logged in, backpack in cart | none | Cart, Checkout, click Cancel on customer info page | Cart page reopens with the backpack still present |

Negative cases: TC02, TC05, TC07. Complete user journey: TC06 (login, add, checkout, confirmation).

## Pipeline

File: `.github/workflows/ci.yml`

```
pull request to main  ->  test job  (no deploy)
push to main          ->  test job  ->  deploy job (only if tests passed)
```

**test job** (clean `ubuntu-latest` runner): checkout, Node 20, `npm ci`, `npx playwright install --with-deps chromium`, `npm test` (headless). A failed assertion fails the job. The HTML report and `test-results/` (screenshots, traces) are uploaded as artifacts with `if: always()`, so both passing and failing runs have a downloadable report.

**deploy job**: `needs: test` and `if: github.event_name == 'push' && github.ref == 'refs/heads/main'`. It downloads the report, runs `scripts/build-site.js` to add a landing page showing the **tested commit ID**, and deploys to GitHub Pages. If the test job fails, GitHub marks deploy as **skipped**, so the previous site stays online.

## Evidence

| Item | Link | Commit ID |
|---|---|---|
| Pull-request run ([PR #1](https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/pull/1)) | https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/actions/runs/48334038107 | `7fb9f8f` (branch `pr-demo`) |
| Baseline main run (passing) | https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/actions/runs/48332581714 | `07d36825c1b1f489104cf4e6051809447fb543e2` |
| Failed main run (deliberate bug) | https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/actions/runs/48334049365 | `f75ce6a770629e2f29b796c91584aa308874caca` |
| Restored main run (passing) | https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/actions/runs/48335663074 | `aebfb5272d97d44ee4bec6d1975df54cf3082a4b` |
| Report URL | https://mariam-amtullah.github.io/saucedemo-playwright/ | |

Screenshots in the `screenshots/` folder:

| File | Shows |
|---|---|
| `02-failed-assertion.png` | Failed run `f75ce6a`: TC01 failed, 1 failed / 14 passed, step exits with code 1 |
| `03-workflow-runs.png` | Actions history: baseline `07d3682` green, PR #1 green, deliberate failure `f75ce6a` red, restored `aebfb52` green |
| `06-site-updated.png` | Report site showing the restored commit `aebfb5272d97d44ee4bec6d1975df54cf3082a4b` |

The skipped deploy job can be seen on the failed run page: https://github.com/MARIAM-AMTULLAH/saucedemo-playwright/actions/runs/48334049365

## What failed and why the old report stayed online

In commit `f75ce6a` I changed TC01 to expect the URL to contain `cart.html` after a valid login, but the site correctly opens `inventory.html`, so the assertion failed (`Expected pattern: /cart\.html/`, `Received: .../inventory.html`) and the test job failed with 1 failed, 14 passed. Because the deploy job has `needs: test`, GitHub skipped it, so nothing new was published and the website kept showing the baseline commit `07d3682`. After restoring the assertion in commit `aebfb52`, all 15 tests passed, the deploy job ran, and the site now shows `aebfb52`.

Note: the final README-only commit uses `[skip ci]`, so it does not change the deployed site.

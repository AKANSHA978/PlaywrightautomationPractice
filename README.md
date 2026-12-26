# SauceDemo Playwright Automation

JavaScript end-to-end automation for the public SauceDemo training application. The framework uses Playwright Test, page objects, shared fixtures, deterministic regression tests, cross-browser projects, and an optional Claude planner that produces reviewable test plans.

## Requirements

- Node.js 22 or newer
- npm
- Claude API access only when generating AI plans

## Install and run

```bash
npm ci
npx playwright install
npm test
```

`npm test` runs the functional suite on Chromium, Firefox, and WebKit. Run a focused subset with:

```bash
npm run test:smoke
npm run test:unit
npx playwright test --project=chromium
```

The Playwright HTML report is written to `playwright-report/`:

```bash
npm run report
```

Screenshots, traces, and videos are retained on test failure. The Allure reporter writes raw results to `allure-results/`.

## Optional Claude Planner Agent

The planner is opt-in. It asks Claude to produce a bounded JSON plan; it does not generate or run JavaScript. Plans are checked against a strict schema and an allowlist of SauceDemo actions/products/users. Generation never executes a plan automatically. Review the saved file before running it.

Copy `.env.example` to `.env`, then set `ANTHROPIC_API_KEY` and `ANTHROPIC_MODEL` to values available to your Claude API account. Do not commit `.env` or share API keys. Generate a plan:

```bash
npm run plan:ai -- "Add a backpack to the cart, verify it, then complete checkout"
```

Review the file under `generated-plans/`, then run it:

```powershell
$env:AI_PLAN_PATH = "generated-plans\plan-<timestamp>.json"
npm run test:ai-plan
```

The executor supports only explicit page-object actions and named assertions. It rejects arbitrary selectors, JavaScript, URLs, and unknown actions. AI planning is not needed for normal tests or CI.

## Locator Healer Agent

The Healer Agent is deterministic and does not send page content to Claude. When a supported page-object selector is missing, it tries its explicitly defined alternative (such as an accessible role or placeholder) and uses it only if exactly one visible element matches. Successful healing is logged and attached to the Playwright test report. Ambiguous or missing alternatives do not heal; the original locator action runs and fails normally. The agent never edits source files or hides action failures.

The initial supported actions cover login, inventory navigation/sorting, and checkout form controls. Add alternatives deliberately in the relevant page object when expanding coverage.

## Test coverage

- Login success, locked-out and invalid users, and required-field errors
- Inventory contents, product details, all four sort orders, and add/remove behavior
- Cart contents, count badge, removal, empty state, and continue-shopping navigation
- Checkout required fields, cancel behavior, order summary/tax/total, order completion, and return to products
- Cross-browser execution on Chromium, Firefox, and WebKit

SauceDemo is a public demo site. Keep tests independent and avoid running them against production systems.

## Project layout

```text
agents/       Claude planner, deterministic locator healer, and agent tests
fixtures/     Shared Playwright fixtures and authenticated-user setup
pages/        Page objects
testData/     Demo users, products, and checkout data
tests/        Deterministic functional regression tests
utils/        Shared test utilities
.github/      GitHub Actions workflow
```

## Jenkins

The repository includes a cross-platform `Jenkinsfile`. It uses `bat` on Windows agents and `sh` on Linux agents, installs Chromium, runs planner schema tests and the Chromium regression suite, publishes both suites as Jenkins JUnit results, and archives the Playwright HTML report, Allure results, and test output. Planner test results are kept separate from Playwright's cleaned output directory. Jenkins takes the SauceDemo URL from `playwright.config.js` (`BASE_URL` can still be supplied externally to override it). Firefox and WebKit remain available in the Playwright configuration for compatible agents.

Jenkins prerequisites:

- A Windows or Linux Jenkins agent with Node.js 22+, npm, Git, and the Playwright-supported browser dependencies for Chromium
- Jenkins Pipeline and JUnit plugins
- Network access to GitHub, npm, and SauceDemo

Create a **Pipeline** job in Jenkins:

1. Select **Pipeline script from SCM** and choose **Git**.
2. Set the repository URL to `https://github.com/AKANSHA978/PlaywrightautomationPractice.git`.
3. Use branch specifier `*/main`.
4. Set script path to `Jenkinsfile`, then save and run **Build Now**.

The repository is public, so checkout does not require a GitHub credential. Do not put GitHub or Claude tokens in the Jenkinsfile. Jenkins displays test counts, failures, and historical trends through the JUnit results; the archived `playwright-report/` contains the interactive Playwright report, and `allure-results/` contains raw Allure data.

## GitHub Actions

GitHub Actions runs unit tests and the browser suite on Chromium, Firefox, and WebKit for pushes and pull requests. HTML reports, Allure results, traces, screenshots, and videos are uploaded as workflow artifacts. CI does not need a Claude API secret.

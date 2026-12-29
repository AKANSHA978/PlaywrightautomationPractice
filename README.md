# Playwright Automation Practice

A JavaScript-based end-to-end test automation framework built using **Playwright Test**. This repository demonstrates practical automation concepts, reusable Page Object Model (POM) architecture, test organization, environment configuration, and CI/CD integration.

## Tech Stack

- **Language:** JavaScript
- **Automation Tool:** Playwright
- **Test Runner:** Playwright Test
- **Design Pattern:** Page Object Model (POM)
- **Test Organization:** Fixtures and reusable utilities
- **Test Data:** Centralized test data management
- **Environment Management:** dotenv
- **Reporting:** Playwright HTML Report and Allure
- **CI/CD:** Jenkins
- **Version Control:** Git and GitHub

## Project Structure

```text
PlaywrightautomationPractice/
│
├── agents/
│
├── fixtures/
│   └── Custom test fixtures
│
├── pages/
│   └── Page Object Model classes
│
├── testData/
│   └── Centralized test data
│
├── tests/
│   └── Automated test specifications
│
├── utils/
│   └── Reusable helper methods
│
├── .env.example
├── .gitignore
├── Jenkinsfile
├── playwright.config.js
├── playwright.ai.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Framework Features

- Page Object Model for maintainable and reusable code.
- Custom fixtures for sharing test setup and dependencies.
- Reusable helper methods and utilities.
- Centralized test data management.
- Environment variable configuration using dotenv.
- Cross-browser testing support.
- Parallel test execution.
- Automatic screenshots, videos, and traces on test failures.
- Playwright HTML reporting.
- Allure reporting integration.
- Jenkins pipeline integration.
- Optional AI-assisted test planning.

## Prerequisites

- Node.js 22 or newer
- npm
- Git
- Jenkins (optional, for CI/CD execution)
- Claude API access (only for AI-assisted planning, if configured)

## Installation

Clone the repository:

```bash
git clone https://github.com/AKANSHA978/PlaywrightautomationPractice.git
```

Navigate to the project:

```bash
cd PlaywrightautomationPractice
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Configuration

Create a `.env` file in the project root using `.env.example` as a reference.

Add the required environment variables according to your local configuration.

**Important:** Never commit your actual `.env` file or API secrets to GitHub.

## Running Tests

Run the complete test suite:

```bash
npm test
```

Run smoke tests:

```bash
npm run test:smoke
```

Run unit tests:

```bash
npm run test:unit
```

Run tests on Chromium:

```bash
npx playwright test --project=chromium
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

## Test Reporting

### Playwright HTML Report

Generate and view the HTML report:

```bash
npm run report
```

### Allure Report

Allure raw results are generated in:

```text
allure-results/
```

Use the configured Allure commands to generate and open the report.

## CI/CD Integration

This project includes a `Jenkinsfile` for Jenkins pipeline integration.

The pipeline can be configured to:

- Install project dependencies.
- Install required Playwright browsers.
- Execute automated test cases.
- Generate test reports.
- Publish test execution results.

## Learning Objectives

This repository is also a hands-on learning project covering:

1. JavaScript fundamentals for automation.
2. Playwright locators and browser interactions.
3. Assertions and synchronization.
4. Page Object Model implementation.
5. Fixtures and reusable test components.
6. Environment variables and configuration management.
7. API testing fundamentals.
8. Test reporting with Playwright and Allure.
9. Jenkins and CI/CD automation.
10. Cross-browser and parallel execution.

## Author

**Akansha Bidua**

GitHub: [AKANSHA978](https://github.com/AKANSHA978)

---

*This repository is continuously evolving as I practice and implement real-world Playwright automation framework concepts.*

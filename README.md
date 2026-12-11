# Practice Software Testing | QA Automation Capstone

A Playwright and TypeScript automation suite for testing the [Practice Software Testing](https://practicesoftwaretesting.com) web application and REST API.

Developed as part of the Tana QA Bootcamp Capstone, this project focuses on risk-based testing, maintainable automation, API validation, defect documentation, and reliable CI/CD execution.

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm
- Git

### Installation

Clone the repository and navigate to the project directory:

```bash
git clone https://github.com/TristanBrian/qa-bootcamp-capstone-brian
cd qa-bootcamp-capstone-brian
```

Install dependencies:

```bash
npm ci
```

### Environment Configuration

Create a local `.env` file in the project root:

```bash
echo "TOOLSHOP_URL=https://practicesoftwaretesting.com" > .env
echo "TOOLSHOP_API_URL=https://api.practicesoftwaretesting.com" >> .env
```

The `.env` file is excluded from version control to prevent committing local configuration.

### Running the Tests

Run the complete Playwright test suite:

```bash
npx playwright test
```

Run tests with the interactive UI:

```bash
npx playwright test --ui
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

View the HTML report:

```bash
npx playwright show-report
```

### Expected Test Run Output

A successful local run produces output similar to the following:

![Expected test run output](docs/Expected_Run.png)

The screenshot below shows a clean run from a fresh clone:

![Fresh clone run](docs/Fresh_Clone_Run.png)

## Architecture and Design Decisions

The project follows established automation engineering practices to improve maintainability, readability, and test reliability.

- **Page Object Model (POM):** UI interactions are encapsulated in `pages/SearchPage.ts`, separating page-specific logic from test scenarios.
- **Resilient Locators:** Tests prioritize accessible, user-facing locators such as `getByRole()` and `getByPlaceholder()` over brittle CSS selectors.
- **Playwright Auto-Waiting:** Assertions use Playwright's built-in waiting and retry mechanisms instead of fixed delays, reducing timing-related test failures.
- **Test Isolation:** Scenarios are designed to execute independently and avoid unintended dependencies between tests.
- **Environment-Aware Execution:** CI-specific network restrictions are handled without compromising local testing against the live API.

## Test Coverage

### UI Automation

| Scenario | Coverage |
|---|---|
| S-01 | Search results return products matching the exact search term. |
| S-17 | Product cards display the required information: name, price, image, and category. |

### API Automation

| Scenario | Coverage |
|---|---|
| S-02 | Exact product search. |
| S-03 | Partial-word and case-insensitive search variations. |
| S-04 | Empty search results and no-match handling. |
| S-05 | Combined category and price filtering. |
| S-06 | Price filter boundary validation. |
| S-11 | Minimum price boundary validation. |
| S-12 | Maximum price boundary validation. |
| S-13 | Invalid price input handling. |
| S-14 | Reversed price range validation. |
| S-15 | Additional price filtering and boundary checks. |
| S-18 | Special-character search handling. |

### Manual Testing

- **S-08:** Verified whether applied filter states persist when navigating to the second page of search results.

![S-08 manual test pass](docs/manual-pass.png)

## Test Scope and Exclusions

Testing prioritizes product search, filtering, API responses, and product information rendering.

### Deferred Scenarios

| Scenario | Reason for Deferral |
|---|---|
| S-07: UI network error states | Deferred due to the complexity and potential instability of network mocking. |
| S-09: Browser back-button SPA routing | Deferred pending further investigation of browser history and client-side routing behaviour. |
| S-10: Global sorting | Deferred because existing API filtering defects affect reliable multi-page sorting verification. |
| S-16: Multi-category filtering | Deferred pending clarification of the expected AND/OR filtering behaviour. |

### Out of Scope

The following areas were excluded from this capstone:

- Checkout and payment workflows.
- Shopping cart functionality.
- Authentication and authorization.
- Performance and load testing.
- Cross-browser compatibility testing.
- Accessibility auditing.

These exclusions reflect the agreed testing scope rather than confirmed absence of defects.

## Known Defects

### DEF-01: API Does Not Enforce Price Boundaries

**Description:** The product API does not consistently enforce requested minimum and maximum price boundaries.

**Reproduction:** Submit a request with a price range, for example:

```text
between=10,50
```

**Actual Behaviour:** The response may contain products with prices outside the requested range, including negative values.

**Expected Behaviour:** All returned products should have prices within the specified inclusive boundaries.

**Impact:** Price-filtering scenarios S-05 and S-13 are affected.

![Filter bug — API returning out-of-bounds price](docs/filter-bug.png)

**Test Management:** Playwright's `test.fail()` annotation is used conditionally through `test.fail(!process.env.CI)` to document the known failure during local execution. The defect is tracked separately so that the test can be updated when the underlying issue is resolved.

See [docs/defects.md](docs/defects.md) for detailed reproduction steps and supporting evidence.

## CI/CD and Network Resilience

The live API is protected by a Web Application Firewall (WAF), which can reject requests originating from GitHub Actions infrastructure with `403 Forbidden` responses.

To maintain reliable CI execution:

- Local execution targets the live API.
- CI execution uses Playwright network interception through `page.route()` where required.
- Mocked responses are restricted to CI execution using `process.env.CI`.
- Tests remain executable rather than being globally skipped because of infrastructure restrictions.

This approach separates application behaviour testing from external network availability while preserving local access to the live service.

## Project Structure

```text
.
├── docs/
│   ├── defects.md
│   └── test-plan.md
├── pages/
│   └── SearchPage.ts
├── tests/
│   ├── api/
│   └── ui/
├── .github/
│   └── workflows/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.ts
```


## Technologies Used

- **Language:** TypeScript
- **Automation Framework:** Playwright
- **Runtime:** Node.js
- **Testing Approach:** UI automation, API testing, and manual testing
- **Design Pattern:** Page Object Model
- **CI/CD:** GitHub Actions
- **Version Control:** Git and GitHub

## Project Objectives

This capstone demonstrates practical application of:

1. Risk-based test planning and scenario prioritization.
2. UI automation using Playwright and TypeScript.
3. REST API testing and response validation.
4. Boundary-value analysis and negative testing.
5. Defect identification, reproduction, and documentation.
6. Test maintainability through reusable automation patterns.
7. CI/CD integration and handling of external infrastructure constraints.

---

**Project:** Tana QA Bootcamp Capstone  
**Focus:** Software Quality Assurance and Test Automation  
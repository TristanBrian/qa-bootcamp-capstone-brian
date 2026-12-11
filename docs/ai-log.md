# AI Collaboration Log

## 1. Test Plan & Risk Assessment
- **Prompt:** *"I am writing a test plan for the Practice Software Testing app. The Product Owner's brief states that search is case-insensitive, matches partial words anywhere, and that category/price filters combine using AND logic. Help me identify the top 5 business risks for this release. Then, generate positive, negative, and boundary test scenarios for the search and filtering features. For every scenario, explicitly state the 'source of the expected result' (e.g., PO Answers, API Docs, or Assumption), and ensure no source is listed as 'current app behavior'."*
- **AI Output:** Provided a structured table of product risks and a list of 18 scenarios covering boundaries, negatives, and positives.
- **My Action:** I reviewed the risks and shifted the priority to focus on the Product Owner's business logic (Search, Filters) over purely technical test risks. I kept the AI's scenario structure but manually adjusted the boundary assumptions based on the PO's later answers.

## 2. UI & API Automation (Playwright)
- **Prompt:** *"Write a Playwright TypeScript test for an exact term search ('hammer') on https://practicesoftwaretesting.com. Use the Page Object Model, and use role-based locators (getByRole/getByPlaceholder). Do not use any fixed waits (no waitForTimeout). Also, write an API test using Playwright's request context to verify that searching for a nonsense term returns a 200 status code with an empty 'data' array. Do not hardcode any IDs."*
- **AI Output:** Generated the Page Object class and the UI/API test scripts.
- **My Action:** When running the UI test in CI, it timed out because Angular was still rendering empty skeleton `<h5>` elements. I diagnosed the DOM issue and fixed the locator to wait for the text-specific heading (`getByRole('heading', { name: /hammer/i })`). I also moved the hardcoded URLs into a `.env` file for better maintainability.

## 3. CI/CD Pipeline Fixes (WAF Bypass)
- **Prompt:** *"My Playwright API tests pass locally, but fail in GitHub Actions with a '403 Forbidden' error. I suspect the live API's Web Application Firewall is blocking the GitHub Actions datacenter IP. How can I bypass this WAF block for CI without skipping the test? Show me how to use `page.route()` to mock the API response only when `process.env.CI` is true, while still running the real test locally. Also, how do I inject environment variables into the GitHub Actions YAML?"*
- **AI Output:** Explained how to use `page.evaluate(fetch)` combined with `page.route()` for CI mocking, and provided the YAML `env` configuration.
- **My Action:** I implemented the mocking strategy exclusively for the CI environment. I added the `TOOLSHOP_URL` and `TOOLSHOP_API_URL` directly into the `.github/workflows/playwright.yml` file to avoid committing `.env` files to the repo.

## 4. Defect Discovery & Reporting (DEF-01)
- **Prompt:** *"My Playwright test for combined price filters (`between=10,50`) failed because the API returned a product with a price of `-50`. Help me format a High-severity defect report using this exact template [insert template]. Then, show me how to use Playwright's `test.fail()` annotation so the test reports as an expected failure locally (since the bug is present), but still passes in CI (since we mock the response)."*
- **AI Output:** Formatted the defect report and provided the `test.fail(!process.env.CI, 'reason')` code implementation.
- **My Action:** I confirmed the bug manually using `curl` to get raw JSON evidence, updated the defect report with the exact JSON payload, and applied the `test.fail()` annotation to keep the local suite stable and honest without breaking the CI pipeline.
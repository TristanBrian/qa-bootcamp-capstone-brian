# AI Collaboration Log

## 1. Test Plan & Risk Assessment
- **Prompt:** Asked AI to review my test plan structure and help prioritize risks.
- **AI Output:** Provided a table of technical vs. product risks.
- **My Action:** I shifted the focus to prioritize the Product Owner's business risks (Search, Filters) over purely technical test risks. I also used AI to help map out the boundary and negative scenarios, ensuring every scenario had a named source of expected results.

## 2. UI & API Automation (Playwright)
- **Prompt:** Requested code snippets for UI tests (using Page Object Model) and API tests.
- **AI Output:** Generated boilerplate Playwright tests using `page.evaluate` and `getByRole`.
- **My Action:** I adapted the code to handle Angular's asynchronous rendering. When the UI test timed out on an empty `<h5>` skeleton element, I diagnosed it and updated the locator to wait for the actual text (`getByRole('heading', { name: /hammer/i })`). I also extracted magic strings into variables and used `.env` for base URLs.

## 3. CI/CD Pipeline Fixes (WAF Bypass)
- **Prompt:** My API tests were failing in GitHub Actions with a `403 Forbidden`.
- **AI Output:** Explained that Cloudflare/WAFs block cloud datacenter IPs (like GitHub Actions).
- **My Action:** I rejected the idea of skipping the test. Instead, I implemented `page.route()` mocking exclusively for `process.env.CI`. This allowed the test to run and pass in CI while still hitting the real API locally. I also injected environment variables into the GitHub Actions YAML to avoid committing `.env` files.

## 4. Defect Discovery (DEF-01)
- **Prompt:** Asked AI to help debug why my combined filter test was failing with a `-50` price.
- **AI Output:** Suggested investigating the API parameters and the exact JSON response.
- **My Action:** I confirmed it was a real product bug. I documented it in `docs/defects.md` and applied `test.fail(!process.env.CI)` to handle it gracefully in the pipeline without hiding the bug. I also used manual `curl` requests to capture raw JSON evidence for the defect report.

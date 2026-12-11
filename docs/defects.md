# Defect Log

## Defect: API ignores price boundaries and returns out-of-bounds prices
- **Where:** `GET /products` endpoint (specifically when using the `between` parameter).
- **Environment:** Live API (`api.practicesoftwaretesting.com`), tested via automated Playwright suite on 2026-12-10.
- **Steps to repeat:** 
  1. Send a GET request to `/products?between=10,50`.
  2. Inspect the `price` field of the returned products in the JSON response.
- **Expected:** All returned products must have a price between 10 and 50 inclusive. (Source: Product Owner Answers - confirmed both ends of the price range are inclusive).
- **Actual:** The API returns products with prices completely outside the requested bounds (e.g., it returned a product with a price of `-50`).
- **Evidence:** Automated tests `S-05` and `S-13` fail locally on the price boundary assertion with the error: `Expected: >= 10, Received: -50`.
  
  ![Playwright test failure showing -50 price](filter-bug.png)

- **Severity:** High. (Reason: Filtering is a core feature, and returning invalid/negative prices breaks the user's trust and could lead to unexpected cart behavior).
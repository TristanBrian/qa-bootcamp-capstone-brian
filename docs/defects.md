# Defect Log

## Defect: API ignores price boundaries and returns the full catalogue
- **Where:** `GET /products` endpoint (specifically when using the `between` parameter).
- **Environment:** Live API (`api.practicesoftwaretesting.com`), verified via automated Playwright tests and manual API requests on 2026-12-10.
- **Steps to repeat:** 
  1. Send a GET request to `/products?between=10,50`. (Quick terminal test: `curl -s "https://api.practicesoftwaretesting.com/products?between=10,50"`)
  2. Inspect the `price` field and the `total` field of the returned JSON response.
- **Expected:** All returned products must have a price between 10 and 50 inclusive. (Source: Product Owner Answers - confirmed both ends of the price range are inclusive). The API should return a filtered subset of products, not the full catalogue.
- **Actual:** The API ignores the `between` parameter entirely and returns the default paginated catalogue. For example, the response includes "Slip Joint Pliers" with a price of `9.17` (which is below the 10 minimum bound), and the metadata shows `"total": 50`, indicating no filtering occurred.
- **Evidence:** 
  - **Manual Proof:** The `curl` request above returns JSON containing `{"name":"Slip Joint Pliers", "price":9.17}` and ends with `{"total":50}`. 
  - **Automated Proof:** Playwright tests `S-05` and `S-13` fail locally on the price boundary assertion with the error: `Expected: >= 10, Received: -50`.
  - **Screenshot:**
  
  ![Playwright test failure showing invalid price](filter-bug.png)

- **Severity:** High. (Reason: Filtering is a core feature. Returning the entire catalogue when a price filter is applied breaks the user's trust and makes the UI filter functionality useless. Furthermore, returning invalid/negative prices could lead to financial exploits or cart calculation crashes).
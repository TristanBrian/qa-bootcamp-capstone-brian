# Defect Log

## Defect: API ignores price boundaries and returns the full catalogue
- **Where:** `GET /products` endpoint (specifically when using the `between` parameter).
- **Environment:** Live API (`api.practicesoftwaretesting.com`), verified via automated Playwright tests and manual API requests on 2026-12-10.
- **Steps to repeat:** 
  1. Send a GET request to `/products?between=10,50`. (Quick terminal test: `curl -s "https://api.practicesoftwaretesting.com/products?between=10,50"`)
  2. Inspect the `price` field and the `total` field of the returned JSON response.
- **Expected:** All returned products must have a price between 10 and 50 inclusive. (Source: Product Owner Answers - confirmed both ends of the price range are inclusive). The API should return a filtered subset of products, not the full catalogue.
- **Actual:** The API ignores the `between` parameter entirely and returns the default paginated catalogue. For example, a live manual request for prices between $10 and $50 returned "Slip Joint Pliers" priced at **$9.17** (below the minimum bound). Furthermore, the API returns `"total": 50`, indicating it is returning the entire catalogue without applying any filter.
- **Evidence:** 
  - **Manual Proof (Terminal):** Running `curl -s "https://api.practicesoftwaretesting.com/products?between=10,50" | grep -o '"price":[^,]*'` returns out-of-bounds prices, including `"price":9.17`.
  - **Automated Proof (Playwright):** Tests `S-05` and `S-13` fail locally on the price boundary assertion. During automated execution, the API returned even more severe out-of-bounds values (e.g., `Expected: >= 10, Received: -50`).
  - **Screenshot:**
  
  ![Playwright test failure showing invalid price](Filter.png)

- **Severity:** High. (Reason: Filtering is a core feature. Returning the entire catalogue when a price filter is applied breaks the user's trust and makes the UI filter functionality useless. Furthermore, returning invalid/negative prices could lead to financial exploits or cart calculation crashes if the frontend blindly trusts the API).
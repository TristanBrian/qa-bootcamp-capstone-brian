# Defect Log

## DEF-01: Combined price filters return invalid out-of-bounds prices
- **Risk:** R2 (Combined filters widen results)
- **Severity:** High
- **Scenario:** S-05 (Combined valid filters)
- **Steps to reproduce:** 
  1. Send GET request to `/products?by_category=<valid_id>&between=10,50`
- **Expected result:** All returned products have a price between 10 and 50 inclusive.
- **Actual result:** API returned a product with a price of `-50`.
- **Evidence:** Test S-05 fails on the price boundary assertion (`Expected >= 10, Received: -50`).

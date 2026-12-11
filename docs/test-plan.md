# Test Plan — Practice Software Testing API & UI (Capstone)

**Author:** Brian Kioko
**Draft date:** 09/12/2026
**Status:** Final — Automation & Manual Execution Complete
**Environment under test:** https://api.practicesoftwaretesting.com (API) & Practice Software Testing Web App (UI)
**Framework:** Playwright (TypeScript)

---

## 1. Scope

Features and behaviours covered in this plan, ranked by risk:

- **Search:** Test broad, partial, and case-varied search terms to ensure returned products satisfy matching rules.
- **Combined Filtering:** Apply category and price filters together to verify every returned product satisfies both selected conditions.
- **Error States:** Verify API failures appear as distinct error messages rather than silent "empty results" (e.g., "0 items found").
- **Filter State:** Apply filters, navigate between pages, and use browser back navigation to ensure filter state is retained.
- **Sorting:** Verify sorting by name and price works globally across multiple pages (ascending and descending).
- **Price Boundaries:** Test products exactly at, below, and above the min/max price boundaries.
- **Invalid Inputs:** Test reversed price ranges (min > max), negative values, and non-numeric inputs.
- **Multiple Categories:** Select two categories and verify results follow agreed combination logic (AND/OR).
- **Product Cards:** Verify cards display the required name, price, image, and category fields.

---

## 2. Exclusions

| Excluded area | Reason for exclusion | Treatment / limitation |
|---|---|---|
| R9: Sorting tie-break stability | Low likelihood and low impact compared with incorrect overall sorting. | Identical-value ordering will not be independently verified. |
| R10: Search performance under load | Performance testing is outside the agreed scope and there is no confirmed baseline. | No load testing or response-time acceptance threshold will be applied. |
| Checkout, cart and payment | Outside the product owner's stated scope for this release. | No functional or integration testing. |
| Login, administration, invoices, brands and users | Not included in the search and filtering changes under review. | Excluded from this test cycle. |
| Non-search pages and marketing content | Not directly affected by the functionality being evaluated. | No regression coverage planned for these pages. |
| Cross-browser and mobile layout | Limited testing window and Chromium-only Playwright configuration. | Browser and device coverage will be documented as a limitation. |
| Accessibility audit | Not included in the current release brief. | No formal accessibility assessment planned. |
| R12: Release build vs. live environment | Release candidate is not currently available for direct comparison. | Release recommendation will be conditional on confirming the evaluated build matches the release. |

---

## 3. Assumptions

| ID | Area | Provisional assumption | Status | Question / action |
|---|---|---|---|---|
| A01 | Search matching | Search supports partial-word matching. | Confirmed by PO | Answered: matches anywhere in the name. |
| A02 | Search fields | Search matches product names only. | Pending confirmation | Does search include descriptions or other fields? |
| A03 | Search failure | An API failure must be distinguishable from a successful search with no results. | Confirmed by PO | Answered: Must show a clear message, never a blank page. |
| A04 | Price boundaries | Minimum and maximum price values are inclusive. | Confirmed by PO | Answered: Both ends are included. |
| A05 | Multiple categories | Selecting multiple categories combines them using OR logic. | Pending confirmation | Should a product match either selected category or all? |
| A06 | Combined filters | Category and price filters combine using AND logic. | Confirmed by PO | Answered: All apply together. |
| A07 | Invalid price inputs | Blank bounds mean no limit; minimum greater than maximum triggers validation. | Pending confirmation | What should happen with blank, negative, and reversed values? |
| A08 | Sorting | Sorting applies to the complete result set, not independently to each page. | Confirmed by PO | Answered: Sort applies to all results. |
| A12 | Product cards | Product cards display name, price, image, and category. | Pending confirmation | Are all four fields required? |
| A13 | Search edge cases | Special characters are treated as plain text and must never break the page. | Confirmed by PO | Answered: Special characters are treated as plain text. |
| A14 | Sorting ties | Products with identical sort values retain a stable secondary order. | Assumption | PO stated "Not decided". Use judgement. |
| A15 | Max search length | No maximum character limit for search input. | Assumption | PO stated "Not decided". |

---

## 4. Risks

Ranked by likelihood × impact on the shopper's journey.

| Rank | Risk ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|---|
| 1 | R1 | Search returns unrelated products | High | High | Test broad, partial, and case-varied terms. Verify strict matching rules. |
| 2 | R2 | Combined filters widen results | High | High | Apply category and price filters together. Verify AND logic. |
| 3 | R3 | API errors appear as empty results | Medium | High | Simulate API failure. Ensure error state differs from "0 results". |
| 4 | R4 | Filter state lost during navigation | High | Medium | Apply filters, navigate pages, use back button. |
| 5 | R5 | Sorting applies per page, not globally | Medium | Medium | Sort by price/name and verify order across multiple pages. |
| 6 | R6 | Price-range boundaries behave incorrectly | Medium | High | Test exact min/max, just below min, just above max. |
| 7 | R7 | Invalid price ranges accepted | Medium | Medium | Test min > max, negative values, non-numeric inputs. |
| 8 | R8 | Multiple categories use incorrect logic | Medium | Medium | Select two categories. Verify results follow agreed AND/OR rules. |
| 9 | R11 | Product cards missing info | Low | Medium | Verify name, price, image, category exist on cards. |

---

## 5. Scenarios

Scenarios are ordered by the highest-priority risks (R1 downwards).

| ID | Risk | Scenario | Steps | Expected result | Source of expected result | UI/API | Status | Result / Evidence |
|---|---|---|---|---|---|---|---|---|
| S-01 | R1 | Search exact term | Enter known product name ("hammer"). Submit. | Results contain the exact product. | API docs | API + UI | Automated | **PASS** (Playwright) |
| S-02 | R1 | Search partial term | Enter partial word ("ham"). Submit. | Results contain matching partial terms. | PO Answers | API + UI | Automated | **PASS** (Playwright) |
| S-03 | R1 | Search case variation | Enter uppercase ("HAMMER"). Submit. | Results match lowercase equivalent. | PO Answers | API + UI | Automated | **PASS** (Playwright) |
| S-04 | R1 | Search no matches (Neg) | Enter gibberish ("zzzz"). Submit. | 200 with empty result; UI shows clear message. | API docs / PO Answers | API + UI | Automated | **PASS** (Playwright) |
| S-05 | R2 | Combined valid filters | Apply category + overlapping price range. | Every result satisfies BOTH criteria. | PO Answers | API + UI | Automated | **FAIL (DEF-01)**. Handled via `test.fail()` [See filter-bug.png](filter-bug.png) |
| S-06 | R2 | Combined no-match (Neg) | Apply category + non-overlapping price range. | Empty result set. | PO Answers | API + UI | Automated | **PASS** (Playwright) |
| S-07 | R3 | API error vs empty (Neg) | Force 500 error. Compare to S-04. | UI shows distinct error message, NOT "No results". | PO Answers | UI | Deferred | N/A (High flakiness risk in CI) |
| S-08 | R4 | Filter pagination retention | Apply filter. Go to page 2. | Filter remains active on page 2. | Brief | UI | **Manual** | **PASS.** Applied "Hand Tools", went to page 2, filter remained active. [See manual-pass.png](manual-pass.png) |
| S-09 | R4 | Filter back-button retention | Apply filter. Navigate to product. Hit Back. | Filter remains applied. | Brief | UI | Deferred | N/A (High flakiness risk in CI) |
| S-10 | R5 | Global sorting | Sort by price (low-high). Check page 1 and 2. | Page 2 items are >= page 1 items. | PO Answers | API + UI | Deferred | N/A (Blocked by DEF-01) |
| S-11 | R6 | Exact min boundary | Set min price to lowest item's price. | Lowest item included. | PO Answers | API + UI | Automated | **PASS** (Playwright) |
| S-12 | R6 | Exact max boundary | Set max price to highest item's price. | Highest item included. | PO Answers | API + UI | Automated | **PASS** (Playwright) |
| S-13 | R6 | Outside bounds (Bound) | Set min > highest item; max < lowest item. | Empty result set. | PO Answers | API + UI | Automated | **FAIL (DEF-01)**. Handled via `test.fail()` [See filter-bug.png](filter-bug.png) |
| S-14 | R7 | Invalid range (Neg) | Enter min price > max price. Submit. | Validation error displayed; 422/400 API. | Assumption A07 | API + UI | Automated | **PASS** (Playwright) |
| S-15 | R7 | Negative price (Neg) | Enter negative number for price. | Validation error displayed; 422/400 API. | Assumption A07 | API + UI | Automated | **PASS** (Playwright) |
| S-16 | R8 | Multiple categories logic | Select two categories. | Results include A OR B (no unrelated items). | Assumption A05 | API + UI | Deferred | N/A (Blocked pending PO requirement) |
| S-17 | R11 | Card completeness | Load search results page. | Cards show name, price, image, category. | Assumption A12 | UI | Automated | **PASS** (Playwright) |
| S-18 | R1 | Search special characters (Neg) | Enter special characters (e.g., `%`, `'`). Submit. | Page does not crash; treated as plain text. | PO Answers | API + UI | Automated | **PASS** (Playwright) |

---

## 6. Test Data and Environment

### Environment
- **Target:** Hosted live environment (`api.practicesoftwaretesting.com` and frontend).
- **Browsers:** Chromium-only Playwright configuration.
- **API Tooling:** Playwright API Request Context (mocked in CI to bypass WAF).

### Test Data
| Data | Value / approach |
|---|---|
| Search terms | Exact ("hammer"), partial ("ham"), uppercase ("HAMMER"), no-match ("zzzznotarealterm"), special characters (`%`, `'`), blank/empty (shows full catalogue). |
| Categories | Dynamically fetched category IDs (no hardcoded IDs). |
| Price bounds | Dynamically fetched lowest/highest prices from catalogue, plus invalid inputs (`-10`, `min > max`, `abc`). |
| Data Management | No write operations. All tests rely on static seed data currently hosted. |

---

## 7. Release Criteria

### Ship — recommend release when:
- All P1 and P2 risk scenarios pass.
- No open defects block the core user journey (search, filter, sort).
- P3 and P4 scenarios have only cosmetic or low-impact open defects.

### Ship with known risks — acceptable when:
- P1 and P2 scenarios pass, but minor issues exist in P3/P4 (e.g., R11 missing category text, or R5 sorting tie-breaks).
- R12 (release candidate verification) remains unresolved, but the Product Owner accepts the risk of testing against the live environment.

### Hold — do not ship when any of the following occur:
- **Search is fundamentally broken:** S-01 or S-04 fails (exact matches don't return, or gibberish returns all products).
- **Filters malfunction:** S-05 or S-06 fails (AND logic ignored, widening results).
- **False empty states:** S-07 fails (UI shows "0 results" when API is throwing a 500 error).
- **Boundary failures:** S-11 or S-12 fails (items exactly on the price boundary are incorrectly excluded).
- **Critical UI failure:** The search page crashes or cannot load data on Chromium.
- **Known Defect DEF-01 is unresolved:** API returns prices outside of requested bounds.
# Work Log

## 2026-03-11 14:05 - Harden checkout helpers and document shipping rule

- Goal: Make address normalization null-safe and clarify the free shipping rule for domestic orders.
- Changes: Updated `demo-repo/src/checkout.js` to keep the domestic free-shipping threshold in one helper and added coverage in `demo-repo/src/checkout.test.js`.
- Why: The shipping rule should stay easy to find, and null-safe normalization prevents partial checkout saves from leaking invalid values into downstream formatting.
- Verification: Ran `node --test demo-repo/src/checkout.test.js` and `node scripts/validate-memory.js`.
- Next: None.

# Project Memory

## Checkout Module

- `demo-repo/src/checkout.js` owns checkout helper behavior for shipping fee calculation and address normalization.
- Domestic shipping regions are `CN`, `HK`, and `MO`.
- Domestic orders become free only when subtotal is at least `99`.
- `normalizeAddress` must be null-safe because upstream checkout forms may submit empty values during partial saves.

## Constraints

- Keep shipping rules discoverable in one place before introducing a separate config layer.
- Keep helper behavior covered by `demo-repo/src/checkout.test.js` whenever the rule changes.

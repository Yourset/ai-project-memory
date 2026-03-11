# Decisions

## Keep shipping threshold logic inside checkout helper

- Context: The demo change introduces a domestic free-shipping threshold and needs one obvious place for that rule.
- Decision: Store the threshold in `demo-repo/src/checkout.js` instead of scattering the value across tests and docs.
- Consequences: The rule is easy to discover and update today, but future runtime configuration would require extracting the threshold into a dedicated config source.

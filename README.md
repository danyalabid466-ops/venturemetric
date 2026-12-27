# VentureMetric

VentureMetric is an independent, free financial-modelling toolkit for business students, aspiring founders and small businesses. Founded by Danyal Khan, Peshawar, Pakistan.

## Product family

- **VM 1 (main platform)** — `index.html`: original business modelling workspace, brand homepage, links to all products.
- **VM 2 (expanded workspace)** — `VentureMetric-2.0.html`: Business, Capital, Research, Macro, Pitch, Ledger, and Academy. Individual products are directly accessible by their URL hash, e.g. `#capital`.
- Both versions are static and browser-based. VM 2 uses a separate local-storage namespace. The World Bank integration requests public indicator data on demand and may be unavailable if the external API is offline. Research uses supplied numbers, not a real-time market feed. Pitch is template-based and Ledger is not full accounting software.

## VM 1 product

Nine transparent models: profitability, break-even, product pricing, startup costs, cash runway, simple return, scenario analysis, payback and simplified DCF valuation. Each model exposes its assumptions and formulas. Reports can be exported as CSV or printed/saved as PDF. Currency settings change display units only; they do not convert amounts.

- Responsive, dependency-free HTML/CSS/JavaScript
- Browser-local calculation and storage
- No backend, analytics, subscriptions or API keys
- Automated calculation tests using Node.js's built-in test runner

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server 8000` from the project folder and visit http://localhost:8000.

## Test the finance functions

```sh
node --test finance.test.js
```

## Publish with GitHub Pages

Create a public repository and upload the contents of this directory to its root. In repository Settings → Pages choose Deploy from a branch, then main and / (root). Once GitHub finishes publishing, check the URL shown in Pages settings. No build process or secret keys are required.

GitHub Pages is intended for non-commercial projects; check its terms if the project becomes a business offering paid services.

## Privacy and limitations

The app does not send financial inputs to a remote service. Local browser storage remembers settings and inputs; it can be cleared through the privacy dialog. Hosting providers may process access logs. All examples and outputs are educational estimates, not individualized financial or investment advice. DCF is a simplified mathematical model and not a recommendation to buy or sell any asset. No user statistics, partnerships, corporate registration or venture funding are claimed.

## Project roadmap

- Publish and verify the live page.
- Collect real feedback from students and small business owners.
- Add user-requested models and refine assumptions.
- Review applicable legal and tax requirements before commercial operations.

# VentureMetric

VentureMetric is an independent, free financial-modelling toolkit for business students, aspiring founders and small businesses. Founded by Danyal Khan, Peshawar, Pakistan.

## Product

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

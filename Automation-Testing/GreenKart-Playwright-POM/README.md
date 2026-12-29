# GreenKart Playwright + TypeScript (Module-Wise POM + Utilities)

## Setup
```bash
npm install
npx playwright install chromium
```

## Run Tests
```bash
npx playwright test specs/greenkart.spec.ts --project=chromium
```

Note: These tests were not executed inside the generator sandbox, so treat pass/fail status as unverified until you run them locally against GreenKart.

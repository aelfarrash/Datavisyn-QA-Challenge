# Mantine React Table - Playwright Testing Challenge

This repository contains the developed Playwright tests for the Mantine React Table component, testing various features including detail panels, sorting and full screen functionality.

## Installation

1. Clone this repository:

   git clone <repository-url>
   cd <repository-name>

2.To Install dependencies:

   npm install

3.To Install Playwright browsers:

   npx playwright install

## Running Tests

npm test

### Run Specific Test Files
  # Run detail panel tests
  npx playwright test tests/detail_panel.spec.ts

  # Run sorting tests
  npx playwright test tests/sorting.spec.ts

  # Run Full Screen Toggle tests
  npx playwright test tests/fullscreen_toggle.spec.ts

### Run Tests in Specific Browser
# Run in Chrome only
npx playwright test --project=chromium

# Run in Firefox only
npx playwright test --project=firefox

# Run in Safari only
npx playwright test --project=webkit


## Test Coverage

This test suite covers the following Mantine React Table features:

### 1. Detail Panel (`tests/detail_panel.spec.ts`)
- ✅ Expand/collapse row detail panels
- ✅ Verify panel content visibility
- ✅ Test toggle functionality

### 2. Sorting (`tests/sorting.spec.ts`)
- ✅ Column header click sorting
- ✅ Sort direction changes (ascending/descending)
- ✅ Sort indicators visibility

### 3. Fullscreen Toggle (`tests/fullscreen_toggle.spec.ts`)
- ✅ Fullscreen toggle button verification
- ✅ Fullscreen mode activation/deactivation
- ✅ Table functionality preservation in fullscreen
- ✅ Keyboard accessibility for fullscreen controls

## Test Configuration

The tests are configured to run against the public Mantine React Table Storybook instance at `https://www.mantine-react-table.dev/`. The configuration includes:

- **Base URL**: Mantine React Table Storybook
- **Browsers**: Chrome, Firefox, and Safari
- **Parallel execution**: Enabled for faster test run

## Test Structure

```
tests/
├── detail_panel.spec.ts      # Detail panel functionality tests
├── sorting.spec.ts           # Column sorting tests
├── fullscreen_toggle.spec.ts # Fullscreen toggle functionality tests
└── demo.spec.ts             # Basic connectivity test
```

## Debugging

### View Test Results
After running tests, view the HTML report:

npx playwright show-report


## Story IDs Tested

The tests target specific Storybook stories:
- `features-detail-panel-examples--detail-panel-enabled` - Detail panel functionality
- `features-sorting-examples--sorting` - Column sorting
- `features-full-screen-examples--full-screen-toggle-enabled-default` - Full Screen Fuctionality



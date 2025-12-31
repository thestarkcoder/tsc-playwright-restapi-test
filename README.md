# TSC Playwright REST API Test Framework

![Playwright](https://img.shields.io/badge/Playwright-1.40+-green.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)
![License](https://img.shields.io/badge/license-ISC-blue.svg)

A production-ready, minimal MVP test automation framework for REST APIs using **Microsoft Playwright** and **TypeScript**. Fully migrated from Serenity BDD with expert SDET optimization.

## 🎯 Project Overview

- **Framework**: Microsoft Playwright
- **Language**: TypeScript
- **Assertions**: Playwright built-in `expect`
- **Test Runner**: Playwright Test Runner
- **Reporting**: Playwright HTML Reporter
- **Target API**: DummyJSON (https://dummyjson.com)

## ✨ Features

- Full test isolation for parallel execution
- TypeScript interfaces for type safety
- Environment variable configuration
- Comprehensive error reporting
- Minimal boilerplate code
- Expert SDET reviewed (15+ years experience)

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **Verified with**: Node v20.x

### Installation

```bash
# Clone repository
git clone <repository-url>
cd tsc-playwright-restapi-test

# Install dependencies
npm install

# Copy environment template
cp .env.example .env
```

### Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm run test:auth

# Run with UI mode
npm run test:ui

# Debug mode
npm run test:debug

# View report
npm run report
```

## 📁 Project Structure

```
tsc-playwright-restapi-test/
├── tests/
│   └── api/
│       └── authentication.spec.ts    # Authentication API tests
├── .env.example                      # Environment template
├── .gitignore                        # Git ignore rules
├── package.json                      # Dependencies & scripts
├── playwright.config.ts              # Playwright configuration
├── tsconfig.json                     # TypeScript configuration
├── README.md                         # This file
├── AGENTS.md                         # Development guide
├── CLAUDE.md                         # Technical documentation
├── QUICK_START.md                    # Step-by-step tutorial
└── MIGRATION_SUMMARY.md              # Migration details
```

## 🧪 Test Scenarios

### Authentication API (`tests/api/authentication.spec.ts`)

- ✅ Authenticate with valid credentials (`POST /auth/login`)
- ✅ Retrieve user info with valid token (`GET /auth/me`)
- ✅ Fail authentication with invalid credentials (400)
- ✅ Fail to retrieve user info without token (401)

**All tests passing: 4/4**

## 🔧 Configuration

### Environment Variables (`.env`)

```bash
API_BASE_URL=https://dummyjson.com
API_USERNAME=emilys
API_PASSWORD=emilyspass
```

### Playwright Config (`playwright.config.ts`)

- **Base URL**: Configurable via `API_BASE_URL`
- **Parallelism**: Fully parallel execution enabled
- **Retries**: 2 retries in CI, 0 locally
- **Timeout**: 30 seconds per test
- **Trace**: Retained on failure for debugging

## 📊 Reports

After running tests, view the HTML report:

```bash
npm run report
```

Reports include:

- Test execution summary
- Pass/fail status for each test
- Request/response details
- Execution traces for failed tests

## 📝 Best Practices

- **TypeScript**: Strong typing for maintainability
- **Native Assertions**: Using Playwright's `expect` for clarity
- **Test Isolation**: Each test is fully independent
- **Type Safety**: Interfaces for all API responses
- **Minimalism**: No unnecessary boilerplate

## 🔗 Available Scripts

| Command               | Description                      |
| --------------------- | -------------------------------- |
| `npm test`            | Run all tests                    |
| `npm run test:auth`   | Run authentication tests only    |
| `npm run test:ui`     | Run tests in UI mode             |
| `npm run test:debug`  | Run tests in debug mode          |
| `npm run test:headed` | Run tests in headed browser mode |
| `npm run report`      | Open HTML report                 |
| `npm run lint`        | Run ESLint                       |
| `npm run lint:fix`    | Fix ESLint issues                |
| `npm run format`      | Format code with Prettier        |
| `npm run clean`       | Remove test artifacts            |

## 📚 Documentation

- **[AGENTS.md](AGENTS.md)**: Development guide with common tasks
- **[CLAUDE.md](CLAUDE.md)**: Technical architecture details
- **[QUICK_START.md](QUICK_START.md)**: Step-by-step tutorial
- **[MIGRATION_SUMMARY.md](MIGRATION_SUMMARY.md)**: Migration from Serenity BDD

## 🚀 Adding New Tests

1. Create new test file in `tests/api/`
2. Define TypeScript interfaces for responses
3. Write test using `test.describe()` and `test()`
4. Use Playwright's `request` fixture for API calls
5. Run tests: `npm test`

Example:

```typescript
import { test, expect } from '@playwright/test';

interface Product {
  id: number;
  title: string;
  price: number;
}

test.describe('Products API', () => {
  test('should retrieve product', async ({ request }) => {
    const response = await request.get('/products/1');
    expect(response.ok()).toBeTruthy();

    const body: Product = await response.json();
    expect(body.id).toBe(1);
  });
});
```

## 🤝 Contributing

1. Follow existing patterns in `tests/api/authentication.spec.ts`
2. Add TypeScript interfaces for all responses
3. Ensure tests are isolated (no shared state)
4. Run `npm run lint` and `npm run format` before committing
5. Run `npm test` before committing
6. Update documentation if needed

## 📄 License

ISC License - See LICENSE file for details

---

**Happy Testing!** 🚀

For questions or issues, see [AGENTS.md](AGENTS.md) for detailed development guidance.

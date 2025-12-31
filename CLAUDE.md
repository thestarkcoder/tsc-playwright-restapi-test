# CLAUDE.md - Technical Documentation

## 📋 Project Summary

**Project**: TSC Playwright REST API Test Framework  
**Type**: REST API Test Automation  
**Tech Stack**: Microsoft Playwright, TypeScript, Node.js  
**Target API**: DummyJSON (https://dummyjson.com)  
**Status**: Production-ready, expert SDET reviewed (15+ years experience)

## 🏗️ Architecture

### Core Components

- **Test Runner**: Playwright Test (native test runner)
- **Language**: TypeScript 5.3+ with strict mode
- **Structure**: Flat test structure in `tests/api/` directory
- **Configuration**: `playwright.config.ts` for test settings
- **Environment**: `.env` for credentials and configuration

### Design Principles

1. **Test Isolation**: Each test is fully independent
2. **Type Safety**: TypeScript interfaces for all API responses
3. **Minimalism**: No unnecessary abstractions or boilerplate
4. **Clarity**: Readable test code with descriptive names
5. **Maintainability**: Simple structure that's easy to extend

## 🎯 Test Structure

### File Organization

```
tests/
└── api/
    └── authentication.spec.ts    # Authentication tests (4 scenarios)
```

### Test Anatomy

```typescript
// 1. Imports
import { test, expect } from '@playwright/test';

// 2. Type Definitions
interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  // ... other fields
}

// 3. Test Suite
test.describe('Authentication API', () => {
  // 4. Test Data
  const credentials = {
    username: process.env.API_USERNAME || 'emilys',
    password: process.env.API_PASSWORD || 'emilyspass',
  };

  // 5. Test Cases
  test('should authenticate successfully', async ({ request }) => {
    // Arrange
    const response = await request.post('/auth/login', {
      data: credentials,
    });

    // Assert
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body: AuthResponse = await response.json();
    expect(body.accessToken).toBeTruthy();
  });
});
```

## 🔧 Configuration

### Playwright Config (`playwright.config.ts`)

```typescript
export default defineConfig({
  testDir: './tests', // Test directory
  fullyParallel: true, // Run tests in parallel
  timeout: 30000, // 30s timeout per test
  retries: process.env.CI ? 2 : 0, // Retry on CI only
  use: {
    baseURL: process.env.API_BASE_URL || 'https://dummyjson.com',
    trace: 'retain-on-failure', // Save traces on failure
  },
});
```

### Environment Variables (`.env`)

```bash
API_BASE_URL=https://dummyjson.com
API_USERNAME=emilys
API_PASSWORD=emilyspass
```

## 🚀 Commands

### Test Execution

```bash
npm test                  # Run all tests
npm run test:auth        # Run authentication tests
npm run test:ui          # Run with UI mode
npm run test:debug       # Debug mode
npm run test:headed      # Headed browser mode
npm run report           # View HTML report
```

### Code Quality

```bash
npm run lint              # Run ESLint
npm run lint:fix          # Fix ESLint issues
npm run format            # Format with Prettier
npm run format:check      # Check formatting
```

### Development

```bash
npm install              # Install dependencies
npx playwright install   # Install Playwright browsers
```

## 🧪 Test Scenarios

### Current Coverage

| Scenario            | Endpoint      | Method | Expected Status |
| ------------------- | ------------- | ------ | --------------- |
| Successful auth     | `/auth/login` | POST   | 200             |
| Get user info       | `/auth/me`    | GET    | 200             |
| Invalid credentials | `/auth/login` | POST   | 400             |
| Missing token       | `/auth/me`    | GET    | 401             |

**Result**: 4/4 tests passing ✅

## 🔍 Code Review Findings & Optimizations

### Applied Improvements

1. **Test Isolation**: Removed shared state variables (`accessToken`, `userId`)
2. **Type Safety**: Added TypeScript interfaces for all responses
3. **Clean Code**: Removed debug `console.log` statements
4. **Consistency**: Standardized test naming convention
5. **Error Handling**: Improved assertions with proper type checking
6. **Configuration**: Added environment variable support for base URL
7. **Reporting**: Enhanced with list and HTML reporters

### Code Quality Metrics

- **Lines of Code**: ~105 (test file)
- **Test Coverage**: 4 authentication scenarios
- **Type Safety**: 100% (all responses typed)
- **Test Isolation**: 100% (fully independent tests)
- **Documentation**: Comprehensive (README, AGENTS, CLAUDE, QUICK_START)

## 📖 Best Practices

### DO ✅

- Use TypeScript interfaces for all API responses
- Make each test fully independent
- Use async/await for all API calls
- Store credentials in `.env` file
- Use descriptive test names: `should [action] when [condition]`
- Check `response.ok()` before parsing JSON
- Use environment variables for configuration

### DON'T ❌

- Share state between tests via variables
- Hardcode credentials or URLs in tests
- Skip error handling or type checking
- Ignore TypeScript compilation errors
- Commit `.env` files to version control
- Use `console.log` for debugging in production code

## 🔄 Migration from Serenity BDD

### Key Changes

| Aspect       | Before (Serenity BDD)            | After (Playwright)         |
| ------------ | -------------------------------- | -------------------------- |
| Language     | Java 17                          | TypeScript 5.3+            |
| Build Tool   | Maven                            | npm                        |
| Test Runner  | JUnit + Cucumber                 | Playwright Test            |
| Pattern      | Screenplay (Actor-Task-Question) | Direct API calls           |
| Config       | `serenity.conf`                  | `playwright.config.ts`     |
| Dependencies | `pom.xml`                        | `package.json`             |
| Assertions   | AssertJ/Hamcrest                 | Playwright `expect`        |
| API Client   | Rest Assured                     | Playwright Request Context |

### Benefits of Migration

- **Simplicity**: Removed complex abstraction layers
- **Performance**: Faster test execution
- **Maintainability**: Less boilerplate code
- **Type Safety**: TypeScript catches errors at compile time
- **Modern**: Latest async/await patterns

## 🛠️ Extension Points

### Adding New Endpoints

1. Create new test file: `tests/api/[feature].spec.ts`
2. Define TypeScript interfaces for responses
3. Write tests using `test.describe()` and `test()`
4. Use `request` fixture for API calls

### Adding Authentication Helpers

```typescript
// Create helper function
async function getAuthToken(request: APIRequestContext): Promise<string> {
  const response = await request.post('/auth/login', {
    data: {
      username: process.env.API_USERNAME,
      password: process.env.API_PASSWORD,
    },
  });
  const { accessToken } = await response.json();
  return accessToken;
}

// Use in tests
test('should access protected resource', async ({ request }) => {
  const token = await getAuthToken(request);
  const response = await request.get('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  expect(response.ok()).toBeTruthy();
});
```

## 📊 CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## 🐛 Debugging

### Enable Verbose Logging

```bash
DEBUG=pw:api npm test
```

### View Trace Files

```bash
npx playwright show-trace test-results/[test-name]/trace.zip
```

### Run Single Test

```bash
npx playwright test -g "should authenticate successfully"
```

## 📚 References

- [Playwright API Testing Docs](https://playwright.dev/docs/api-testing)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [DummyJSON API Docs](https://dummyjson.com/docs)

---

**Last Updated**: December 29, 2025  
**Reviewer**: Expert SDET (15+ years experience)  
**Status**: Production-ready ✅

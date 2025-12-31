# 🚀 Quick Start Guide

**Project**: TSC Playwright REST API Test Framework

Get up and running with Playwright API testing in under 5 minutes!

## 📋 Prerequisites

- **Node.js**: v18 or higher (verified on v20.x)
- **npm**: Installed with Node.js
- **Code Editor**: VS Code recommended

## 🏃‍♂️ Installation (2 minutes)

### Step 1: Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd tsc-playwright-restapi-test

# Install dependencies
npm install

# Install Playwright (if needed)
npx playwright install
```

### Step 2: Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Optional: Edit .env to customize
# API_BASE_URL=https://dummyjson.com
# API_USERNAME=emilys
# API_PASSWORD=emilyspass
```

## 🧪 Run Your First Test (1 minute)

### Run All Tests

```bash
npm test
```

**Expected Output:**

```
Running 4 tests using 4 workers

✓ [api] › authentication.spec.ts:33 › should authenticate successfully
✓ [api] › authentication.spec.ts:54 › should retrieve user information
✓ [api] › authentication.spec.ts:78 › should fail with invalid credentials
✓ [api] › authentication.spec.ts:91 › should fail without authentication

4 passed (3.2s)
```

### View Test Report

```bash
npm run report
```

This opens an HTML report in your browser showing:

- Test execution summary
- Pass/fail status for each test
- Request/response details
- Execution traces

## 🛠️ Common Commands

| Command               | Description                   | When to Use              |
| --------------------- | ----------------------------- | ------------------------ |
| `npm test`            | Run all tests                 | Before committing code   |
| `npm run test:auth`   | Run authentication tests only | Testing specific feature |
| `npm run test:ui`     | Run with UI mode              | Interactive debugging    |
| `npm run test:debug`  | Run in debug mode             | Troubleshooting failures |
| `npm run test:headed` | Run with visible browser      | Watching execution       |
| `npm run report`      | View HTML report              | After test run           |
| `npm run lint`        | Run ESLint                    | Check code quality       |
| `npm run format`      | Format with Prettier          | Before committing        |

## 📝 Understanding the Test Structure

### Example Test Breakdown

```typescript
import { test, expect } from '@playwright/test';

// Define response structure
interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  username: string;
  email: string;
}

test.describe('Authentication API', () => {
  // Test configuration
  const credentials = {
    username: process.env.API_USERNAME || 'emilys',
    password: process.env.API_PASSWORD || 'emilyspass',
  };

  // Individual test case
  test('should authenticate successfully', async ({ request }) => {
    // Make API call
    const response = await request.post('/auth/login', {
      data: credentials,
    });

    // Assert response status
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    // Parse and validate response body
    const body: AuthResponse = await response.json();
    expect(body.accessToken).toBeTruthy();
    expect(body.username).toBe(credentials.username);
  });
});
```

## 🎯 Next Steps

### 1. Explore Existing Tests

```bash
# View the authentication test file
cat tests/api/authentication.spec.ts
```

### 2. Add Your First Test

Create `tests/api/products.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Products API', () => {
  test('should retrieve product list', async ({ request }) => {
    const response = await request.get('/products');

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.products).toBeInstanceOf(Array);
  });
});
```

### 3. Run Your New Test

```bash
npm test tests/api/products.spec.ts
```

## 🔧 Configuration Options

### Update Base URL

Edit `.env`:

```bash
API_BASE_URL=https://your-api.com
```

### Update Credentials

Edit `.env`:

```bash
API_USERNAME=youruser
API_PASSWORD=yourpass
```

### Modify Timeout

Edit `playwright.config.ts`:

```typescript
export default defineConfig({
  timeout: 60000, // Change from 30000 to 60000 (60 seconds)
  // ... other config
});
```

## 📊 Understanding Test Results

### Success Output

```
✓ should authenticate successfully (245ms)
```

- ✓ = Test passed
- Time = Execution duration

### Failure Output

```
✗ should authenticate successfully (312ms)
  Error: expect(received).toBeTruthy()
  Expected: truthy
  Received: false
```

- ✗ = Test failed
- Error details show what went wrong

## 🐛 Troubleshooting

### Problem: Tests fail with "ECONNREFUSED"

**Solution**: Check your internet connection or API base URL

### Problem: Tests fail with "401 Unauthorized"

**Solution**: Verify credentials in `.env` file

### Problem: Tests timeout

**Solution**: Increase timeout in `playwright.config.ts`

### Problem: Can't find test file

**Solution**: Ensure file ends with `.spec.ts` and is in `tests/` directory

## 📚 Learn More

- **[README.md](README.md)**: Project overview and features
- **[AGENTS.md](AGENTS.md)**: Development guide with common tasks
- **[CLAUDE.md](CLAUDE.md)**: Technical architecture details
- **[MIGRATION_SUMMARY.md](MIGRATION_SUMMARY.md)**: Migration from Serenity BDD

## ✅ Checklist

Before you start coding:

- [ ] Node.js v18+ installed
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file configured
- [ ] All tests passing (`npm test`)
- [ ] Report viewed (`npm run report`)
- [ ] Documentation reviewed

---

**You're all set!** 🎉

Start adding your own tests in `tests/api/` and follow the patterns in `authentication.spec.ts`.

For detailed development guidance, see [AGENTS.md](AGENTS.md).

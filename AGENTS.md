# AGENTS.md - Development Guide

This guide helps developers and automation engineers work effectively with the TSC Playwright REST API test framework.

## 🤖 Quick Reference

### Project Type

- **Framework**: Microsoft Playwright
- **Language**: TypeScript
- **Test Runner**: Playwright Test
- **Target API**: DummyJSON (https://dummyjson.com)
- **Code Quality**: Expert SDET reviewed (15+ years experience)

### Recent Optimizations (December 29, 2025)

- Complete migration from Serenity BDD (Java) to Playwright (TypeScript)
- Added TypeScript interfaces for type safety
- Improved test isolation (each test is independent)
- Removed debug console.log statements
- Enhanced configuration with environment variables
- Optimized reporters and trace settings
- All tests passing (4/4)

### Key Files to Know

- `tests/api/authentication.spec.ts` - Authentication test suite
- `playwright.config.ts` - Playwright configuration
- `.env` - Environment variables (gitignored)
- `.env.example` - Template for environment variables
- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration

## 📋 Common Development Tasks

### Task 1: Add a New API Endpoint Test

**User Request**: "Add support for GET /products endpoint"

**Steps**:

1. **Create new test file**:

   ```bash
   # Create file: tests/api/products.spec.ts
   ```

2. **Write test with TypeScript interfaces**:

   ```typescript
   import { test, expect } from '@playwright/test';

   interface Product {
     id: number;
     title: string;
     price: number;
     description: string;
     category: string;
   }

   interface ProductsResponse {
     products: Product[];
     total: number;
     skip: number;
     limit: number;
   }

   test.describe('Products API', () => {
     test('should retrieve all products', async ({ request }) => {
       const response = await request.get('/products');

       expect(response.ok()).toBeTruthy();
       expect(response.status()).toBe(200);

       const body: ProductsResponse = await response.json();
       expect(body.products).toBeInstanceOf(Array);
       expect(body.products.length).toBeGreaterThan(0);
       expect(body.total).toBeGreaterThan(0);
     });

     test('should retrieve single product by id', async ({ request }) => {
       const productId = 1;
       const response = await request.get(`/products/${productId}`);

       expect(response.ok()).toBeTruthy();
       const body: Product = await response.json();
       expect(body.id).toBe(productId);
       expect(body.title).toBeTruthy();
     });
   });
   ```

3. **Run the new tests**:
   ```bash
   npm test tests/api/products.spec.ts
   ```

### Task 2: Add Authentication to API Requests

**User Request**: "Add token authentication to a new endpoint"

**Steps**:

1. **Create helper function for authentication**:

   ```typescript
   import { APIRequestContext } from '@playwright/test';

   async function getAuthToken(request: APIRequestContext): Promise<string> {
     const response = await request.post('/auth/login', {
       data: {
         username: process.env.API_USERNAME || 'emilys',
         password: process.env.API_PASSWORD || 'emilyspass',
       },
     });
     const body = await response.json();
     return body.accessToken;
   }
   ```

2. **Use in test**:

   ```typescript
   test('should access protected endpoint', async ({ request }) => {
     const token = await getAuthToken(request);

     const response = await request.get('/auth/me', {
       headers: {
         Authorization: `Bearer ${token}`,
       },
     });

     expect(response.ok()).toBeTruthy();
   });
   ```

### Task 3: Update API Base URL

**User Request**: "Update to use my API at https://my-api.com"

**Steps**:

1. **Update .env file**:

   ```bash
   API_BASE_URL=https://my-api.com
   API_USERNAME=youruser
   API_PASSWORD=yourpass
   ```

2. **Configuration automatically loads from .env** (already configured in playwright.config.ts)

3. **Run tests**:
   ```bash
   npm test
   ```

### Task 4: Add Data-Driven Tests

**User Request**: "Test with multiple user credentials"

**Steps**:

1. **Use test.describe with forEach**:

   ```typescript
   const testUsers = [
     { username: 'emilys', password: 'emilyspass', shouldPass: true },
     { username: 'michaelw', password: 'michaelwpass', shouldPass: true },
     { username: 'invalid', password: 'wrong', shouldPass: false },
   ];

   test.describe('Authentication with multiple users', () => {
     testUsers.forEach(({ username, password, shouldPass }) => {
       test(`should ${shouldPass ? 'succeed' : 'fail'} for ${username}`, async ({ request }) => {
         const response = await request.post('/auth/login', {
           data: { username, password },
         });

         expect(response.ok()).toBe(shouldPass);
       });
     });
   });
   ```

### Task 5: Add Custom Assertions

**User Request**: "Verify response has specific structure"

**Steps**:

1. **Create reusable assertion functions**:

   ```typescript
   function assertUserStructure(user: any) {
     expect(user).toHaveProperty('id');
     expect(user).toHaveProperty('username');
     expect(user).toHaveProperty('email');
     expect(user.email).toContain('@');
   }
   ```

2. **Use in tests**:
   ```typescript
   test('should return valid user structure', async ({ request }) => {
     const response = await request.get('/users/1');
     const user = await response.json();
     assertUserStructure(user);
   });
   ```

## 🔍 Understanding the Code Structure

### Playwright Test Structure

```
test.describe() → Groups related tests
    ↓
test() → Individual test case
    ↓
async ({ request }) → Playwright's API request context
    ↓
await request.get/post/put/delete() → Make API calls
    ↓
expect() assertions → Validate responses
```

### TypeScript Type Safety

```typescript
// Define interfaces for responses
interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  username: string;
  email: string;
}

// Use in tests
const body: AuthResponse = await response.json();
// Now you get autocomplete and type checking!
```

### Environment Variables

```
.env file (gitignored)
    ↓
dotenv.config() in playwright.config.ts
    ↓
process.env.API_USERNAME in tests
    ↓
Falls back to defaults if not set
```

## 🎯 Best Practices

### DO ✅

- **Use TypeScript interfaces** for response types
- **Make tests independent** - each test should work in isolation
- **Use async/await** for all API calls
- **Store credentials in .env** - never hardcode
- **Use descriptive test names** - "should do X when Y"
- **Check response.ok()** before parsing JSON
- **Clean up debug logs** - remove console.log in production
- **Use meaningful assertions** - test business logic, not just status codes

### DON'T ❌

- Don't share state between tests via variables
- Don't hardcode credentials or URLs
- Don't skip error handling
- Don't ignore TypeScript errors
- Don't commit .env files
- Don't use console.log for debugging in committed code
- Don't make tests dependent on execution order

## 🚨 Common Pitfalls

### Pitfall 1: Test Isolation Issues

**Symptom**: Tests pass when run individually, fail when run together
**Solution**: Make each test independent - authenticate in each test that needs it

### Pitfall 2: TypeScript Errors

**Symptom**: "Property X does not exist on type"
**Solution**: Define proper interfaces for API responses

### Pitfall 3: Environment Variables Not Loading

**Symptom**: Tests use hardcoded values instead of .env
**Solution**: Ensure `dotenv.config()` is called in playwright.config.ts

### Pitfall 4: Async/Await Issues

**Symptom**: Tests fail with "Promise pending"
**Solution**: Always use `await` with async operations

## 🧪 Testing Your Changes

```bash
# Run all tests
npm test

# Run specific test file
npm run test:auth

# Run with UI mode
npm run test:ui

# Debug mode
npm run test:debug

# Code quality
npm run lint
npm run format

# View report
npm run report
```

## 📚 Code Templates

### New API Test File Template

```typescript
import { test, expect } from '@playwright/test';

interface YourResponseType {
  // Define response structure
  id: number;
  name: string;
}

test.describe('Your Feature API', () => {
  test('should do something', async ({ request }) => {
    const response = await request.get('/your/endpoint');

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body: YourResponseType = await response.json();
    expect(body.id).toBeTruthy();
  });
});
```

### POST Request Template

```typescript
test('should create resource', async ({ request }) => {
  const response = await request.post('/endpoint', {
    data: {
      field1: 'value1',
      field2: 'value2',
    },
  });

  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.id).toBeTruthy();
});
```

### Authenticated Request Template

```typescript
test('should access protected resource', async ({ request }) => {
  // Get token
  const authResponse = await request.post('/auth/login', {
    data: {
      username: process.env.API_USERNAME,
      password: process.env.API_PASSWORD,
    },
  });
  const { accessToken } = await authResponse.json();

  // Use token
  const response = await request.get('/protected/endpoint', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  expect(response.ok()).toBeTruthy();
});
```

## 🔧 Debugging Commands

```bash
# Run with verbose output
npx playwright test --reporter=list

# Run specific test
npx playwright test -g "should authenticate"

# Run with trace
npx playwright test --trace on

# Open trace viewer
npx playwright show-trace trace.zip
```

## 📖 Architecture Decisions

### Why TypeScript over JavaScript?

- **Benefit**: Type safety catches errors at compile time
- **Impact**: Better IDE support, easier refactoring, fewer runtime errors

### Why Test Isolation?

- **Benefit**: Tests can run in parallel without conflicts
- **Impact**: Faster execution, more reliable test results

### Why Playwright over Other Tools?

- **Benefit**: Built-in TypeScript support, modern async/await API, excellent documentation
- **Impact**: Cleaner test code, better developer experience

## 📖 Further Reading

- **README.md**: Quick start and basic usage
- **CLAUDE.md**: Technical architecture details
- **QUICK_START.md**: Step-by-step tutorial
- **MIGRATION_SUMMARY.md**: Migration from Serenity BDD
- [Playwright API Testing](https://playwright.dev/docs/api-testing)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**For Developers**: Follow the patterns in existing tests. The framework prioritizes simplicity and type safety. When in doubt, keep it simple and let TypeScript guide you.

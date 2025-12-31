# Copilot Instructions - TSC Playwright REST API Test Framework

## Quick Context

**Framework**: Microsoft Playwright + TypeScript  
**Test Runner**: Playwright Test  
**Target API**: DummyJSON (https://dummyjson.com)  
**Pattern**: Simple, explicit API tests with TypeScript interfaces

## Project Structure

```
tests/
└── api/
    └── authentication.spec.ts   # Authentication tests (4 tests)
playwright.config.ts             # Playwright configuration
package.json                     # Dependencies and npm scripts
tsconfig.json                    # TypeScript configuration
.env                             # Environment variables (gitignored)
.env.example                     # Template for environment variables
```

## Key Patterns

### Test Structure

```typescript
import { test, expect } from '@playwright/test';

interface YourResponseType {
  id: number;
  name: string;
}

test.describe('Your API', () => {
  test('should do something', async ({ request }) => {
    const response = await request.get('/endpoint');

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body: YourResponseType = await response.json();
    expect(body.id).toBeTruthy();
  });
});
```

### Authentication Pattern

```typescript
// Get token
const authResponse = await request.post('/auth/login', {
  data: { username: 'emilys', password: 'emilyspass' },
});
const { accessToken } = await authResponse.json();

// Use token
const response = await request.get('/auth/me', {
  headers: { Authorization: `Bearer ${accessToken}` },
});
```

## Essential Commands

```bash
npm test                    # Run all tests
npm run test:auth           # Run authentication tests
npm run test:ui             # Interactive UI mode
npm run test:debug          # Debug mode
npm run report              # View HTML report
npm run lint                # Run ESLint
npm run lint:fix            # Fix ESLint issues
npm run format              # Format with Prettier
```

## Adding New API Tests

1. **Create test file** in `tests/api/`:

   ```typescript
   // tests/api/products.spec.ts
   import { test, expect } from '@playwright/test';

   interface Product {
     id: number;
     title: string;
     price: number;
   }

   test.describe('Products API', () => {
     test('should get products', async ({ request }) => {
       const response = await request.get('/products');
       expect(response.ok()).toBeTruthy();

       const body = await response.json();
       expect(body.products).toBeInstanceOf(Array);
     });
   });
   ```

2. **Run the test**:
   ```bash
   npx playwright test tests/api/products.spec.ts
   ```

## Best Practices

### DO ✅

- Use TypeScript interfaces for response types
- Make tests independent (no shared state)
- Use `async/await` for all API calls
- Check `response.ok()` before parsing JSON
- Use descriptive test names: `should [action] when [condition]`

### DON'T ❌

- Don't share state between tests
- Don't hardcode credentials (use .env)
- Don't skip error handling
- Don't commit .env files

## Environment Variables

```bash
# .env (copy from .env.example)
API_BASE_URL=https://dummyjson.com
API_USERNAME=emilys
API_PASSWORD=emilyspass
```

## Documentation

- **README.md**: Quick start and overview
- **AGENTS.md**: Development workflows
- **CLAUDE.md**: Technical architecture
- **QUICK_START.md**: Step-by-step tutorial
- **README.md**: User-facing quick start

**Rule of Thumb**: Follow existing patterns in the codebase. Every API task follows the same structure - extend BaseApiTask, use `instrumented()`, call `applyAuth()`, validate responses in step definitions using `SerenityRest.lastResponse().jsonPath()`.

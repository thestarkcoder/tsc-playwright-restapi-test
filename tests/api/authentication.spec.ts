import { test, expect } from '@playwright/test';

/**
 * Authentication and user information API tests
 * Tests: POST /auth/login, GET /auth/me
 */

interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
}

interface UserInfoResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

interface ErrorResponse {
  message: string;
}

test.describe('Authentication API', () => {
  const credentials = {
    username: process.env.API_USERNAME || 'emilys',
    password: process.env.API_PASSWORD || 'emilyspass',
  };

  test('should authenticate successfully with valid credentials', async ({ request }) => {
    const response = await request.post('/auth/login', {
      data: credentials,
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body: AuthResponse = await response.json();
    expect(body.accessToken).toBeTruthy();
    expect(body.refreshToken).toBeTruthy();
    expect(body.username).toBe(credentials.username);
    expect(body.email).toContain('@');
    expect(body.id).toBeGreaterThan(0);
  });

  test('should retrieve user information with valid token', async ({ request }) => {
    // Authenticate to get token
    const authResponse = await request.post('/auth/login', {
      data: credentials,
    });
    const authBody: AuthResponse = await authResponse.json();
    const token = authBody.accessToken;

    // Get user information
    const response = await request.get('/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body: UserInfoResponse = await response.json();
    expect(body.username).toBeTruthy();
    expect(body.email).toContain('@');
    expect(body.firstName).toBeTruthy();
    expect(body.lastName).toBeTruthy();
  });

  test('should fail authentication with invalid credentials', async ({ request }) => {
    const response = await request.post('/auth/login', {
      data: {
        username: 'invaliduser',
        password: 'wrongpassword',
      },
    });

    expect(response.ok()).toBeFalsy();
    expect(response.status()).toBe(400);

    const body: ErrorResponse = await response.json();
    expect(body.message).toBe('Invalid credentials');
  });

  test('should fail to retrieve user information without authentication', async ({ request }) => {
    const response = await request.get('/auth/me', {
      headers: {
        Authorization: '',
      },
    });

    expect(response.ok()).toBeFalsy();
    expect(response.status()).toBe(401);

    const body: ErrorResponse = await response.json();
    expect(body.message).toBeTruthy();
  });
});

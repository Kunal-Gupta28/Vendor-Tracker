import { expect, test } from '@playwright/test';

const photo = {
  name: 'vendor-proof.gif',
  mimeType: 'image/gif',
  buffer: Buffer.from('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==', 'base64'),
};

test('a vendor can sign up, check in, verify, document setup, and close an event', async ({ page, context }) => {
  const username = `pw_vendor_${Date.now()}`;
  const password = 'FieldnoteDemo!2026';
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({ latitude: 28.6139, longitude: 77.2090 });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'A better way to run event day.' })).toBeVisible();
  await page.getByRole('link', { name: 'Set up your workspace' }).click();
  await expect(page).toHaveURL(/\/signup$/);

  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByLabel('Confirm password').fill('Mismatch123!');
  await expect(page.getByText('Passwords don’t match yet')).toBeVisible();
  await expect(page.getByRole('button', { name: /create account/i })).toBeDisabled();
  await page.getByLabel('Confirm password').fill(password);
  await page.getByRole('button', { name: /create account/i }).click();
  await expect(page).toHaveURL(/\/signin\?created=1$/);
  await expect(page.getByRole('status')).toContainText('Your account is ready');

  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: /sign in to workspace/i }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole('heading', { name: 'Event overview' })).toBeVisible();
  await expect(page.getByText('Awaiting arrival')).toBeVisible();
  await page.goto('/setup');
  await expect(page).toHaveURL(/\/dashboard$/);

  await page.getByRole('link', { name: 'Continue' }).click();
  await expect(page).toHaveURL(/\/check-in$/);
  await expect(page.getByText('Location Captured')).toBeVisible();
  await expect(page.getByRole('button', { name: /confirm check-in/i })).toBeDisabled();
  await page.locator('#photo-input').setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('not an image') });
  await expect(page.getByText('Choose an image file for the arrival photo.', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /confirm check-in/i })).toBeDisabled();
  await page.locator('#photo-input').setInputFiles(photo);
  await expect(page.getByRole('img', { name: 'Preview' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Preview' })).toHaveJSProperty('naturalWidth', 1);
  await expect(page.getByRole('button', { name: /confirm check-in/i })).toBeEnabled();
  let failCheckIn = true;
  await page.route('**/api/check-in', async (route) => {
    if (failCheckIn) {
      failCheckIn = false;
      await route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ message: 'Check-in service is temporarily unavailable.' }) });
    } else {
      await route.continue();
    }
  });
  await page.getByRole('button', { name: /confirm check-in/i }).click();
  await expect(page.getByText('Check-in service is temporarily unavailable.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: /confirm check-in/i }).click();
  await expect(page).toHaveURL(/\/otp$/);

  await page.getByPlaceholder('Enter 6-digit OTP').fill('000000');
  await page.getByRole('button', { name: /verify & continue/i }).click();
  await expect(page.getByText('Invalid OTP', { exact: true })).toBeVisible();
  await expect(page).toHaveURL(/\/otp$/);
  await page.getByPlaceholder('Enter 6-digit OTP').fill('123456');
  await page.getByRole('button', { name: /verify & continue/i }).click();
  await expect(page).toHaveURL(/\/setup$/);

  await expect(page.getByRole('button', { name: /confirm setup & continue/i })).toBeDisabled();
  await page.locator('#pre-setup-input').setInputFiles(photo);
  await page.locator('#post-setup-input').setInputFiles({ ...photo, name: 'vendor-proof-after.gif' });
  await page.getByLabel('Optional Notes').fill('Setup completed and checked with the event lead.');
  const notesMaxLength = await page.getByLabel('Optional Notes').evaluate((element) => (element as HTMLTextAreaElement).maxLength);
  expect(notesMaxLength).toBe(5000);
  await expect(page.getByRole('img', { name: 'Pre-setup preview' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Post-setup preview' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Pre-setup preview' })).toHaveJSProperty('naturalWidth', 1);
  await expect(page.getByRole('img', { name: 'Post-setup preview' })).toHaveJSProperty('naturalWidth', 1);
  let failSetup = true;
  await page.route('**/api/setup', async (route) => {
    if (failSetup) {
      failSetup = false;
      await route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ message: 'Setup service is temporarily unavailable.' }) });
    } else {
      await route.continue();
    }
  });
  await page.getByRole('button', { name: /confirm setup & continue/i }).click();
  await expect(page.getByText('Setup service is temporarily unavailable.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: /confirm setup & continue/i }).click();
  await expect(page).toHaveURL(/\/complete$/);

  await page.getByPlaceholder('Enter 6-digit OTP').fill('000000');
  await page.getByRole('button', { name: /complete event/i }).click();
  await expect(page.getByText('Invalid OTP', { exact: true })).toBeVisible();
  await page.getByPlaceholder('Enter 6-digit OTP').fill('123456');
  await page.getByRole('button', { name: /complete event/i }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByText('Event closed').first()).toBeVisible();

  await page.reload();
  await expect(page.getByText('Event closed').first()).toBeVisible();
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page).toHaveURL(/\/signin$/);
  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Password').fill('wrong-password');
  await page.getByRole('button', { name: /sign in to workspace/i }).click();
  await expect(page.getByText('That username and password don’t match. Try again.', { exact: true })).toBeVisible();

  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/signin$/);

  await page.goto('/signup');
  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByLabel('Confirm password').fill(password);
  await expect(page.getByText('Passwords match')).toBeVisible();
  await expect(page.getByRole('button', { name: /create account/i })).toBeEnabled();
  await page.getByRole('button', { name: /create account/i }).click();
  await expect(page.getByText('That username is already registered. Sign in or choose another.', { exact: true })).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test('the landing page fits a mobile viewport without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'A better way to run event day.' })).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
  await expect(page.getByRole('link', { name: 'Set up your workspace' })).toBeVisible();
});

test('sign-in explains the disabled state and can fill demo credentials', async ({ page }) => {
  await page.goto('/signin');
  const signIn = page.getByRole('button', { name: /sign in to workspace/i });
  await expect(signIn).toBeDisabled();
  await expect(page.getByText('Enter both fields to continue, or fill the demo account below.')).toBeVisible();

  await page.getByRole('button', { name: 'Fill demo credentials' }).click();
  await expect(page.getByLabel('Username')).toHaveValue('admin');
  await expect(page.getByLabel('Password')).toHaveValue('1234');
  await expect(signIn).toBeEnabled();
  await signIn.click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole('heading', { name: 'Event overview' })).toBeVisible();
});

test('private routes require sign-in', async ({ page }) => {
  for (const path of ['/dashboard', '/check-in', '/otp', '/setup', '/complete']) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/signin$/);
  }
});

test('location denial can be retried', async ({ page }) => {
  await page.addInitScript(() => {
    let attempt = 0;
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: {
        getCurrentPosition(success: PositionCallback, failure?: PositionErrorCallback) {
          attempt += 1;
          if (attempt === 1) {
            failure?.({ code: 1, message: 'Permission denied', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 } as GeolocationPositionError);
            return;
          }
          success({ coords: { latitude: 28.6139, longitude: 77.209, accuracy: 10, altitude: null, altitudeAccuracy: null, heading: null, speed: null }, timestamp: Date.now() } as GeolocationPosition);
        },
      },
    });
  });

  await page.goto('/signin');
  await page.getByLabel('Username').fill('admin');
  await page.getByLabel('Password').fill('1234');
  await page.getByRole('button', { name: /sign in to workspace/i }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await page.goto('/check-in');
  await expect(page.getByText('Allow location access in your browser settings, then try again.')).toBeVisible();
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByText('Location Captured')).toBeVisible();
});

test('the workflow screens fit a narrow mobile viewport', async ({ page, context }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await context.grantPermissions(['geolocation']);
  await context.setGeolocation({ latitude: 28.6139, longitude: 77.2090 });
  const expectNoHorizontalOverflow = async () => {
    const { viewport, content } = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(content).toBeLessThanOrEqual(viewport);
  };

  await page.goto('/signin');
  await page.getByLabel('Username').fill('admin');
  await page.getByLabel('Password').fill('1234');
  await page.getByRole('button', { name: /sign in to workspace/i }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expectNoHorizontalOverflow();

  await page.getByRole('link', { name: 'Continue' }).click();
  await expect(page).toHaveURL(/\/check-in$/);
  await expectNoHorizontalOverflow();
  await page.locator('#photo-input').setInputFiles(photo);
  await page.getByRole('button', { name: /confirm check-in/i }).click();

  await expect(page).toHaveURL(/\/otp$/);
  await expectNoHorizontalOverflow();
  await page.getByPlaceholder('Enter 6-digit OTP').fill('123456');
  await page.getByRole('button', { name: /verify & continue/i }).click();

  await expect(page).toHaveURL(/\/setup$/);
  await expectNoHorizontalOverflow();
  await page.locator('#pre-setup-input').setInputFiles(photo);
  await page.locator('#post-setup-input').setInputFiles({ ...photo, name: 'after.gif' });
  await page.getByRole('button', { name: /confirm setup & continue/i }).click();

  await expect(page).toHaveURL(/\/complete$/);
  await expectNoHorizontalOverflow();
  await page.getByPlaceholder('Enter 6-digit OTP').fill('123456');
  await page.getByRole('button', { name: /complete event/i }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expectNoHorizontalOverflow();
});

test('API validation rejects malformed auth, location, OTP, and setup data', async ({ request }) => {
  const shortPassword = await request.post('/api/auth/signup', {
    data: { username: 'pw_short', password: 'short' },
  });
  expect(shortPassword.status()).toBe(400);

  const invalidOtp = await request.post('/api/otp', { data: { otp: '000000' } });
  expect(invalidOtp.status()).toBe(401);

  const invalidLocation = await request.post('/api/check-in', {
    multipart: {
      photo: { name: 'arrival.gif', mimeType: photo.mimeType, buffer: photo.buffer },
      lat: '120',
      lng: '77.209',
    },
  });
  expect(invalidLocation.status()).toBe(400);

  const missingSetupPhoto = await request.post('/api/setup', {
    multipart: {
      preSetupPhoto: { name: 'before.gif', mimeType: photo.mimeType, buffer: photo.buffer },
      notes: 'No after photo',
    },
  });
  expect(missingSetupPhoto.status()).toBe(400);
});

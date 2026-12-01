import { test, expect } from '@playwright/test';
import { createUser } from '@data/user';

test.describe('createUser', () => {
  test('generates a different username on every call', () => {
    const a = createUser();
    const b = createUser();

    expect(a.username).not.toBe(b.username);
  });
  test('overrides one address field without dropping the others', () => {
    const defaultUser = createUser();
    const user = createUser({
      address: {
        city: 'Malang',
      },
    });

    expect(user.address).toMatchObject({
      city: 'Malang',
      street: defaultUser.address.street,
      state: defaultUser.address.state,
      zipCode: defaultUser.address.zipCode,
    });

  });
  test('overrides a top-level field only', () => {
    const defaultUser = createUser();
    const customPassword = 'Secret#123';
    const overriddenUser = createUser({ password: customPassword });

    expect(overriddenUser.password).toBe(customPassword);
    expect(overriddenUser).toEqual({
      ...defaultUser,
      username: overriddenUser.username,
      password: customPassword,
    });
  });
});

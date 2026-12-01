import { randomUUID } from 'node:crypto';

export interface Address {
  readonly street: string;
  readonly city: string;
  readonly state: string;
  readonly zipCode: string;
}

export interface User {
  readonly firstName: string;
  readonly lastName: string;
  readonly address: Address;
  readonly phoneNumber?: string;
  readonly ssn: string;
  readonly username: string;
  readonly password: string;
}

export type UserOverrides = Partial<Omit<User, 'address'>> & {
  address?: Partial<Address>;
};

const DEFAULT_USER: Omit<User, 'username'> = {
  firstName: 'QA',
  lastName: 'Parabank',
  address: {
    street: 'Jalan Semeru',
    city: 'Malang',
    state: 'East Java',
    zipCode: '65160',
  },
  phoneNumber: '628512341234',
  ssn: '123-45-6789',
  password: 'Qatester@123',
};

function generateUsername(): string {
  const prefix = 'usr';
  const timestamp = Date.now().toString(36);
  const uniquePart = randomUUID().slice(0, 6);

  return `${prefix}_${timestamp}_${uniquePart}`;
}

export function createUser(overrides: UserOverrides = {}): User {
  return {
    ...DEFAULT_USER,
    username: generateUsername(),
    ...overrides,
    address: {
      ...DEFAULT_USER.address,
      ...overrides.address,
    },
  };
}

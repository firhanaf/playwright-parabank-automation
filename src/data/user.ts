export interface Address {
  readonly street: string
  readonly city: string
  readonly state: string
  readonly zipcode: string
}

export interface User {
  readonly firstName: string
  readonly lastName: string
  readonly address: string
  readonly phoneNumber?: string
  readonly ssn: string
  readonly username: string
  readonly password: string
}

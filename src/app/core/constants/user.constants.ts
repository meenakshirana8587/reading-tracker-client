export const USER_CONSTRAINTS = {
  maxEmailLength: 256,
  minPasswordLength: 8,
  maxPasswordLength: 100,
  requireDigit: true,
  minDisplayNameLength: 2,
  maxDisplayNameLength: 50,
} as const;
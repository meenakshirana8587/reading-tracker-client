export interface RegisterRequest {
  email: string;
  password: string;
  displayName: string;
}

// Adjust if your .NET Register endpoint returns a token or user object
export interface RegisterResponse {
  token?: string;
  message?: string;
}
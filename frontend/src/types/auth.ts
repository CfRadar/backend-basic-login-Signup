export interface User {
  id?: string;
  userId?: string;
  username: string;
  email?: string;
}

export interface AuthResponse {
  message?: string;
  user?: User;
  token?: string;
}

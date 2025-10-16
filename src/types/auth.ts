// src/types/auth.ts
export interface AuthUser {
  id: string;
  clientId?: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
  emailVerified: boolean;
  emailVerifiedAt?: string;
  employeeId?: string;
  lockedUntil?: string;
  failedLoginAttempts: number;
  client?: {
    id: string;
    name: string;
    status: string;
    activeServices?: string[];
  };
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
  activeServices?: string[];
}

export interface AuthResponse {
  token: string;
  client_id: string;
  user: AuthUser;
  refresh_token?: string;
  expires_in?: string | number;
}

export interface AuthActionsResponse {
  success: boolean;
  message: string;
  user?: AuthUser;
  clientId?: string;
  token?: string;
}

export interface AuthMeResponse {
  id: string;
  employeeId?: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: string;
  client_id?: string;
  clientId?: string;
  client?: {
    id: string;
    name: string;
    status: string;
    activeServices?: string[];
  };
}

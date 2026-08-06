import api from './api';
import type { LoginResponse, RegisterPayload, User } from '../models';

export function login(userModel: { email: string; password: string }) {
  return api.post<LoginResponse>('auth/login', userModel).then((res) => {
    localStorage.setItem('token', res.data.access);
    const payload = JSON.parse(atob(res.data.access.split('.')[1]));
    localStorage.setItem('currentUser', JSON.stringify({ email: payload.email }));
    return res.data;
  });
}

export function register(userData: RegisterPayload) {
  return api.post('auth/register', userData).then((res) => res.data);
}

export function isLoggedIn(): boolean {
  return !!localStorage.getItem('token');
}

export function getCurrentUser(): User | null {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
}

export function getToken(): string | null {
  return localStorage.getItem('token');
}

export function logout(): void {
  localStorage.removeItem('token');
  localStorage.removeItem('currentUser');
}
// Auth helper functions for UniPath
export const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"

export interface LoginPayload {
  email: string
  password: string
  remember_me?: boolean
}

export interface SignupPayload {
  full_name: string
  email: string
  password: string
}

export interface AuthResponse {
  access_token: string
  user: {
    user_id: number
    full_name: string
    email: string
    role_id: number
  }
}

async function authFetch<T>(path: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || data.message || 'Request failed')
  return data as T
}

export const loginUser = (payload: LoginPayload) =>
  authFetch<AuthResponse>('/api/auth/login', payload)

export const signupUser = (payload: SignupPayload) =>
  authFetch<AuthResponse>('/api/auth/signup', payload)

export function saveToken(token: string, remember: boolean = false) {
  if (remember) {
    localStorage.setItem('unipath_token', token)
  } else {
    sessionStorage.setItem('unipath_token', token)
  }
}

export function getToken(): string | null {
  return localStorage.getItem('unipath_token') ?? sessionStorage.getItem('unipath_token')
}

export function removeToken() {
  localStorage.removeItem('unipath_token')
  sessionStorage.removeItem('unipath_token')
}

import type { ApiErrorData, LoginResponse, Order, OrderPayload, Product, ProductPayload, Role, User, UserPayload } from './types';

const API_BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');
const TOKEN_KEY = 'shop-console:token';
export const session = {
  get: () => sessionStorage.getItem(TOKEN_KEY),
  set: (token: string) => sessionStorage.setItem(TOKEN_KEY, token),
  clear: () => sessionStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
  constructor(public readonly status: number, message: string) { super(message); this.name = 'ApiError'; }
}

function formatError(data: ApiErrorData | null, status: number): string {
  const detail = data?.detail;
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) return detail.map(x => x.msg ?? 'Błąd walidacji').join('; ');
  if (status === 401) return 'Sesja wygasła lub token jest nieprawidłowy.';
  if (status === 403) return 'Brak uprawnień do wykonania tej operacji.';
  return `API zwróciło błąd HTTP ${status}.`;
}

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_BASE) throw new ApiError(0, 'Skonfiguruj VITE_API_URL w pliku .env');
  const headers = new Headers(init.headers);
  if (init.body != null && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  const token = session.get();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  let response: Response;
  try { response = await fetch(`${API_BASE}${path}`, { ...init, headers }); }
  catch { throw new ApiError(0, 'Nie udało się połączyć z API. Sprawdź adres, CORS i połączenie sieciowe.'); }
  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as ApiErrorData | null;
    throw new ApiError(response.status, formatError(data, response.status));
  }
  if (response.status === 204) return undefined as T;
  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}
const json = (body: unknown): RequestInit => ({ method: 'POST', body: JSON.stringify(body) });
export const api = {
  health: () => request<unknown>('/health'),
  login: (email: string, password: string) => request<LoginResponse>('/public/login', json({ email, password })),
  register: (payload: UserPayload) => request<void>('/public/register', json(payload)),
  products: {
    list: () => request<Product[]>('/products'),
    create: (data: ProductPayload) => request<Product>('/products', json(data)),
    update: (id: string, data: ProductPayload) => request<Product>(`/products/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(data) }),
    remove: (id: string) => request<void>(`/products/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  },
  orders: {
    list: () => request<Order[]>('/orders'),
    create: (data: OrderPayload) => request<Order>('/orders', json(data)),
    update: (id: string, data: OrderPayload) => request<Order>(`/orders/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(data) }),
    remove: (id: string) => request<void>(`/orders/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  },
  users: {
    list: () => request<User[]>('/users'),
    create: (data: UserPayload) => request<User>('/users', json(data)),
    remove: (id: string) => request<void>(`/users/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    roles: (id: string) => request<Role[]>(`/users/${encodeURIComponent(id)}/roles`),
    assignRole: (userId: string, roleId: string) => request<void>(`/users/${encodeURIComponent(userId)}/roles/${encodeURIComponent(roleId)}`, { method: 'POST' }),
    unassignRole: (userId: string, roleId: string) => request<void>(`/users/${encodeURIComponent(userId)}/roles/${encodeURIComponent(roleId)}`, { method: 'DELETE' }),
  },
  roles: {
    list: () => request<Role[]>('/roles'),
    create: (role: string) => request<Role>('/roles', json({ role })),
    remove: (id: string) => request<void>(`/roles/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  },
};

export type UUID = string;
export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  quantity_stock: number;
  is_available?: boolean;
};
export type ProductPayload = Omit<Product, 'id' | 'is_available'>;
export type Order = {
  id: UUID;
  total_price: number;
  delivery_date: string | null;
  status: string;
  creation_date?: string;
  items?: unknown[];
};
export type OrderPayload = Pick<Order, 'total_price' | 'delivery_date' | 'status'>;
export type User = { id: UUID; name: string; surname: string; email: string };
export type UserPayload = Omit<User, 'id'> & { password: string };
export type Role = { id: UUID; role: string };
export type LoginResponse = { access_token: string; token_type: string };
export type ApiErrorData = { detail?: string | { msg?: string; loc?: unknown[] }[] };

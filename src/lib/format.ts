export const money = (value: number) => new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(value);
export const date = (value?: string | null) => value ? new Intl.DateTimeFormat('pl-PL', { dateStyle: 'medium' }).format(new Date(value)) : '—';
export const shortId = (id: string) => id.length > 12 ? `${id.slice(0, 8)}…` : id;
export const orderStatus: Record<string, string> = {
  ordered: 'Zamówione', paid: 'Opłacone', shipped: 'Wysłane', delivered: 'Dostarczone', cancelled: 'Anulowane',
};
export const categories: Record<string, string> = { electronics: 'Elektronika', clothes: 'Odzież', food: 'Żywność', books: 'Książki', other: 'Inne' };

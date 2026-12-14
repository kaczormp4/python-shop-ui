import { useQuery } from '@tanstack/react-query';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Boxes, Package, ShoppingBag, Users, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { Card, ErrorState, Loading, PageHeader } from '../components/ui';
import { date, money, orderStatus, shortId } from '../lib/format';
export function Dashboard() {
  const products = useQuery({ queryKey: ['products'], queryFn: api.products.list, retry: 1 });
  const orders = useQuery({ queryKey: ['orders'], queryFn: api.orders.list, retry: 1 });
  const users = useQuery({ queryKey: ['users'], queryFn: api.users.list, retry: 1 });
  const total = orders.data?.reduce((sum, order) => sum + Number(order.total_price), 0) ?? 0;
  const inStock = products.data?.reduce((sum, product) => sum + product.quantity_stock, 0) ?? 0;
  const metrics = [
    { label: 'Łączna wartość zamówień', value: orders.data ? money(total) : '—', icon: Wallet, iconClass:'purple', change: 'Suma wszystkich zamówień', sign: ArrowUpRight },
    { label: 'Produkty', value: products.data?.length.toLocaleString('pl-PL') ?? '—', icon: Package, iconClass:'blue', change: `${inStock} sztuk w magazynie`, sign: ArrowUpRight },
    { label: 'Zamówienia', value: orders.data?.length.toLocaleString('pl-PL') ?? '—', icon: ShoppingBag, iconClass:'orange', change: 'Wszystkie statusy', sign: ArrowUpRight },
    { label: 'Użytkownicy', value: users.data?.length.toLocaleString('pl-PL') ?? '—', icon: Users, iconClass:'green', change: 'Zależnie od uprawnień', sign: ArrowDownRight },
  ];
  return <><PageHeader eyebrow="OVERVIEW / DASHBOARD" title="Przegląd sklepu" description="Wszystko, co ważne w Twoim biznesie. W jednym miejscu."/><div className="stats-grid">{metrics.map(m => <Card key={m.label} className="stat-card"><div className="stat-top"><span>{m.label}</span><div className={`stat-icon ${m.iconClass}`}><m.icon size={20}/></div></div><div className="stat-value">{m.value}</div><div className="stat-meta"><m.sign size={15}/>{m.change}</div></Card>)}</div>
  {(products.isLoading || orders.isLoading) && <Loading/>}
  <div className="dashboard-grid"><Card className="table-card"><div className="card-heading"><div><h2>Ostatnie zamówienia</h2><p>Najnowsze operacje sprzedażowe</p></div><Link to="/orders" className="text-link">Zobacz wszystkie <ArrowRight size={16}/></Link></div>{orders.error ? <ErrorState compact error={orders.error}/> : <div className="table-scroller"><table><thead><tr><th>NUMER</th><th>STATUS</th><th>KWOTA</th><th>DATA</th></tr></thead><tbody>{(orders.data ?? []).slice(0,6).map(order=><tr key={order.id}><td className="id-cell">#{shortId(order.id)}</td><td><span className={`status status-${order.status}`}>{orderStatus[order.status] ?? order.status}</span></td><td className="table-strong">{money(Number(order.total_price))}</td><td className="subtle">{date(order.creation_date)}</td></tr>)}</tbody></table>{orders.data?.length === 0 && <div className="mini-empty">Brak zamówień</div>}</div>}</Card>
  <Card className="quick-card"><div className="card-heading"><div><h2>Szybki dostęp</h2><p>Najczęstsze działania</p></div></div><Link to="/products" className="quick-link"><div className="quick-icon blue"><Package size={20}/></div><div><strong>Katalog produktów</strong><span>Edytuj ofertę i stany magazynowe</span></div><ArrowRight size={17}/></Link><Link to="/orders" className="quick-link"><div className="quick-icon orange"><ShoppingBag size={20}/></div><div><strong>Obsługa zamówień</strong><span>Kontroluj statusy i realizację</span></div><ArrowRight size={17}/></Link><Link to="/users" className="quick-link"><div className="quick-icon purple"><Users size={20}/></div><div><strong>Zarządzanie zespołem</strong><span>Użytkownicy i role</span></div><ArrowRight size={17}/></Link><div className="quick-footer"><Boxes size={18}/> Shop Console · AWS eu-north-1</div></Card></div>
  {users.error && <div className="soft-warning">Statystyka użytkowników: {users.error instanceof Error ? users.error.message : 'Brak uprawnień'}</div>}</>;
}

import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout';
import { session } from './api/client';
import { Auth } from './pages/auth';
import { Dashboard } from './pages/dashboard';
import { Products } from './pages/products';
import { Orders } from './pages/orders';
import { Users } from './pages/users';
import { Roles } from './pages/roles';
import './styles.css';
const client = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 30_000, refetchOnWindowFocus: false } } });
function Protected() { return session.get() ? <Layout/> : <Navigate to="/login" replace/>; }
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><QueryClientProvider client={client}><BrowserRouter><Routes><Route path="/login" element={<Auth type="login"/>}/><Route path="/register" element={<Auth type="register"/>}/><Route element={<Protected/>}><Route index element={<Dashboard/>}/><Route path="products" element={<Products/>}/><Route path="orders" element={<Orders/>}/><Route path="users" element={<Users/>}/><Route path="roles" element={<Roles/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes></BrowserRouter></QueryClientProvider></React.StrictMode>);

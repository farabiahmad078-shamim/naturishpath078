'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Product } from '@/data/products';
export type CartItem = { product: Product; qty: number };
type CartCtx = { items: CartItem[]; add: (p: Product, qty?: number) => void; remove: (slug: string) => void; setQty: (slug: string, qty: number) => void; clear: () => void; count: number; total: number };
const Ctx = createContext<CartCtx>({ items: [], add: () => {}, remove: () => {}, setQty: () => {}, clear: () => {}, count: 0, total: 0 });
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => { try { const raw = localStorage.getItem('naturishpath-cart'); if (raw) setItems(JSON.parse(raw)); } catch {} }, []);
  useEffect(() => { localStorage.setItem('naturishpath-cart', JSON.stringify(items)); }, [items]);
  const add = (p: Product, qty = 1) => setItems(prev => { const f = prev.find(i => i.product.slug === p.slug); if (f) return prev.map(i => i.product.slug === p.slug ? { ...i, qty: i.qty + qty } : i); return [...prev, { product: p, qty }]; });
  const remove = (slug: string) => setItems(prev => prev.filter(i => i.product.slug !== slug));
  const setQty = (slug: string, qty: number) => setItems(prev => qty <= 0 ? prev.filter(i => i.product.slug !== slug) : prev.map(i => i.product.slug === slug ? { ...i, qty } : i));
  const clear = () => setItems([]);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.product.price, 0);
  return <Ctx.Provider value={{ items, add, remove, setQty, clear, count, total }}>{children}</Ctx.Provider>;
}
export const useCart = () => useContext(Ctx);
export type Order = { id: string; name: string; mobile: string; address: string; area: string; payment: string; txn?: string; items: CartItem[]; subtotal: number; delivery: number; total: number; date: string; status: string };
export function saveOrder(o: Order) { try { const raw = localStorage.getItem('naturishpath-orders'); const arr = raw ? JSON.parse(raw) : []; arr.unshift(o); localStorage.setItem('naturishpath-orders', JSON.stringify(arr)); } catch {} }
export function getOrders(): Order[] { try { const raw = localStorage.getItem('naturishpath-orders'); return raw ? JSON.parse(raw) : []; } catch { return []; } }

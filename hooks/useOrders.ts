'use client';
import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { Order } from '@/types';
import { orders as seedOrders } from '@/data/seed';

export function useOrders(customerId?: string) {
  const [localOrders, setLocalOrders] = useLocalStorage<Order[]>('velvra_orders', []);

  const allOrders = useMemo(() => {
    const seed = customerId ? seedOrders.filter(o => o.customerId === customerId) : seedOrders;
    return [...localOrders, ...seed].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [localOrders, customerId]);

  const placeOrder = useCallback((order: Order) => {
    setLocalOrders(prev => [order, ...prev]);
  }, [setLocalOrders]);

  const getOrder = useCallback((orderId: string) => {
    return allOrders.find(o => o.id === orderId) || null;
  }, [allOrders]);

  const updateOrderStatus = useCallback((orderId: string, status: Order['status']) => {
    setLocalOrders(prev => prev.map(o => o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString(),
      timeline: [...o.timeline, { status, timestamp: new Date().toISOString() }] } : o));
  }, [setLocalOrders]);

  return { orders: allOrders, placeOrder, getOrder, updateOrderStatus };
}

export function useRecentlyViewed() {
  const [viewed, setViewed] = useLocalStorage<string[]>('velvra_recently_viewed', []);

  const addViewed = useCallback((productId: string) => {
    setViewed(prev => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 8);
    });
  }, [setViewed]);

  return { viewed, addViewed };
}

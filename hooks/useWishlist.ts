'use client';
import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import toast from 'react-hot-toast';

export function useWishlist() {
  const [items, setItems] = useLocalStorage<string[]>('velvra_wishlist', []);

  const toggle = useCallback((productId: string) => {
    setItems(prev => {
      if (prev.includes(productId)) {
        toast.success('Removed from wishlist');
        return prev.filter(id => id !== productId);
      }
      toast.success('Added to wishlist!');
      return [...prev, productId];
    });
  }, [setItems]);

  const isWishlisted = useCallback((productId: string) => items.includes(productId), [items]);
  const remove = useCallback((productId: string) => setItems(prev => prev.filter(id => id !== productId)), [setItems]);
  const clear = useCallback(() => setItems([]), [setItems]);

  return { items, toggle, isWishlisted, remove, clear, count: items.length };
}

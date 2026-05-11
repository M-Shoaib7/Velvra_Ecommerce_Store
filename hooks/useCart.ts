'use client';
import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { CartItem } from '@/types';
import { SHIPPING_THRESHOLD, SHIPPING_COST } from '@/lib/utils';
import toast from 'react-hot-toast';

export function useCart() {
  const [items, setItems] = useLocalStorage<CartItem[]>('velvra_cart', []);
  const [promoCode, setPromoCode] = useLocalStorage<string>('velvra_promo', '');
  const [promoDiscount, setPromoDiscount] = useLocalStorage<number>('velvra_promo_discount', 0);

  const addItem = useCallback((item: CartItem) => {
    let isUpdate = false;
    setItems(prev => {
      const existing = prev.find(i => i.productId === item.productId && i.color === item.color && i.size === item.size);
      if (existing) {
        isUpdate = true;
        return prev.map(i => i.productId === item.productId && i.color === item.color && i.size === item.size
          ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, item];
    });
    // Call toast after state update, not inside the setter
    setTimeout(() => toast.success(isUpdate ? 'Quantity updated!' : 'Added to bag!'), 0);
  }, [setItems]);

  const removeItem = useCallback((productId: string, color: string, size: string) => {
    setItems(prev => prev.filter(i => !(i.productId === productId && i.color === color && i.size === size)));
    toast.success('Removed from bag');
  }, [setItems]);

  const updateQuantity = useCallback((productId: string, color: string, size: string, quantity: number) => {
    if (quantity < 1) return;
    setItems(prev => prev.map(i => i.productId === productId && i.color === color && i.size === size ? { ...i, quantity } : i));
  }, [setItems]);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode('');
    setPromoDiscount(0);
  }, [setItems, setPromoCode, setPromoDiscount]);

  const applyPromo = useCallback((code: string, subtotal: number): { success: boolean; message: string } => {
    const promoCodes: Record<string, { type: string; value: number; minOrder: number }> = {
      'VELVRA10': { type: 'percentage', value: 10, minOrder: 3000 },
      'EID20': { type: 'percentage', value: 20, minOrder: 5000 },
      'FREESHIP': { type: 'free-shipping', value: 0, minOrder: 0 },
      'WELCOME500': { type: 'fixed', value: 500, minOrder: 2000 },
      'SALE30': { type: 'percentage', value: 30, minOrder: 8000 },
    };
    const promo = promoCodes[code.toUpperCase()];
    if (!promo) return { success: false, message: 'Invalid promo code.' };
    if (subtotal < promo.minOrder) return { success: false, message: `Min order PKR ${promo.minOrder.toLocaleString()} required.` };
    let discount = 0;
    if (promo.type === 'percentage') discount = Math.round(subtotal * promo.value / 100);
    else if (promo.type === 'fixed') discount = promo.value;
    else if (promo.type === 'free-shipping') discount = SHIPPING_COST;
    setPromoCode(code.toUpperCase());
    setPromoDiscount(discount);
    return { success: true, message: `Promo applied! You saved PKR ${discount.toLocaleString()}` };
  }, [setPromoCode, setPromoDiscount]);

  const removePromo = useCallback(() => { setPromoCode(''); setPromoDiscount(0); }, [setPromoCode, setPromoDiscount]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const shipping = subtotal >= SHIPPING_THRESHOLD || promoCode === 'FREESHIP' ? 0 : items.length > 0 ? SHIPPING_COST : 0;
    const total = subtotal + shipping - promoDiscount;
    return { subtotal, shipping, discount: promoDiscount, total, itemCount: items.reduce((s, i) => s + i.quantity, 0) };
  }, [items, promoDiscount, promoCode]);

  return { items, addItem, removeItem, updateQuantity, clearCart, applyPromo, removePromo, promoCode, promoDiscount, ...totals };
}

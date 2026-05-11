'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Trash2, Tag, Check } from 'lucide-react';
import { useUI } from '@/lib/store';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/lib/utils';

export default function CartDrawer() {
  const { cartOpen, setCartOpen } = useUI();
  const { items, removeItem, updateQuantity, applyPromo, removePromo, promoCode, promoDiscount, subtotal, shipping, discount, total, itemCount } = useCart();
  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ text: string; success: boolean } | null>(null);

  const handlePromo = () => {
    const result = applyPromo(promoInput, subtotal);
    setPromoMsg({ text: result.message, success: result.success });
    if (result.success) setPromoInput('');
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#0D0D0D] border-l border-[#1A1A1A] flex flex-col shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#1A1A1A]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-[#C9A84C]" />
                <h2 className="text-sm tracking-widest uppercase text-[#FAF7F2]">Your Bag</h2>
                {itemCount > 0 && <span className="bg-[#C9A84C] text-[#080808] text-xs px-2 py-0.5 rounded-full font-medium">{itemCount}</span>}
              </div>
              <button onClick={() => setCartOpen(false)} className="text-[#8A8A8A] hover:text-[#FAF7F2] transition-colors"><X size={20} /></button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                  <ShoppingBag size={48} className="text-[#2A2A2A]" />
                  <div>
                    <p className="text-[#FAF7F2] text-sm mb-1">Your bag is empty</p>
                    <p className="text-[#8A8A8A] text-xs">Add items to start shopping</p>
                  </div>
                  <button onClick={() => setCartOpen(false)}
                    className="px-6 py-2.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase hover:bg-[#DFC078] transition-colors rounded">
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item, idx) => (
                    <motion.div key={`${item.productId}-${item.color}-${item.size}`}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
                      className="flex gap-3 pb-4 border-b border-[#1A1A1A]">
                      <Link href={`/products/${item.slug}`} onClick={() => setCartOpen(false)}
                        className="w-16 h-20 relative rounded overflow-hidden flex-shrink-0 bg-[#1A1A1A]">
                        <Image src={item.image} alt={item.productName} fill className="object-cover" sizes="64px" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] text-[#8A8A8A] uppercase tracking-wider mb-0.5">{item.brand}</p>
                        <Link href={`/products/${item.slug}`} onClick={() => setCartOpen(false)}
                          className="text-xs text-[#FAF7F2] hover:text-[#C9A84C] transition-colors line-clamp-2 leading-snug">{item.productName}</Link>
                        <p className="text-[10px] text-[#8A8A8A] mt-1">{item.color} · {item.size}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-[#2A2A2A] rounded">
                            <button onClick={() => updateQuantity(item.productId, item.color, item.size, item.quantity - 1)}
                              className="p-1.5 text-[#8A8A8A] hover:text-[#FAF7F2] disabled:opacity-30" disabled={item.quantity <= 1}>
                              <Minus size={12} />
                            </button>
                            <span className="w-6 text-center text-xs text-[#FAF7F2]">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.productId, item.color, item.size, item.quantity + 1)}
                              className="p-1.5 text-[#8A8A8A] hover:text-[#FAF7F2]">
                              <Plus size={12} />
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm text-[#C9A84C] font-medium">{formatPrice(item.unitPrice * item.quantity)}</p>
                            <button onClick={() => removeItem(item.productId, item.color, item.size)}
                              className="text-[#8A8A8A] hover:text-[#C1121F] transition-colors">
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#1A1A1A] px-6 py-4 space-y-4">
                {/* Promo */}
                {!promoCode ? (
                  <div className="flex gap-2">
                    <div className="flex-1 flex items-center gap-2 border border-[#2A2A2A] rounded px-3 py-2">
                      <Tag size={14} className="text-[#8A8A8A]" />
                      <input value={promoInput} onChange={e => { setPromoInput(e.target.value.toUpperCase()); setPromoMsg(null); }}
                        onKeyDown={e => e.key === 'Enter' && handlePromo()}
                        placeholder="Promo code" className="flex-1 bg-transparent text-xs text-[#FAF7F2] placeholder-[#3A3A3A] outline-none" />
                    </div>
                    <button onClick={handlePromo} className="px-4 py-2 border border-[#C9A84C] text-xs text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#080808] transition-all rounded">Apply</button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded px-3 py-2">
                    <div className="flex items-center gap-2">
                      <Check size={14} className="text-[#C9A84C]" />
                      <span className="text-xs text-[#C9A84C]">{promoCode} applied</span>
                    </div>
                    <button onClick={removePromo} className="text-[#8A8A8A] hover:text-[#FAF7F2]"><X size={12} /></button>
                  </div>
                )}
                {promoMsg && <p className={`text-xs ${promoMsg.success ? 'text-[#2D6A4F]' : 'text-[#C1121F]'}`}>{promoMsg.text}</p>}

                {/* Summary */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#8A8A8A]"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                  {discount > 0 && <div className="flex justify-between text-[#2D6A4F]"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
                  <div className="flex justify-between text-[#8A8A8A]">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium pt-2 border-t border-[#1A1A1A] text-[#FAF7F2]">
                    <span>Total</span><span className="text-[#C9A84C]">{formatPrice(total)}</span>
                  </div>
                </div>

                <Link href="/checkout" onClick={() => setCartOpen(false)}
                  className="block w-full py-3.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase text-center font-semibold hover:bg-[#DFC078] transition-colors rounded">
                  Proceed to Checkout
                </Link>
                <button onClick={() => setCartOpen(false)}
                  className="w-full text-xs text-[#8A8A8A] hover:text-[#FAF7F2] transition-colors py-1">
                  Continue Shopping
                </button>

                {/* Trust badges */}
                <div className="flex items-center justify-center gap-4 text-[10px] text-[#8A8A8A] pt-2 border-t border-[#1A1A1A]">
                  <span>🔒 Secure</span><span>🔄 Returns</span><span>💵 Cash on Delivery</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

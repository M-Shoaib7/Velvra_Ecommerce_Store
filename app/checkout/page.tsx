'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, MapPin, Banknote, CreditCard, Smartphone, Building2, Copy } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/hooks/useAuth';
import { useOrders } from '@/hooks/useOrders';
import { formatPrice, generateId } from '@/lib/utils';
import { Order } from '@/types';
import toast from 'react-hot-toast';

const PAKISTANI_CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Hyderabad', 'Sialkot', 'Gujranwala', 'Bahawalpur', 'Sargodha', 'Sukkur', 'Larkana'];
const CITY_PROVINCE: Record<string, string> = { Karachi: 'Sindh', Lahore: 'Punjab', Islamabad: 'Federal', Rawalpindi: 'Punjab', Faisalabad: 'Punjab', Multan: 'Punjab', Peshawar: 'KPK', Quetta: 'Balochistan', Hyderabad: 'Sindh', Sialkot: 'Punjab', Gujranwala: 'Punjab', Bahawalpur: 'Punjab', Sargodha: 'Punjab', Sukkur: 'Sindh', Larkana: 'Sindh' };

type PaymentMethod = 'cod' | 'easypaisa' | 'jazzcash' | 'bank-transfer' | 'card';
type DeliveryType = 'standard' | 'express' | 'same-day';

const DELIVERY_OPTIONS: { type: DeliveryType; label: string; desc: string; price: number; days: number }[] = [
  { type: 'standard', label: 'Standard Delivery', desc: '3-5 working days', price: 299, days: 5 },
  { type: 'express', label: 'Express Delivery', desc: '1-2 working days', price: 599, days: 2 },
  { type: 'same-day', label: 'Same Day (Karachi)', desc: 'Order before 12pm', price: 999, days: 0 },
];

const PAYMENT_OPTIONS = [
  { method: 'cod' as PaymentMethod, label: 'Cash on Delivery', icon: Banknote, badge: 'Most Popular' },
  { method: 'easypaisa' as PaymentMethod, label: 'EasyPaisa / JazzCash', icon: Smartphone },
  { method: 'bank-transfer' as PaymentMethod, label: 'Bank Transfer', icon: Building2 },
  { method: 'card' as PaymentMethod, label: 'Credit / Debit Card', icon: CreditCard },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, promoCode, promoDiscount, clearCart } = useCart();
  const { user } = useAuth();
  const { placeOrder } = useOrders();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [form, setForm] = useState({
    fullName: user?.fullName || '', phone: user?.phone || '', email: user?.email || '',
    address: '', city: 'Karachi', postalCode: '', notes: '',
  });
  const [deliveryType, setDeliveryType] = useState<DeliveryType>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '' });

  const selectedDelivery = DELIVERY_OPTIONS.find(d => d.type === deliveryType)!;
  const shipping = subtotal >= 5000 || promoCode === 'FREESHIP' ? 0 : (deliveryType === 'standard' ? 299 : deliveryType === 'express' ? 599 : 999);
  const total = subtotal + shipping - promoDiscount;

  const updateForm = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  const handlePlaceOrder = async () => {
    if (!form.fullName || !form.phone || !form.address || !form.city) { toast.error('Please fill all required fields'); return; }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1200));
    const id = `VLV-ORD-${generateId('').slice(0, 8)}`;
    const order: Order = {
      id, customerId: user?.id, guestEmail: !user ? form.email : undefined,
      items: items.map(i => ({ productId: i.productId, productName: i.productName, brand: i.brand, image: i.image, color: i.color, size: i.size, quantity: i.quantity, unitPrice: i.unitPrice, subtotal: i.unitPrice * i.quantity })),
      pricing: { subtotal, discount: promoDiscount, promoCode: promoCode || undefined, shipping, total },
      delivery: { fullName: form.fullName, phone: form.phone, email: form.email, address: form.address, city: form.city, province: CITY_PROVINCE[form.city] || 'Punjab', postalCode: form.postalCode, type: deliveryType, estimatedDays: selectedDelivery.days },
      payment: { method: paymentMethod, status: paymentMethod === 'cod' ? 'pending' : 'paid' },
      status: 'pending',
      timeline: [{ status: 'Order Placed', timestamp: new Date().toISOString(), note: 'Order confirmed' }],
      notes: form.notes || undefined,
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    };
    placeOrder(order);
    clearCart();
    setOrderId(id);
    setStep(3);
    setSubmitting(false);
  };

  const steps = ['Delivery', 'Payment', 'Confirmation'];

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl text-[#FAF7F2] mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>Checkout</h1>

        {/* Steps Progress */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-all ${step > i + 1 ? 'bg-[#2D6A4F] text-white' : step === i + 1 ? 'bg-[#C9A84C] text-[#080808]' : 'bg-[#1A1A1A] text-[#8A8A8A]'}`}>
                {step > i + 1 ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-xs tracking-wider ${step === i + 1 ? 'text-[#FAF7F2]' : 'text-[#8A8A8A]'}`}>{s}</span>
              {i < steps.length - 1 && <ChevronRight size={14} className="text-[#2A2A2A] mx-1" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <div>
            <AnimatePresence mode="wait">
              {/* Step 1 — Delivery */}
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <h2 className="text-sm tracking-widest uppercase text-[#C9A84C]">Delivery Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { key: 'fullName', label: 'Full Name *', type: 'text', placeholder: 'Your full name' },
                      { key: 'phone', label: 'Phone Number *', type: 'tel', placeholder: '03xxxxxxxxx' },
                      { key: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
                      { key: 'address', label: 'Address *', type: 'text', placeholder: 'Street address, area' },
                      { key: 'postalCode', label: 'Postal Code', type: 'text', placeholder: '75000' },
                    ].map(({ key, label, type, placeholder }) => (
                      <div key={key} className={key === 'address' ? 'md:col-span-2' : ''}>
                        <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">{label}</label>
                        <input type={type} value={form[key as keyof typeof form]} onChange={e => updateForm(key, e.target.value)}
                          placeholder={placeholder}
                          className="w-full bg-[#0D0D0D] border border-[#2A2A2A] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded transition-colors" />
                      </div>
                    ))}
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">City *</label>
                      <select value={form.city} onChange={e => updateForm('city', e.target.value)}
                        className="w-full bg-[#0D0D0D] border border-[#2A2A2A] px-4 py-3 text-sm text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded transition-colors">
                        {PAKISTANI_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Delivery Type */}
                  <div>
                    <h3 className="text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-3">Delivery Method</h3>
                    <div className="space-y-2">
                      {DELIVERY_OPTIONS.map(opt => (
                        <label key={opt.type} className={`flex items-center justify-between p-4 border rounded cursor-pointer transition-all ${deliveryType === opt.type ? 'border-[#C9A84C] bg-[#C9A84C]/5' : 'border-[#1A1A1A] hover:border-[#2A2A2A]'} ${opt.type === 'same-day' && form.city !== 'Karachi' ? 'opacity-40 cursor-not-allowed' : ''}`}>
                          <div className="flex items-center gap-3">
                            <input type="radio" name="delivery" value={opt.type} checked={deliveryType === opt.type}
                              disabled={opt.type === 'same-day' && form.city !== 'Karachi'}
                              onChange={() => setDeliveryType(opt.type)} className="accent-[#C9A84C]" />
                            <div>
                              <p className="text-sm text-[#FAF7F2]">{opt.label}</p>
                              <p className="text-xs text-[#8A8A8A]">{opt.desc}</p>
                            </div>
                          </div>
                          <span className="text-sm text-[#C9A84C] font-medium">{subtotal >= 5000 && opt.type === 'standard' ? 'FREE' : formatPrice(opt.price)}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Order Note (optional)</label>
                    <textarea value={form.notes} onChange={e => updateForm('notes', e.target.value)} rows={3} placeholder="Any special instructions..."
                      className="w-full bg-[#0D0D0D] border border-[#2A2A2A] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded resize-none" />
                  </div>

                  <button onClick={() => setStep(2)}
                    className="w-full py-4 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">
                    Continue to Payment →
                  </button>
                </motion.div>
              )}

              {/* Step 2 — Payment */}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <h2 className="text-sm tracking-widest uppercase text-[#C9A84C]">Payment Method</h2>
                  <div className="space-y-3">
                    {PAYMENT_OPTIONS.map(({ method, label, icon: Icon, badge }) => (
                      <label key={method} className={`flex items-center gap-4 p-4 border rounded cursor-pointer transition-all ${paymentMethod === method ? 'border-[#C9A84C] bg-[#C9A84C]/5' : 'border-[#1A1A1A] hover:border-[#2A2A2A]'}`}>
                        <input type="radio" name="payment" value={method} checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} className="accent-[#C9A84C]" />
                        <Icon size={18} className={paymentMethod === method ? 'text-[#C9A84C]' : 'text-[#8A8A8A]'} />
                        <div className="flex-1">
                          <p className="text-sm text-[#FAF7F2]">{label}</p>
                          {method === 'cod' && <p className="text-xs text-[#8A8A8A]">Pay when your order arrives</p>}
                        </div>
                        {badge && <span className="text-[10px] bg-[#C9A84C]/20 text-[#C9A84C] px-2 py-0.5 rounded-full border border-[#C9A84C]/30">{badge}</span>}
                      </label>
                    ))}
                  </div>

                  {/* Card fields */}
                  {paymentMethod === 'card' && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-3 border-t border-[#1A1A1A] pt-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest text-[#8A8A8A] mb-1.5">Card Number</label>
                        <input type="text" maxLength={19} value={cardDetails.number} onChange={e => setCardDetails(p => ({ ...p, number: e.target.value }))}
                          placeholder="0000 0000 0000 0000"
                          className="w-full bg-[#0D0D0D] border border-[#2A2A2A] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded" />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] uppercase tracking-widest text-[#8A8A8A] mb-1.5">Expiry</label>
                          <input type="text" placeholder="MM/YY" maxLength={5} value={cardDetails.expiry} onChange={e => setCardDetails(p => ({ ...p, expiry: e.target.value }))}
                            className="w-full bg-[#0D0D0D] border border-[#2A2A2A] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded" />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-widest text-[#8A8A8A] mb-1.5">CVV</label>
                          <input type="password" maxLength={4} placeholder="•••" value={cardDetails.cvv} onChange={e => setCardDetails(p => ({ ...p, cvv: e.target.value }))}
                            className="w-full bg-[#0D0D0D] border border-[#2A2A2A] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div className="flex gap-3">
                    <button onClick={() => setStep(1)} className="flex-1 py-4 border border-[#2A2A2A] text-xs text-[#8A8A8A] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all rounded">← Back</button>
                    <button onClick={handlePlaceOrder} disabled={submitting}
                      className="flex-1 py-4 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded disabled:opacity-60">
                      {submitting ? 'Placing Order...' : 'Place Order →'}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3 — Confirmation */}
              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8 space-y-6">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-20 h-20 bg-[#2D6A4F] rounded-full flex items-center justify-center mx-auto">
                    <Check size={36} className="text-white" />
                  </motion.div>
                  <div>
                    <h2 className="text-3xl text-[#FAF7F2] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>Order Placed!</h2>
                    <p className="text-[#8A8A8A] text-sm">Thank you for shopping with Velvra. Your order is confirmed.</p>
                  </div>
                  <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-4 inline-block">
                    <p className="text-[10px] text-[#8A8A8A] tracking-widest uppercase mb-1">Order ID</p>
                    <div className="flex items-center gap-2">
                      <span className="text-lg text-[#C9A84C]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{orderId}</span>
                      <button onClick={() => { navigator.clipboard.writeText(orderId); toast.success('Copied!'); }}
                        className="text-[#8A8A8A] hover:text-[#C9A84C]"><Copy size={14} /></button>
                    </div>
                  </div>
                  <div className="text-sm text-[#8A8A8A] space-y-1">
                    <p>Estimated delivery: <span className="text-[#FAF7F2]">{selectedDelivery.days} working days</span></p>
                    <p>Delivering to: <span className="text-[#FAF7F2]">{form.city}</span></p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button onClick={() => router.push(`/orders/${orderId}`)}
                      className="px-6 py-3 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">
                      Track Your Order
                    </button>
                    <Link href="/shop" className="px-6 py-3 border border-[#2A2A2A] text-xs text-[#FAF7F2] hover:border-[#C9A84C] transition-colors rounded text-center">
                      Continue Shopping
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary sidebar */}
          {step < 3 && (
            <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5 h-fit sticky top-28">
              <h3 className="text-xs tracking-widest uppercase text-[#8A8A8A] mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4 max-h-52 overflow-y-auto">
                {items.map(item => (
                  <div key={`${item.productId}-${item.color}-${item.size}`} className="flex gap-3 text-xs">
                    <div className="w-10 h-12 relative rounded overflow-hidden flex-shrink-0 bg-[#111]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#FAF7F2] line-clamp-1">{item.productName}</p>
                      <p className="text-[#8A8A8A]">{item.color} · {item.size} · ×{item.quantity}</p>
                    </div>
                    <p className="text-[#FAF7F2] flex-shrink-0">{formatPrice(item.unitPrice * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-1.5 text-xs border-t border-[#1A1A1A] pt-3">
                <div className="flex justify-between text-[#8A8A8A]"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                {promoDiscount > 0 && <div className="flex justify-between text-[#2D6A4F]"><span>Discount</span><span>-{formatPrice(promoDiscount)}</span></div>}
                <div className="flex justify-between text-[#8A8A8A]"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
                <div className="flex justify-between font-medium text-sm pt-2 border-t border-[#1A1A1A] text-[#FAF7F2]">
                  <span>Total</span><span className="text-[#C9A84C]">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

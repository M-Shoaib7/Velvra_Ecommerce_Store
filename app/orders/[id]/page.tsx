'use client';
import { use } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Clock, Package, Truck, MapPin, Phone, ArrowLeft, Copy } from 'lucide-react';
import { useOrders } from '@/hooks/useOrders';
import { formatPrice, formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

const STATUS_STEPS = [
  { key: 'pending', label: 'Order Placed', desc: 'Your order has been confirmed', icon: Check },
  { key: 'processing', label: 'Processing', desc: 'Your items are being prepared', icon: Clock },
  { key: 'packed', label: 'Packed', desc: 'Order packed and ready for dispatch', icon: Package },
  { key: 'shipped', label: 'Shipped', desc: 'Order handed to delivery partner', icon: Truck },
  { key: 'out-for-delivery', label: 'Out for Delivery', desc: 'Your order is on the way', icon: Truck },
  { key: 'delivered', label: 'Delivered', desc: 'Order delivered successfully', icon: Check },
];

const STATUS_INDEX: Record<string, number> = {
  pending: 0, processing: 1, packed: 2, shipped: 3, 'out-for-delivery': 4, delivered: 5, cancelled: -1, returned: -1,
};

const STATUS_COLORS: Record<string, string> = {
  pending: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
  processing: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
  packed: 'text-purple-400 bg-purple-400/10 border-purple-400/30',
  shipped: 'text-[#C9A84C] bg-[#C9A84C]/10 border-[#C9A84C]/30',
  'out-for-delivery': 'text-orange-400 bg-orange-400/10 border-orange-400/30',
  delivered: 'text-[#2D6A4F] bg-[#2D6A4F]/10 border-[#2D6A4F]/30',
  cancelled: 'text-[#C1121F] bg-[#C1121F]/10 border-[#C1121F]/30',
  returned: 'text-gray-400 bg-gray-400/10 border-gray-400/30',
};

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { getOrder } = useOrders();
  const order = getOrder(id);

  if (!order) {
    return (
      <div className="min-h-screen bg-[#080808] pt-40 flex flex-col items-center justify-center gap-4">
        <p className="text-[#8A8A8A]">Order not found.</p>
        <Link href="/orders" className="text-xs text-[#C9A84C] border border-[#C9A84C]/30 px-6 py-3 hover:bg-[#C9A84C] hover:text-[#080808] transition-all">My Orders</Link>
      </div>
    );
  }

  const currentStep = STATUS_INDEX[order.status] ?? 0;
  const statusClass = STATUS_COLORS[order.status] || STATUS_COLORS.pending;

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
          <div>
            <Link href="/orders" className="flex items-center gap-2 text-xs text-[#8A8A8A] hover:text-[#C9A84C] mb-3 transition-colors">
              <ArrowLeft size={14} /> My Orders
            </Link>
            <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Order Details</h1>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-sm text-[#8A8A8A]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{order.id}</span>
              <button onClick={() => { navigator.clipboard.writeText(order.id); toast.success('Copied!'); }}
                className="text-[#8A8A8A] hover:text-[#C9A84C] transition-colors"><Copy size={13} /></button>
              <span className={`text-[10px] px-3 py-1 rounded-full border uppercase tracking-widest ${statusClass}`}>{order.status.replace(/-/g, ' ')}</span>
            </div>
            <p className="text-xs text-[#8A8A8A] mt-1">Placed on {formatDate(order.createdAt)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Timeline */}
            {order.status !== 'cancelled' && order.status !== 'returned' && (
              <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-6">
                <h2 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-6">Order Timeline</h2>
                <div className="space-y-0">
                  {STATUS_STEPS.map((step, i) => {
                    const done = i <= currentStep;
                    const active = i === currentStep;
                    const Icon = step.icon;
                    return (
                      <div key={step.key} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <motion.div
                            initial={active ? { scale: 0.8 } : {}}
                            animate={active ? { scale: [0.8, 1.1, 1] } : {}}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${done ? 'bg-[#C9A84C]' : 'bg-[#1A1A1A] border border-[#2A2A2A]'}`}>
                            <Icon size={14} className={done ? 'text-[#080808]' : 'text-[#3A3A3A]'} />
                          </motion.div>
                          {i < STATUS_STEPS.length - 1 && (
                            <div className={`w-0.5 h-12 ${i < currentStep ? 'bg-[#C9A84C]' : 'bg-[#1A1A1A]'}`} />
                          )}
                        </div>
                        <div className="pb-10">
                          <p className={`text-sm font-medium ${done ? 'text-[#FAF7F2]' : 'text-[#3A3A3A]'}`}>{step.label}</p>
                          <p className={`text-xs mt-0.5 ${done ? 'text-[#8A8A8A]' : 'text-[#2A2A2A]'}`}>{step.desc}</p>
                          {done && order.timeline[i] && (
                            <p className="text-[10px] text-[#C9A84C] mt-1">{formatDate(order.timeline[i].timestamp)}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Items */}
            <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-6">
              <h2 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5">Items Ordered ({order.items.length})</h2>
              <div className="space-y-4">
                {order.items.map((item, i) => (
                  <div key={i} className="flex gap-4 pb-4 border-b border-[#1A1A1A] last:border-0 last:pb-0">
                    <div className="w-14 h-18 relative rounded overflow-hidden flex-shrink-0 bg-[#111]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-[#8A8A8A] uppercase tracking-wider">{item.brand}</p>
                      <p className="text-sm text-[#FAF7F2] line-clamp-2">{item.productName}</p>
                      <p className="text-xs text-[#8A8A8A] mt-1">{item.color} · Size {item.size} · ×{item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#FAF7F2]">{formatPrice(item.subtotal)}</p>
                      <p className="text-xs text-[#8A8A8A]">{formatPrice(item.unitPrice)} each</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help */}
            <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-6">
              <h2 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-4">Need Help?</h2>
              <div className="flex flex-wrap gap-3">
                {(order.status === 'pending' || order.status === 'processing') && (
                  <button onClick={() => toast('Cancel request submitted')}
                    className="px-4 py-2 border border-[#C1121F]/40 text-xs text-[#C1121F] hover:bg-[#C1121F]/10 transition-colors rounded">
                    Cancel Order
                  </button>
                )}
                {order.status === 'delivered' && (
                  <button onClick={() => toast('Return request initiated')}
                    className="px-4 py-2 border border-[#C9A84C]/40 text-xs text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors rounded">
                    Return / Exchange
                  </button>
                )}
                <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#2D6A4F] text-xs text-white hover:bg-green-700 transition-colors rounded flex items-center gap-2">
                  <Phone size={12} /> WhatsApp Support
                </a>
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-5">
            {/* Delivery */}
            <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
              <h3 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-4">Delivery Details</h3>
              <div className="space-y-2 text-xs text-[#8A8A8A]">
                <div className="flex gap-2"><MapPin size={12} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[#FAF7F2] font-medium">{order.delivery.fullName}</p>
                    <p>{order.delivery.address}</p>
                    <p>{order.delivery.city}, {order.delivery.province} {order.delivery.postalCode}</p>
                  </div>
                </div>
                <div className="flex gap-2"><Phone size={12} className="text-[#C9A84C] mt-0.5 flex-shrink-0" /><p>{order.delivery.phone}</p></div>
                {order.delivery.trackingNumber && (
                  <div className="pt-2 border-t border-[#1A1A1A]">
                    <p className="text-[10px] uppercase tracking-wider text-[#8A8A8A] mb-1">Tracking</p>
                    <p className="text-[#C9A84C]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{order.delivery.trackingNumber}</p>
                    {order.delivery.courier && <p className="text-[#8A8A8A]">via {order.delivery.courier}</p>}
                  </div>
                )}
              </div>
            </div>

            {/* Payment */}
            <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
              <h3 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-4">Payment</h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#8A8A8A]"><span>Method</span><span className="capitalize text-[#FAF7F2]">{order.payment.method.replace(/-/g, ' ')}</span></div>
                <div className="flex justify-between text-[#8A8A8A]"><span>Status</span><span className={order.payment.status === 'paid' ? 'text-[#2D6A4F]' : 'text-yellow-400 capitalize'}>{order.payment.status}</span></div>
                <div className="border-t border-[#1A1A1A] pt-2 mt-2 space-y-1.5">
                  <div className="flex justify-between text-[#8A8A8A]"><span>Subtotal</span><span>{formatPrice(order.pricing.subtotal)}</span></div>
                  {order.pricing.discount > 0 && <div className="flex justify-between text-[#2D6A4F]"><span>Discount</span><span>-{formatPrice(order.pricing.discount)}</span></div>}
                  <div className="flex justify-between text-[#8A8A8A]"><span>Shipping</span><span>{order.pricing.shipping === 0 ? 'FREE' : formatPrice(order.pricing.shipping)}</span></div>
                  <div className="flex justify-between font-medium text-sm text-[#FAF7F2] pt-1 border-t border-[#1A1A1A]">
                    <span>Total</span><span className="text-[#C9A84C]">{formatPrice(order.pricing.total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

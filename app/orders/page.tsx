'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package, ChevronRight, ShoppingBag } from 'lucide-react';
import { useOrders } from '@/hooks/useOrders';
import { useAuth } from '@/hooks/useAuth';
import { formatPrice, formatDate } from '@/lib/utils';
import { useState } from 'react';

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

const ALL_STATUSES = ['All', 'pending', 'processing', 'shipped', 'delivered', 'cancelled', 'returned'];

export default function OrdersPage() {
  const { user } = useAuth();
  const { orders } = useOrders(user?.id);
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>My Orders</h1>
          <p className="text-sm text-[#8A8A8A] mt-1">{orders.length} orders placed</p>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {ALL_STATUSES.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-4 py-1.5 text-xs tracking-wider border rounded-full transition-all capitalize ${filter === s ? 'bg-[#C9A84C] text-[#080808] border-[#C9A84C]' : 'border-[#2A2A2A] text-[#8A8A8A] hover:border-[#C9A84C]/40'}`}>
              {s}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag size={48} className="text-[#2A2A2A] mx-auto mb-4" />
            <p className="text-[#8A8A8A] text-sm mb-4">No orders found.</p>
            <Link href="/shop" className="text-xs text-[#C9A84C] border border-[#C9A84C]/30 px-6 py-3 hover:bg-[#C9A84C] hover:text-[#080808] transition-all">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order, i) => (
              <motion.div key={order.id}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                className="bg-[#0D0D0D] border border-[#1A1A1A] rounded hover:border-[#C9A84C]/20 transition-colors">
                <div className="p-5 flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#1A1A1A] rounded-full flex items-center justify-center">
                      <Package size={18} className="text-[#C9A84C]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#FAF7F2]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{order.id}</p>
                      <p className="text-xs text-[#8A8A8A] mt-0.5">{formatDate(order.createdAt)} · {order.items.length} item{order.items.length > 1 ? 's' : ''}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-[#FAF7F2]">{formatPrice(order.pricing.total)}</p>
                      <p className="text-xs text-[#8A8A8A] capitalize">{order.payment.method.replace(/-/g, ' ')}</p>
                    </div>
                    <span className={`text-[10px] px-3 py-1 rounded-full border uppercase tracking-wider ${STATUS_COLORS[order.status] || STATUS_COLORS.pending}`}>
                      {order.status.replace(/-/g, ' ')}
                    </span>
                    <Link href={`/orders/${order.id}`} className="text-[#8A8A8A] hover:text-[#C9A84C] transition-colors">
                      <ChevronRight size={18} />
                    </Link>
                  </div>
                </div>
                {/* Item thumbnails */}
                <div className="px-5 pb-4 flex gap-2 overflow-x-auto">
                  {order.items.map((item, j) => (
                    <div key={j} className="w-10 h-12 rounded overflow-hidden flex-shrink-0 bg-[#111]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

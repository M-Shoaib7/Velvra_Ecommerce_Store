'use client';
import { useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package, ChevronRight, ShoppingBag } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useOrders } from '@/hooks/useOrders';
import { formatPrice, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

const STATUS_COLORS: Record<string, string> = {
  pending: 'text-[#EAB308] bg-[#EAB308]/10 border-[#EAB308]/30',
  processing: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
  packed: 'text-purple-400 bg-purple-400/10 border-purple-400/30',
  shipped: 'text-[#C9A84C] bg-[#C9A84C]/10 border-[#C9A84C]/30',
  'out-for-delivery': 'text-orange-400 bg-orange-400/10 border-orange-400/30',
  delivered: 'text-[#2D6A4F] bg-[#2D6A4F]/10 border-[#2D6A4F]/30',
  cancelled: 'text-[#C1121F] bg-[#C1121F]/10 border-[#C1121F]/30',
  returned: 'text-[#8A8A8A] bg-[#8A8A8A]/10 border-[#8A8A8A]/30',
};

export default function AccountOrdersPage() {
  const { user } = useAuth();
  const { orders } = useOrders(user?.id);

  const sorted = useMemo(() => [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()), [orders]);

  return (
    <div className="min-h-screen bg-[#060606] text-[#FAF7F2] pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>My Orders</h1>
          <p className="text-xs text-[#8A8A8A] mt-1">{sorted.length} orders placed</p>
        </div>

        {sorted.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-center py-24 border border-[#1A1A1A] rounded">
            <ShoppingBag size={40} className="text-[#1A1A1A] mx-auto mb-4" />
            <p className="text-sm text-[#8A8A8A] mb-6">You haven&apos;t placed any orders yet</p>
            <Link href="/shop" className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">
              Start Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {sorted.map((order, i) => (
              <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-[#0A0A0A] border border-[#1A1A1A] rounded p-5 hover:border-[#C9A84C]/20 transition-colors">
                <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
                  <div>
                    <p className="text-xs text-[#FAF7F2] font-medium" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{order.id}</p>
                    <p className="text-[10px] text-[#8A8A8A] mt-0.5">{formatDate(order.createdAt)} · {order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={cn('px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border', STATUS_COLORS[order.status] || 'text-[#8A8A8A] bg-[#8A8A8A]/10 border-[#8A8A8A]/30')}>
                      {order.status.replace(/-/g, ' ')}
                    </span>
                    <span className="text-sm text-[#C9A84C] font-medium">{formatPrice(order.pricing.total)}</span>
                  </div>
                </div>

                {/* Item thumbnails */}
                <div className="flex gap-2 mb-4">
                  {order.items.slice(0, 5).map((item, ii) => (
                    <div key={ii} className="w-12 h-14 rounded overflow-hidden bg-[#1A1A1A] flex-shrink-0">
                      {item.image && <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />}
                    </div>
                  ))}
                  {order.items.length > 5 && (
                    <div className="w-12 h-14 rounded bg-[#1A1A1A] flex items-center justify-center text-[10px] text-[#3A3A3A] flex-shrink-0">
                      +{order.items.length - 5}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs border-t border-[#1A1A1A] pt-3">
                  <div className="flex items-center gap-1 text-[#8A8A8A]">
                    <Package size={12} />
                    <span>{order.delivery.city} · {order.payment.method.toUpperCase()}</span>
                  </div>
                  <Link href={`/orders/${order.id}`} className="flex items-center gap-1 text-[#C9A84C] hover:text-[#DFC078] transition-colors">
                    Track Order<ChevronRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

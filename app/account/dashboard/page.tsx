'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Heart, Gift, MapPin, User, LogOut, ChevronRight, ShoppingBag } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useOrders } from '@/hooks/useOrders';
import { useWishlist } from '@/hooks/useWishlist';
import { formatPrice, formatDate } from '@/lib/utils';

const STATUS_COLORS: Record<string, string> = {
  pending: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
  processing: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
  packed: 'text-purple-400 bg-purple-400/10 border-purple-400/30',
  shipped: 'text-[#C9A84C] bg-[#C9A84C]/10 border-[#C9A84C]/30',
  'out-for-delivery': 'text-orange-400 bg-orange-400/10 border-orange-400/30',
  delivered: 'text-[#2D6A4F] bg-[#2D6A4F]/10 border-[#2D6A4F]/30',
  cancelled: 'text-[#C1121F] bg-[#C1121F]/10 border-[#C1121F]/30',
};

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { orders } = useOrders(user?.id);
  const { count: wishCount } = useWishlist();

  useEffect(() => { if (!user) router.push('/account/login'); }, [user, router]);
  if (!user) return null;

  const recentOrders = orders.slice(0, 3);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  const quickLinks = [
    { label: 'My Orders', desc: `${orders.length} orders`, icon: Package, href: '/account/orders' },
    { label: 'Wishlist', desc: `${wishCount} saved`, icon: Heart, href: '/wishlist' },
    { label: 'Reward Points', desc: `${user.rewardPoints.toLocaleString()} pts`, icon: Gift, href: '/account/rewards' },
    { label: 'Addresses', desc: `${user.addresses.length} saved`, icon: MapPin, href: '/account/addresses' },
    { label: 'My Profile', desc: 'Edit details', icon: User, href: '/account/profile' },
  ];

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-[#8A8A8A] text-sm mb-1">{greeting},</p>
            <h1 className="text-3xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>{user.fullName}</h1>
            <p className="text-xs text-[#8A8A8A] mt-1">Member since {formatDate(user.createdAt)}</p>
          </motion.div>
          <button onClick={() => { logout(); router.push('/'); }}
            className="flex items-center gap-2 text-xs text-[#8A8A8A] hover:text-[#C1121F] transition-colors border border-[#2A2A2A] px-4 py-2 rounded hover:border-[#C1121F]/40">
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Orders', value: orders.length, color: 'text-[#C9A84C]' },
            { label: 'Total Spent', value: formatPrice(user.totalSpent), color: 'text-[#FAF7F2]' },
            { label: 'Reward Points', value: user.rewardPoints.toLocaleString(), color: 'text-[#2D6A4F]' },
            { label: 'Wishlist Items', value: wishCount, color: 'text-[#E8C4B8]' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-4 text-center">
              <p className={`text-xl font-medium ${color}`}>{value}</p>
              <p className="text-[10px] text-[#8A8A8A] tracking-widest uppercase mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
          {quickLinks.map(({ label, desc, icon: Icon, href }) => (
            <Link key={label} href={href}
              className="flex items-center justify-between p-4 bg-[#0D0D0D] border border-[#1A1A1A] rounded hover:border-[#C9A84C]/30 transition-colors group">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#1A1A1A] rounded-full flex items-center justify-center group-hover:bg-[#C9A84C]/10 transition-colors">
                  <Icon size={16} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="text-sm text-[#FAF7F2]">{label}</p>
                  <p className="text-xs text-[#8A8A8A]">{desc}</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-[#3A3A3A] group-hover:text-[#C9A84C] transition-colors" />
            </Link>
          ))}
        </div>

        {/* Recent Orders */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Recent Orders</h2>
            <Link href="/account/orders" className="text-xs text-[#C9A84C] hover:underline">View all →</Link>
          </div>
          {recentOrders.length === 0 ? (
            <div className="text-center py-10 bg-[#0D0D0D] border border-[#1A1A1A] rounded">
              <ShoppingBag size={32} className="text-[#2A2A2A] mx-auto mb-3" />
              <p className="text-[#8A8A8A] text-sm mb-3">No orders yet</p>
              <Link href="/shop" className="text-xs text-[#C9A84C] border border-[#C9A84C]/30 px-5 py-2.5 hover:bg-[#C9A84C] hover:text-[#080808] transition-all rounded">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentOrders.map(order => (
                <Link key={order.id} href={`/orders/${order.id}`}
                  className="flex items-center justify-between p-4 bg-[#0D0D0D] border border-[#1A1A1A] rounded hover:border-[#C9A84C]/20 transition-colors group">
                  <div>
                    <p className="text-sm text-[#FAF7F2]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{order.id}</p>
                    <p className="text-xs text-[#8A8A8A] mt-0.5">{formatDate(order.createdAt)} · {order.items.length} items</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-sm text-[#FAF7F2]">{formatPrice(order.pricing.total)}</p>
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full border uppercase tracking-wider ${STATUS_COLORS[order.status] || STATUS_COLORS.pending}`}>
                      {order.status.replace(/-/g, ' ')}
                    </span>
                    <ChevronRight size={16} className="text-[#3A3A3A] group-hover:text-[#C9A84C] transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

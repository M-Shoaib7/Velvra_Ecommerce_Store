'use client';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Star, ShoppingBag, Heart, MapPin } from 'lucide-react';
import { customers, orders } from '@/data/seed';
import { formatPrice, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

type EnrichedCustomer = typeof customers[0] & { orderCount: number; computedSpent: number };

function CustomerDetailModal({ customer, onClose }: { customer: EnrichedCustomer; onClose: () => void }) {
  const customerOrders = useMemo(() => orders.filter(o => o.customerId === customer.id), [customer.id]);
  const defaultAddr = customer.addresses.find(a => a.isDefault) || customer.addresses[0];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-end p-4">
      <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30 }}
        className="w-full max-w-xl bg-[#0A0A0A] border border-[#1A1A1A] rounded h-full overflow-y-auto">
        <div className="sticky top-0 bg-[#0A0A0A] border-b border-[#1A1A1A] px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-sm text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>{customer.fullName}</h2>
            <p className="text-[10px] text-[#8A8A8A] mt-0.5">{customer.email}</p>
          </div>
          <button onClick={onClose} className="text-[#8A8A8A] hover:text-[#FAF7F2] transition-colors"><X size={16} /></button>
        </div>

        <div className="p-6 space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Orders', value: customerOrders.length, icon: ShoppingBag },
              { label: 'Spent', value: formatPrice(customer.computedSpent), icon: Star },
              { label: 'Points', value: customer.rewardPoints, icon: Star },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-[#111] border border-[#1A1A1A] rounded p-3 text-center">
                <Icon size={14} className="text-[#C9A84C] mx-auto mb-1" />
                <p className="text-sm text-[#FAF7F2] font-medium">{value}</p>
                <p className="text-[10px] text-[#8A8A8A]">{label}</p>
              </div>
            ))}
          </div>

          {/* Profile */}
          <div className="bg-[#111] border border-[#1A1A1A] rounded p-4 space-y-2 text-xs">
            <h3 className="text-[10px] tracking-widest uppercase text-[#C9A84C] mb-3">Profile</h3>
            {[
              ['Phone', customer.phone],
              ['Gender', customer.gender],
              ['Joined', formatDate(customer.createdAt)],
              ['Wishlist Items', customer.wishlist.length],
            ].map(([k, v]) => (
              <div key={String(k)} className="flex justify-between">
                <span className="text-[#8A8A8A]">{k}</span>
                <span className="text-[#FAF7F2] capitalize">{String(v)}</span>
              </div>
            ))}
          </div>

          {/* Address */}
          {defaultAddr && (
            <div className="bg-[#111] border border-[#1A1A1A] rounded p-4 text-xs">
              <h3 className="text-[10px] tracking-widest uppercase text-[#C9A84C] mb-3 flex items-center gap-1"><MapPin size={10} />Default Address</h3>
              <p className="text-[#FAF7F2]">{defaultAddr.address}</p>
              <p className="text-[#8A8A8A]">{defaultAddr.city}, {defaultAddr.province}</p>
            </div>
          )}

          {/* Orders */}
          <div className="bg-[#111] border border-[#1A1A1A] rounded p-4">
            <h3 className="text-[10px] tracking-widest uppercase text-[#C9A84C] mb-3">Order History</h3>
            {customerOrders.length === 0 ? (
              <p className="text-xs text-[#3A3A3A]">No orders yet</p>
            ) : (
              <div className="space-y-2">
                {customerOrders.map(order => (
                  <div key={order.id} className="flex justify-between items-center py-2 border-b border-[#1A1A1A] last:border-0">
                    <div>
                      <p className="text-xs text-[#FAF7F2]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{order.id}</p>
                      <p className="text-[10px] text-[#8A8A8A]">{formatDate(order.createdAt)} · {order.items.length} items</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#C9A84C]">{formatPrice(order.pricing.total)}</p>
                      <p className="text-[10px] text-[#8A8A8A] capitalize">{order.status.replace(/-/g, ' ')}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AdminCustomersPage() {
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState('All');
  const [sortCol, setSortCol] = useState<'name' | 'joined' | 'orders' | 'spent'>('joined');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [detailCustomer, setDetailCustomer] = useState<EnrichedCustomer | null>(null);

  const enriched = useMemo<EnrichedCustomer[]>(() => customers.map(c => {
    const cOrders = orders.filter(o => o.customerId === c.id);
    return { ...c, orderCount: cOrders.length, computedSpent: cOrders.reduce((s, o) => s + o.pricing.total, 0) };
  }), []);

  const filtered = useMemo(() => {
    let list = [...enriched];
    if (search) list = list.filter(c =>
      c.fullName.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
    );
    if (genderFilter !== 'All') list = list.filter(c => c.gender.toLowerCase() === genderFilter);
    list.sort((a, b) => {
      let aVal: number | string = 0, bVal: number | string = 0;
      if (sortCol === 'name') { aVal = a.fullName; bVal = b.fullName; }
      else if (sortCol === 'joined') { aVal = new Date(a.createdAt).getTime(); bVal = new Date(b.createdAt).getTime(); }
      else if (sortCol === 'orders') { aVal = a.orderCount; bVal = b.orderCount; }
      else if (sortCol === 'spent') { aVal = a.computedSpent; bVal = b.computedSpent; }
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return list;
  }, [enriched, search, genderFilter, sortCol, sortDir]);

  const toggleSort = (col: typeof sortCol) => {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('desc'); }
  };

  const initials = (name: string) => name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  const avatarColor = (name: string) => { const h = name.charCodeAt(0) % 360; return `hsl(${h}, 40%, 30%)`; };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Customers</h1>
        <p className="text-xs text-[#8A8A8A] mt-1">{customers.length} registered customers</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A3A3A]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, email, phone..."
            className="w-full bg-[#0D0D0D] border border-[#2A2A2A] pl-9 pr-4 py-2.5 text-xs text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded" />
        </div>
        <select value={genderFilter} onChange={e => setGenderFilter(e.target.value)}
          className="bg-[#0D0D0D] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
          {['All', 'female', 'male'].map(g => <option key={g} value={g}>Gender: {g}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#1A1A1A]">
                {[
                  { label: 'Customer', col: 'name' as const },
                  { label: 'Phone', col: null },
                  { label: 'Gender', col: null },
                  { label: 'Orders', col: 'orders' as const },
                  { label: 'Spent', col: 'spent' as const },
                  { label: 'Points', col: null },
                  { label: 'Wishlist', col: null },
                  { label: 'Joined', col: 'joined' as const },
                  { label: 'Actions', col: null },
                ].map(({ label, col }) => (
                  <th key={label} onClick={col ? () => toggleSort(col) : undefined}
                    className={cn('px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase', col ? 'cursor-pointer hover:text-[#C9A84C]' : '')}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <motion.tr key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.015 }}
                  className="border-b border-[#1A1A1A] hover:bg-[#111] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-medium text-white flex-shrink-0"
                        style={{ background: avatarColor(c.fullName) }}>
                        {initials(c.fullName)}
                      </div>
                      <div>
                        <p className="text-[#FAF7F2] font-medium">{c.fullName}</p>
                        <p className="text-[#3A3A3A]">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#8A8A8A]">{c.phone}</td>
                  <td className="px-4 py-3 text-[#8A8A8A] capitalize">{c.gender}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-[#8A8A8A]"><ShoppingBag size={11} />{c.orderCount}</span>
                  </td>
                  <td className="px-4 py-3 text-[#C9A84C]">{c.computedSpent > 0 ? formatPrice(c.computedSpent) : '—'}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-[#8A8A8A]"><Star size={11} className="text-[#C9A84C]" />{c.rewardPoints}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-[#8A8A8A]"><Heart size={11} />{c.wishlist.length}</span>
                  </td>
                  <td className="px-4 py-3 text-[#3A3A3A]">{formatDate(c.createdAt)}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => setDetailCustomer(c)}
                      className="text-[#8A8A8A] hover:text-[#C9A84C] transition-colors text-[10px] tracking-widest uppercase border border-[#2A2A2A] hover:border-[#C9A84C]/30 px-2 py-1 rounded">
                      View
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#1A1A1A] text-[10px] text-[#8A8A8A]">
          Showing {filtered.length} of {customers.length} customers
        </div>
      </div>

      <AnimatePresence>
        {detailCustomer && <CustomerDetailModal customer={detailCustomer} onClose={() => setDetailCustomer(null)} />}
      </AnimatePresence>
    </div>
  );
}

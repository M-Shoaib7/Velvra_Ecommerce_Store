'use client';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, ChevronUp, X, MessageCircle, Printer, Eye, ChevronRight } from 'lucide-react';
import { orders } from '@/data/seed';
import { formatPrice, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

const STATUS_OPTIONS = ['All', 'pending', 'processing', 'packed', 'shipped', 'out-for-delivery', 'delivered', 'cancelled', 'returned'];
const PAYMENT_OPTIONS = ['All', 'cod', 'easypaisa', 'jazzcash', 'bank-transfer', 'card'];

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

const PAYMENT_LABELS: Record<string, string> = {
  cod: 'COD', easypaisa: 'EasyPaisa', jazzcash: 'JazzCash', 'bank-transfer': 'Bank', card: 'Card'
};

type Order = typeof orders[0];

function OrderDetailModal({ order, onClose }: { order: Order; onClose: () => void }) {
  const [status, setStatus] = useState(order.status);
  const [tracking, setTracking] = useState('');
  const [courier, setCourier] = useState('');
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-start justify-end p-4">
      <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30 }}
        className="w-full max-w-xl bg-[#0A0A0A] border border-[#1A1A1A] rounded h-full overflow-y-auto">
        <div className="sticky top-0 bg-[#0A0A0A] border-b border-[#1A1A1A] px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-sm text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Order Details</h2>
            <p className="text-[10px] text-[#8A8A8A] mt-0.5" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{order.id}</p>
          </div>
          <button onClick={onClose} className="text-[#8A8A8A] hover:text-[#FAF7F2] transition-colors"><X size={16} /></button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status Update */}
          <div className="bg-[#111] border border-[#1A1A1A] rounded p-4 space-y-3">
            <h3 className="text-[10px] tracking-widest uppercase text-[#C9A84C]">Update Status</h3>
            <div className="grid grid-cols-2 gap-2">
              {STATUS_OPTIONS.filter(s => s !== 'All').map(s => (
                <button key={s} onClick={() => setStatus(s as Order['status'])}
                  className={cn('px-3 py-2 text-[10px] rounded border transition-colors capitalize',
                    status === s ? 'bg-[#C9A84C]/10 border-[#C9A84C]/30 text-[#C9A84C]' : 'border-[#2A2A2A] text-[#8A8A8A] hover:border-[#3A3A3A]')}>
                  {s.replace(/-/g, ' ')}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1">Tracking #</label>
                <input value={tracking} onChange={e => setTracking(e.target.value)}
                  placeholder="e.g. TCS-123456" className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
              </div>
              <div>
                <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1">Courier</label>
                <input value={courier} onChange={e => setCourier(e.target.value)}
                  placeholder="e.g. TCS, Leopards" className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1">Internal Note</label>
              <textarea value={note} onChange={e => setNote(e.target.value)} rows={2}
                placeholder="Add a note for team..." className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded resize-none" />
            </div>
            <div className="flex gap-2">
              <button onClick={handleSave}
                className="flex-1 py-2 bg-[#C9A84C] text-[#080808] text-[10px] tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">
                {saved ? 'Saved!' : 'Save Changes'}
              </button>
              <a href={`https://wa.me/92${order.delivery.phone?.replace(/^0/, '')}`} target="_blank" rel="noreferrer"
                className="px-4 py-2 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] text-[10px] tracking-widest uppercase rounded hover:bg-[#25D366]/20 transition-colors flex items-center gap-1">
                <MessageCircle size={12} /> WA
              </a>
              <button onClick={() => window.print()}
                className="px-4 py-2 bg-[#1A1A1A] border border-[#2A2A2A] text-[#8A8A8A] text-[10px] tracking-widest uppercase rounded hover:border-[#3A3A3A] transition-colors flex items-center gap-1">
                <Printer size={12} /> Print
              </button>
            </div>
          </div>

          {/* Customer Info */}
          <div className="bg-[#111] border border-[#1A1A1A] rounded p-4">
            <h3 className="text-[10px] tracking-widest uppercase text-[#C9A84C] mb-3">Delivery Details</h3>
            <div className="space-y-1 text-xs">
              <p className="text-[#FAF7F2] font-medium">{order.delivery.fullName}</p>
              <p className="text-[#8A8A8A]">{order.delivery.phone}</p>
              <p className="text-[#8A8A8A]">{order.delivery.email}</p>
              <p className="text-[#8A8A8A] mt-2">{order.delivery.address}</p>
              <p className="text-[#8A8A8A]">{order.delivery.city}, {order.delivery.province} {order.delivery.postalCode}</p>
            </div>
          </div>

          {/* Items */}
          <div className="bg-[#111] border border-[#1A1A1A] rounded p-4">
            <h3 className="text-[10px] tracking-widest uppercase text-[#C9A84C] mb-3">Items ({order.items.length})</h3>
            <div className="space-y-3">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3 pb-3 border-b border-[#1A1A1A] last:border-0 last:pb-0">
                  <div className="w-10 h-12 bg-[#1A1A1A] rounded overflow-hidden flex-shrink-0">
                    {item.image && <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#FAF7F2] truncate">{item.productName}</p>
                    <p className="text-[10px] text-[#8A8A8A]">{item.color} · {item.size} · Qty: {item.quantity}</p>
                  </div>
                  <p className="text-xs text-[#C9A84C]">{formatPrice(item.subtotal)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-[#111] border border-[#1A1A1A] rounded p-4 space-y-2">
            <h3 className="text-[10px] tracking-widest uppercase text-[#C9A84C] mb-3">Pricing</h3>
            {[
              ['Subtotal', formatPrice(order.pricing.subtotal)],
              ['Shipping', order.pricing.shipping === 0 ? 'Free' : formatPrice(order.pricing.shipping)],
              ...(order.pricing.discount ? [['Discount', `-${formatPrice(order.pricing.discount)}`]] : []),
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-xs">
                <span className="text-[#8A8A8A]">{k}</span>
                <span className="text-[#FAF7F2]">{v}</span>
              </div>
            ))}
            <div className="flex justify-between text-sm pt-2 border-t border-[#1A1A1A]">
              <span className="text-[#FAF7F2] font-medium">Total</span>
              <span className="text-[#C9A84C] font-medium">{formatPrice(order.pricing.total)}</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-[#8A8A8A]">Payment</span>
              <span className="text-[#FAF7F2] uppercase">{PAYMENT_LABELS[order.payment.method] || order.payment.method}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AdminOrdersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [paymentFilter, setPaymentFilter] = useState('All');
  const [sortCol, setSortCol] = useState<'date' | 'total'>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selected, setSelected] = useState<string[]>([]);
  const [detailOrder, setDetailOrder] = useState<Order | null>(null);

  const filtered = useMemo(() => {
    let list = [...orders];
    if (search) list = list.filter(o =>
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.delivery.fullName.toLowerCase().includes(search.toLowerCase()) ||
      o.delivery.city.toLowerCase().includes(search.toLowerCase())
    );
    if (statusFilter !== 'All') list = list.filter(o => o.status === statusFilter);
    if (paymentFilter !== 'All') list = list.filter(o => o.payment.method === paymentFilter);
    list.sort((a, b) => {
      const aVal = sortCol === 'date' ? new Date(a.createdAt).getTime() : a.pricing.total;
      const bVal = sortCol === 'date' ? new Date(b.createdAt).getTime() : b.pricing.total;
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    });
    return list;
  }, [search, statusFilter, paymentFilter, sortCol, sortDir]);

  const toggleSort = (col: typeof sortCol) => {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('desc'); }
  };

  const SortIcon = ({ col }: { col: typeof sortCol }) =>
    sortCol === col ? (sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />) : <ChevronDown size={12} className="opacity-30" />;

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Orders</h1>
          <p className="text-xs text-[#8A8A8A] mt-1">{orders.length} total orders</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#8A8A8A]">
          <span className="w-2 h-2 rounded-full bg-[#EAB308]"></span>
          {orders.filter(o => o.status === 'pending').length} pending
          <span className="w-2 h-2 rounded-full bg-blue-400 ml-2"></span>
          {orders.filter(o => o.status === 'processing').length} processing
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A3A3A]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search order ID, customer, city..."
            className="w-full bg-[#0D0D0D] border border-[#2A2A2A] pl-9 pr-4 py-2.5 text-xs text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded" />
        </div>
        {[
          { label: 'Status', opts: STATUS_OPTIONS, val: statusFilter, set: setStatusFilter },
          { label: 'Payment', opts: PAYMENT_OPTIONS, val: paymentFilter, set: setPaymentFilter },
        ].map(({ label, opts, val, set }) => (
          <select key={label} value={val} onChange={e => set(e.target.value)}
            className="bg-[#0D0D0D] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
            {opts.map(o => <option key={o} value={o}>{label}: {o.replace(/-/g, ' ')}</option>)}
          </select>
        ))}
        {selected.length > 0 && (
          <div className="flex items-center gap-2 px-3 py-2.5 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded text-xs text-[#C9A84C]">
            {selected.length} selected
            <button onClick={() => setSelected([])} className="hover:text-white">×</button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#1A1A1A]">
                <th className="px-4 py-3 text-left">
                  <input type="checkbox" checked={selected.length === filtered.length && filtered.length > 0}
                    onChange={e => setSelected(e.target.checked ? filtered.map(o => o.id) : [])} className="accent-[#C9A84C]" />
                </th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">Order ID</th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">Customer</th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">Items</th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase cursor-pointer hover:text-[#C9A84C]" onClick={() => toggleSort('total')}>
                  <span className="flex items-center gap-1">Total <SortIcon col="total" /></span>
                </th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">Payment</th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">Status</th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">City</th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase cursor-pointer hover:text-[#C9A84C]" onClick={() => toggleSort('date')}>
                  <span className="flex items-center gap-1">Date <SortIcon col="date" /></span>
                </th>
                <th className="px-4 py-3 text-[#8A8A8A] tracking-widest uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order, i) => (
                <motion.tr key={order.id}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.015 }}
                  className={cn('border-b border-[#1A1A1A] hover:bg-[#111] transition-colors', selected.includes(order.id) ? 'bg-[#C9A84C]/5' : '')}>
                  <td className="px-4 py-3">
                    <input type="checkbox" checked={selected.includes(order.id)}
                      onChange={e => setSelected(prev => e.target.checked ? [...prev, order.id] : prev.filter(id => id !== order.id))} className="accent-[#C9A84C]" />
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-[#FAF7F2]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{order.id}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-[#FAF7F2]">{order.delivery.fullName}</p>
                    <p className="text-[#3A3A3A]">{order.delivery.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-[#8A8A8A]">{order.items.length}</td>
                  <td className="px-4 py-3 text-[#C9A84C]">{formatPrice(order.pricing.total)}</td>
                  <td className="px-4 py-3">
                    <span className="text-[#8A8A8A] uppercase text-[10px]">{PAYMENT_LABELS[order.payment.method] || order.payment.method}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border', STATUS_COLORS[order.status] || 'text-[#8A8A8A] bg-[#8A8A8A]/10 border-[#8A8A8A]/30')}>
                      {order.status.replace(/-/g, ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#8A8A8A]">{order.delivery.city}</td>
                  <td className="px-4 py-3 text-[#3A3A3A]">{formatDate(order.createdAt)}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => setDetailOrder(order)}
                      className="flex items-center gap-1 text-[#8A8A8A] hover:text-[#C9A84C] transition-colors mx-auto">
                      <Eye size={13} /><ChevronRight size={10} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#1A1A1A] flex items-center justify-between text-[10px] text-[#8A8A8A]">
          <span>Showing {filtered.length} of {orders.length} orders</span>
          <span>Total value: {formatPrice(filtered.reduce((s, o) => s + o.pricing.total, 0))}</span>
        </div>
      </div>

      {/* Order Detail Slide-over */}
      <AnimatePresence>
        {detailOrder && <OrderDetailModal order={detailOrder} onClose={() => setDetailOrder(null)} />}
      </AnimatePresence>
    </div>
  );
}

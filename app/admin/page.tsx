'use client';
import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShoppingBag, Package, Users, AlertTriangle, RotateCcw, ArrowUp, ArrowDown } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { orders, customers } from '@/data/seed';
import products from '@/data/products';
import { formatPrice, formatDate } from '@/lib/utils';

const STATUS_COLORS: Record<string, string> = {
  pending: '#EAB308', processing: '#3B82F6', packed: '#A855F7',
  shipped: '#C9A84C', 'out-for-delivery': '#F97316', delivered: '#2D6A4F',
  cancelled: '#C1121F', returned: '#6B7280',
};

const CHART_COLORS = ['#C9A84C', '#E8C4B8', '#2D6A4F', '#C1121F', '#8A8A8A', '#3B82F6'];

function StatCard({ label, value, sub, icon: Icon, trend, trendUp }: { label: string; value: string | number; sub?: string; icon: React.ElementType; trend?: string; trendUp?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5 hover:border-[#C9A84C]/20 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="w-9 h-9 bg-[#C9A84C]/10 rounded-lg flex items-center justify-center">
          <Icon size={16} className="text-[#C9A84C]" />
        </div>
        {trend && (
          <span className={`flex items-center gap-1 text-[10px] font-medium ${trendUp ? 'text-[#2D6A4F]' : 'text-[#C1121F]'}`}>
            {trendUp ? <ArrowUp size={10} /> : <ArrowDown size={10} />}{trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-medium text-[#FAF7F2]">{value}</p>
      <p className="text-xs text-[#8A8A8A] mt-1">{label}</p>
      {sub && <p className="text-[10px] text-[#3A3A3A] mt-0.5">{sub}</p>}
    </motion.div>
  );
}

export default function AdminDashboard() {
  const stats = useMemo(() => {
    const now = new Date();
    const thisMonth = orders.filter(o => new Date(o.createdAt).getMonth() === now.getMonth());
    const revenue = thisMonth.reduce((s, o) => s + o.pricing.total, 0);
    const pending = orders.filter(o => o.status === 'pending').length;
    const delivered = orders.filter(o => o.status === 'delivered').length;
    const totalStock = products.reduce((s, p) => s + p.variants.reduce((vs, v) => vs + v.sizes.reduce((ss, sz) => ss + sz.stock, 0), 0), 0);
    const lowStock = products.filter(p => p.variants.reduce((s, v) => s + v.sizes.reduce((ss, sz) => ss + sz.stock, 0), 0) < 10).length;
    const outOfStock = products.filter(p => p.variants.every(v => v.sizes.every(sz => sz.stock === 0))).length;
    const newCustomers = customers.filter(c => new Date(c.createdAt).getMonth() === now.getMonth()).length;
    const avgOrder = orders.length ? Math.round(orders.reduce((s, o) => s + o.pricing.total, 0) / orders.length) : 0;
    return { revenue, pending, delivered, totalOrders: orders.length, totalProducts: products.length, lowStock, outOfStock, totalCustomers: customers.length, newCustomers, avgOrder };
  }, []);

  // Revenue chart — last 12 months
  const revenueData = useMemo(() => {
    const months = Array.from({ length: 12 }, (_, i) => {
      const d = new Date();
      d.setMonth(d.getMonth() - (11 - i));
      return { month: d.toLocaleString('default', { month: 'short' }), revenue: 0, orders: 0 };
    });
    orders.forEach(o => {
      const d = new Date(o.createdAt);
      const diff = (new Date().getFullYear() - d.getFullYear()) * 12 + new Date().getMonth() - d.getMonth();
      if (diff < 12) { months[11 - diff].revenue += o.pricing.total; months[11 - diff].orders++; }
    });
    return months;
  }, []);

  // Category revenue
  const catData = useMemo(() => {
    const cats: Record<string, number> = {};
    orders.forEach(o => o.items.forEach(item => { const prod = products.find(p => p.id === item.productId); if (prod) { cats[prod.category] = (cats[prod.category] || 0) + item.subtotal; } }));
    return Object.entries(cats).map(([name, value]) => ({ name, value }));
  }, []);

  // Top products
  const topProducts = useMemo(() => [...products].sort((a, b) => b.totalSales - a.totalSales).slice(0, 5), []);

  // Status distribution
  const statusData = useMemo(() => {
    const s: Record<string, number> = {};
    orders.forEach(o => { s[o.status] = (s[o.status] || 0) + 1; });
    return Object.entries(s).map(([name, value]) => ({ name, value }));
  }, []);

  const recentOrders = orders.slice(0, 8);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Dashboard</h1>
        <p className="text-xs text-[#8A8A8A] mt-1">{new Date().toLocaleDateString('en-PK', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Revenue This Month" value={formatPrice(stats.revenue)} icon={TrendingUp} trend="12%" trendUp />
        <StatCard label="Total Orders" value={stats.totalOrders} sub={`${stats.pending} pending`} icon={ShoppingBag} trend="8%" trendUp />
        <StatCard label="Total Customers" value={stats.totalCustomers} sub={`${stats.newCustomers} new this month`} icon={Users} trend="5%" trendUp />
        <StatCard label="Avg Order Value" value={formatPrice(stats.avgOrder)} icon={TrendingUp} trend="3%" trendUp />
        <StatCard label="Total Products" value={stats.totalProducts} icon={Package} />
        <StatCard label="Low Stock Items" value={stats.lowStock} icon={AlertTriangle} trend="Warning" trendUp={false} />
        <StatCard label="Out of Stock" value={stats.outOfStock} icon={Package} />
        <StatCard label="Return Rate" value="2.4%" icon={RotateCcw} trend="0.3%" trendUp />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        {/* Revenue Line Chart */}
        <div className="lg:col-span-2 bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
          <h3 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5">Revenue — Last 12 Months</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
              <XAxis dataKey="month" tick={{ fill: '#8A8A8A', fontSize: 10 }} />
              <YAxis tick={{ fill: '#8A8A8A', fontSize: 10 }} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ background: '#0D0D0D', border: '1px solid #2A2A2A', borderRadius: 4 }} labelStyle={{ color: '#FAF7F2' }} itemStyle={{ color: '#C9A84C' }} formatter={(v: unknown) => [`PKR ${Number(v).toLocaleString()}`, 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke="#C9A84C" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Status Donut */}
        <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
          <h3 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5">Order Status</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75} strokeWidth={0}>
                {statusData.map((entry, i) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#0D0D0D', border: '1px solid #2A2A2A' }} labelStyle={{ color: '#FAF7F2' }} />
              <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 10, color: '#8A8A8A' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        {/* Orders Bar */}
        <div className="lg:col-span-2 bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
          <h3 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5">Orders per Month</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
              <XAxis dataKey="month" tick={{ fill: '#8A8A8A', fontSize: 10 }} />
              <YAxis tick={{ fill: '#8A8A8A', fontSize: 10 }} />
              <Tooltip contentStyle={{ background: '#0D0D0D', border: '1px solid #2A2A2A' }} labelStyle={{ color: '#FAF7F2' }} itemStyle={{ color: '#C9A84C' }} />
              <Bar dataKey="orders" fill="#C9A84C" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Donut */}
        <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
          <h3 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5">Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={catData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={65} strokeWidth={0}>
                {catData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#0D0D0D', border: '1px solid #2A2A2A' }} labelStyle={{ color: '#FAF7F2' }} formatter={(v: unknown) => formatPrice(Number(v))} />
              <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 10, color: '#8A8A8A' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Orders */}
        <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xs tracking-widest uppercase text-[#C9A84C]">Recent Orders</h3>
            <a href="/admin/orders" className="text-[10px] text-[#8A8A8A] hover:text-[#C9A84C] transition-colors">View all →</a>
          </div>
          <div className="space-y-2">
            {recentOrders.map(order => (
              <div key={order.id} className="flex items-center justify-between py-2 border-b border-[#1A1A1A] last:border-0">
                <div>
                  <p className="text-xs text-[#FAF7F2]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{order.id}</p>
                  <p className="text-[10px] text-[#8A8A8A]">{order.delivery.fullName} · {formatDate(order.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#FAF7F2]">{formatPrice(order.pricing.total)}</p>
                  <span className="text-[10px] capitalize" style={{ color: STATUS_COLORS[order.status] || '#8A8A8A' }}>{order.status.replace(/-/g, ' ')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xs tracking-widest uppercase text-[#C9A84C]">Top Selling Products</h3>
            <a href="/admin/products" className="text-[10px] text-[#8A8A8A] hover:text-[#C9A84C] transition-colors">View all →</a>
          </div>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="text-xs text-[#3A3A3A] w-4">{i + 1}</span>
                <div className="w-10 h-12 rounded overflow-hidden bg-[#111] flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.variants[0]?.images[0]} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#FAF7F2] truncate">{p.name}</p>
                  <p className="text-[10px] text-[#8A8A8A]">{p.brand} · {p.totalSales} sold</p>
                </div>
                <p className="text-xs text-[#C9A84C]">{formatPrice(p.basePrice)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

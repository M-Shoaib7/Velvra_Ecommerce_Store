'use client';
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Download, TrendingUp, TrendingDown } from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { orders, customers } from '@/data/seed';
import products from '@/data/products';
import { formatPrice } from '@/lib/utils';

const CHART_COLORS = ['#C9A84C', '#E8C4B8', '#2D6A4F', '#C1121F', '#8A8A8A', '#3B82F6', '#A855F7', '#F97316'];

const RANGES = ['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'Last 12 Months', 'All Time'];

function useRangeData(range: string) {
  return useMemo(() => {
    const now = new Date();
    let days = 30;
    if (range === 'Last 7 Days') days = 7;
    else if (range === 'Last 30 Days') days = 30;
    else if (range === 'Last 90 Days') days = 90;
    else if (range === 'Last 12 Months') days = 365;
    else days = 730;

    const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    const rangeOrders = orders.filter(o => new Date(o.createdAt) >= cutoff);

    // Daily revenue for shorter ranges, monthly for longer
    const useMonthly = days > 90;
    const buckets: Record<string, { revenue: number; orders: number; customers: number }> = {};

    if (useMonthly) {
      const count = days > 365 ? 24 : 12;
      for (let i = count - 1; i >= 0; i--) {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        const key = d.toLocaleString('default', { month: 'short', year: '2-digit' });
        buckets[key] = { revenue: 0, orders: 0, customers: 0 };
      }
      rangeOrders.forEach(o => {
        const d = new Date(o.createdAt);
        const key = d.toLocaleString('default', { month: 'short', year: '2-digit' });
        if (buckets[key]) { buckets[key].revenue += o.pricing.total; buckets[key].orders++; }
      });
    } else {
      for (let i = days - 1; i >= 0; i--) {
        const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
        const key = d.toLocaleDateString('en-PK', { month: 'short', day: 'numeric' });
        buckets[key] = { revenue: 0, orders: 0, customers: 0 };
      }
      rangeOrders.forEach(o => {
        const d = new Date(o.createdAt);
        const key = d.toLocaleDateString('en-PK', { month: 'short', day: 'numeric' });
        if (buckets[key]) { buckets[key].revenue += o.pricing.total; buckets[key].orders++; }
      });
    }

    const timeData = Object.entries(buckets).map(([label, v]) => ({ label, ...v }));
    const totalRevenue = rangeOrders.reduce((s, o) => s + o.pricing.total, 0);
    const avgOrder = rangeOrders.length ? Math.round(totalRevenue / rangeOrders.length) : 0;

    // Category breakdown
    const catRevenue: Record<string, number> = {};
    rangeOrders.forEach(o => o.items.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod) catRevenue[prod.category] = (catRevenue[prod.category] || 0) + item.subtotal;
    }));

    // Top products
    const prodSales: Record<string, { name: string; sales: number; revenue: number }> = {};
    rangeOrders.forEach(o => o.items.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod) {
        if (!prodSales[item.productId]) prodSales[item.productId] = { name: prod.name, sales: 0, revenue: 0 };
        prodSales[item.productId].sales += item.quantity;
        prodSales[item.productId].revenue += item.subtotal;
      }
    }));

    const topProducts = Object.values(prodSales).sort((a, b) => b.revenue - a.revenue).slice(0, 8);

    // City breakdown
    const cityOrders: Record<string, number> = {};
    rangeOrders.forEach(o => { cityOrders[o.delivery.city] = (cityOrders[o.delivery.city] || 0) + 1; });
    const topCities = Object.entries(cityOrders).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([city, count]) => ({ city, count }));

    // Status breakdown
    const statusBreak: Record<string, number> = {};
    rangeOrders.forEach(o => { statusBreak[o.status] = (statusBreak[o.status] || 0) + 1; });
    const statusData = Object.entries(statusBreak).map(([name, value]) => ({ name, value }));

    return { timeData, totalRevenue, totalOrders: rangeOrders.length, avgOrder, catRevenue, topProducts, topCities, statusData };
  }, [range]);
}

export default function AdminReportsPage() {
  const [range, setRange] = useState('Last 30 Days');
  const data = useRangeData(range);

  const catData = Object.entries(data.catRevenue).map(([name, value]) => ({ name, value }));

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Reports</h1>
          <p className="text-xs text-[#8A8A8A] mt-1">Analytics & performance insights</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-[#0D0D0D] border border-[#1A1A1A] rounded overflow-hidden">
            {RANGES.map(r => (
              <button key={r} onClick={() => setRange(r)}
                className={`px-3 py-2 text-[10px] tracking-wider uppercase transition-colors ${range === r ? 'bg-[#C9A84C]/10 text-[#C9A84C]' : 'text-[#8A8A8A] hover:text-[#FAF7F2]'}`}>
                {r.replace('Last ', '').replace(' Days', 'd').replace(' Months', 'mo')}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#0D0D0D] border border-[#1A1A1A] text-[#8A8A8A] text-xs hover:border-[#C9A84C]/30 hover:text-[#C9A84C] transition-colors rounded">
            <Download size={13} />Export
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Revenue', value: formatPrice(data.totalRevenue), icon: TrendingUp, up: true },
          { label: 'Orders', value: data.totalOrders, icon: TrendingUp, up: true },
          { label: 'Avg Order Value', value: formatPrice(data.avgOrder), icon: TrendingUp, up: true },
          { label: 'Total Customers', value: customers.length, icon: TrendingDown, up: false },
        ].map(({ label, value, icon: Icon, up }) => (
          <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5 hover:border-[#C9A84C]/20 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 bg-[#C9A84C]/10 rounded-lg flex items-center justify-center">
                <Icon size={14} className="text-[#C9A84C]" />
              </div>
            </div>
            <p className="text-2xl font-medium text-[#FAF7F2]">{value}</p>
            <p className="text-[10px] text-[#8A8A8A] mt-1 tracking-widest uppercase">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Revenue Area Chart */}
      <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5 mb-5">
        <h3 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5">Revenue Over Time</h3>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={data.timeData}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#C9A84C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
            <XAxis dataKey="label" tick={{ fill: '#8A8A8A', fontSize: 10 }} interval="preserveStartEnd" />
            <YAxis tick={{ fill: '#8A8A8A', fontSize: 10 }} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip contentStyle={{ background: '#0D0D0D', border: '1px solid #2A2A2A', borderRadius: 4 }} labelStyle={{ color: '#FAF7F2' }} itemStyle={{ color: '#C9A84C' }} formatter={(v: unknown) => [formatPrice(Number(v)), 'Revenue']} />
            <Area type="monotone" dataKey="revenue" stroke="#C9A84C" strokeWidth={2} fill="url(#revGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        {/* Orders Bar */}
        <div className="lg:col-span-2 bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
          <h3 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5">Orders Volume</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={data.timeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
              <XAxis dataKey="label" tick={{ fill: '#8A8A8A', fontSize: 10 }} interval="preserveStartEnd" />
              <YAxis tick={{ fill: '#8A8A8A', fontSize: 10 }} />
              <Tooltip contentStyle={{ background: '#0D0D0D', border: '1px solid #2A2A2A' }} labelStyle={{ color: '#FAF7F2' }} itemStyle={{ color: '#C9A84C' }} />
              <Bar dataKey="orders" fill="#C9A84C" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie */}
        <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
          <h3 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5">Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={catData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={65} strokeWidth={0}>
                {catData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#0D0D0D', border: '1px solid #2A2A2A' }} formatter={(v: unknown) => formatPrice(Number(v))} />
              <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 10, color: '#8A8A8A' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Top Products */}
        <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
          <h3 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5">Top Products by Revenue</h3>
          <div className="space-y-3">
            {data.topProducts.map((p, i) => {
              const maxRev = data.topProducts[0]?.revenue || 1;
              return (
                <div key={p.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#8A8A8A] truncate flex-1 mr-4"><span className="text-[#3A3A3A] mr-2">{i + 1}.</span>{p.name}</span>
                    <span className="text-[#C9A84C] flex-shrink-0">{formatPrice(p.revenue)}</span>
                  </div>
                  <div className="h-1 bg-[#1A1A1A] rounded-full overflow-hidden">
                    <div className="h-full bg-[#C9A84C] rounded-full" style={{ width: `${(p.revenue / maxRev) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Cities */}
        <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-5">
          <h3 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5">Orders by City</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data.topCities} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#8A8A8A', fontSize: 10 }} />
              <YAxis dataKey="city" type="category" tick={{ fill: '#8A8A8A', fontSize: 10 }} width={70} />
              <Tooltip contentStyle={{ background: '#0D0D0D', border: '1px solid #2A2A2A' }} labelStyle={{ color: '#FAF7F2' }} itemStyle={{ color: '#C9A84C' }} />
              <Bar dataKey="count" fill="#C9A84C" radius={[0, 2, 2, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

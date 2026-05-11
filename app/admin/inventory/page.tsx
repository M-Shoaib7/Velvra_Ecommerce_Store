'use client';
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, AlertTriangle, Package, ChevronDown, ChevronUp } from 'lucide-react';
import products from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';

type StockEntry = {
  productId: string;
  productName: string;
  sku: string;
  brand: string;
  category: string;
  color: string;
  size: string;
  stock: number;
  price: number;
  status: 'in-stock' | 'low' | 'critical' | 'out';
};

function getStatus(stock: number): StockEntry['status'] {
  if (stock === 0) return 'out';
  if (stock < 5) return 'critical';
  if (stock < 10) return 'low';
  return 'in-stock';
}

const STATUS_CONFIG = {
  'in-stock': { label: 'In Stock', color: 'text-[#2D6A4F] bg-[#2D6A4F]/10 border-[#2D6A4F]/30' },
  low: { label: 'Low Stock', color: 'text-orange-400 bg-orange-400/10 border-orange-400/30' },
  critical: { label: 'Critical', color: 'text-[#EAB308] bg-[#EAB308]/10 border-[#EAB308]/30' },
  out: { label: 'Out of Stock', color: 'text-[#C1121F] bg-[#C1121F]/10 border-[#C1121F]/30' },
};

export default function AdminInventoryPage() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortCol, setSortCol] = useState<'stock' | 'name' | 'price'>('stock');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Record<string, number>>({});

  const allEntries: StockEntry[] = useMemo(() => {
    const entries: StockEntry[] = [];
    products.forEach(p => {
      p.variants.forEach(v => {
        v.sizes.forEach(sz => {
          const key = `${p.id}-${v.colorName}-${sz.size}`;
          entries.push({
            productId: p.id,
            productName: p.name,
            sku: `${p.sku}-${v.colorName.slice(0, 3).toUpperCase()}-${sz.size}`,
            brand: p.brand,
            category: p.category,
            color: v.colorName,
            size: sz.size,
            stock: editValues[key] ?? sz.stock,
            price: p.basePrice,
            status: getStatus(editValues[key] ?? sz.stock),
          });
        });
      });
    });
    return entries;
  }, [editValues]);

  const filtered = useMemo(() => {
    let list = [...allEntries];
    if (search) list = list.filter(e =>
      e.productName.toLowerCase().includes(search.toLowerCase()) ||
      e.sku.toLowerCase().includes(search.toLowerCase()) ||
      e.brand.toLowerCase().includes(search.toLowerCase())
    );
    if (catFilter !== 'All') list = list.filter(e => e.category === catFilter);
    if (statusFilter !== 'All') list = list.filter(e => e.status === statusFilter);
    list.sort((a, b) => {
      const aVal = sortCol === 'name' ? a.productName : sortCol === 'price' ? a.price : a.stock;
      const bVal = sortCol === 'name' ? b.productName : sortCol === 'price' ? b.price : b.stock;
      if (typeof aVal === 'string') return sortDir === 'asc' ? (aVal as string).localeCompare(bVal as string) : (bVal as string).localeCompare(aVal as string);
      return sortDir === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });
    return list;
  }, [allEntries, search, catFilter, statusFilter, sortCol, sortDir]);

  const toggleSort = (col: typeof sortCol) => {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('asc'); }
  };

  const SortIcon = ({ col }: { col: typeof sortCol }) =>
    sortCol === col ? (sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />) : <ChevronDown size={12} className="opacity-30" />;

  const summaryStats = useMemo(() => ({
    total: allEntries.reduce((s, e) => s + e.stock, 0),
    out: allEntries.filter(e => e.status === 'out').length,
    critical: allEntries.filter(e => e.status === 'critical').length,
    low: allEntries.filter(e => e.status === 'low').length,
  }), [allEntries]);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Inventory</h1>
        <p className="text-xs text-[#8A8A8A] mt-1">{allEntries.length} SKUs tracked</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Units', value: summaryStats.total.toLocaleString(), icon: Package, color: 'text-[#FAF7F2]' },
          { label: 'Out of Stock', value: summaryStats.out, icon: AlertTriangle, color: 'text-[#C1121F]' },
          { label: 'Critical (< 5)', value: summaryStats.critical, icon: AlertTriangle, color: 'text-[#EAB308]' },
          { label: 'Low Stock (< 10)', value: summaryStats.low, icon: AlertTriangle, color: 'text-orange-400' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon size={14} className={color} />
              <span className={cn('text-2xl font-medium', color)}>{value}</span>
            </div>
            <p className="text-[10px] text-[#8A8A8A] tracking-widest uppercase">{label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A3A3A]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search product, SKU, brand..."
            className="w-full bg-[#0D0D0D] border border-[#2A2A2A] pl-9 pr-4 py-2.5 text-xs text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded" />
        </div>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)}
          className="bg-[#0D0D0D] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
          {['All', 'Women', 'Men', 'Kids', 'Accessories'].map(c => <option key={c} value={c}>Category: {c}</option>)}
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="bg-[#0D0D0D] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
          {['All', 'in-stock', 'low', 'critical', 'out'].map(s => <option key={s} value={s}>Status: {s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#1A1A1A]">
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase cursor-pointer hover:text-[#C9A84C]" onClick={() => toggleSort('name')}>
                  <span className="flex items-center gap-1">Product <SortIcon col="name" /></span>
                </th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">SKU</th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">Color / Size</th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase cursor-pointer hover:text-[#C9A84C]" onClick={() => toggleSort('price')}>
                  <span className="flex items-center gap-1">Price <SortIcon col="price" /></span>
                </th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase cursor-pointer hover:text-[#C9A84C]" onClick={() => toggleSort('stock')}>
                  <span className="flex items-center gap-1">Stock <SortIcon col="stock" /></span>
                </th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">Status</th>
                <th className="px-4 py-3 text-[#8A8A8A] tracking-widest uppercase">Edit</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 100).map((entry, i) => {
                const key = `${entry.productId}-${entry.color}-${entry.size}`;
                const isEditing = editingKey === key;
                return (
                  <motion.tr key={key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.01 }}
                    className="border-b border-[#1A1A1A] hover:bg-[#111] transition-colors">
                    <td className="px-4 py-3">
                      <p className="text-[#FAF7F2] truncate max-w-[180px]">{entry.productName}</p>
                      <p className="text-[#3A3A3A]">{entry.brand} · {entry.category}</p>
                    </td>
                    <td className="px-4 py-3 text-[#8A8A8A]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{entry.sku}</td>
                    <td className="px-4 py-3">
                      <p className="text-[#8A8A8A]">{entry.color}</p>
                      <p className="text-[#3A3A3A]">Size: {entry.size}</p>
                    </td>
                    <td className="px-4 py-3 text-[#8A8A8A]">{formatPrice(entry.price)}</td>
                    <td className="px-4 py-3">
                      {isEditing ? (
                        <input type="number" min={0}
                          defaultValue={entry.stock}
                          autoFocus
                          onBlur={e => {
                            setEditValues(prev => ({ ...prev, [key]: Number(e.target.value) }));
                            setEditingKey(null);
                          }}
                          onKeyDown={e => {
                            if (e.key === 'Enter') {
                              setEditValues(prev => ({ ...prev, [key]: Number((e.target as HTMLInputElement).value) }));
                              setEditingKey(null);
                            }
                            if (e.key === 'Escape') setEditingKey(null);
                          }}
                          className="w-16 bg-[#1A1A1A] border border-[#C9A84C]/50 px-2 py-1 text-[#FAF7F2] outline-none rounded text-center" />
                      ) : (
                        <span className={cn('font-medium', entry.status === 'out' ? 'text-[#C1121F]' : entry.status === 'critical' ? 'text-[#EAB308]' : entry.status === 'low' ? 'text-orange-400' : 'text-[#2D6A4F]')}>
                          {entry.stock}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn('px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border', STATUS_CONFIG[entry.status].color)}>
                        {STATUS_CONFIG[entry.status].label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={() => setEditingKey(key)}
                        className="text-[10px] text-[#8A8A8A] hover:text-[#C9A84C] border border-[#2A2A2A] hover:border-[#C9A84C]/30 px-2 py-1 rounded transition-colors">
                        Edit
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#1A1A1A] flex items-center justify-between text-[10px] text-[#8A8A8A]">
          <span>Showing {Math.min(filtered.length, 100)} of {filtered.length} entries</span>
          {filtered.length > 100 && <span className="text-[#3A3A3A]">Use filters to narrow results</span>}
        </div>
      </div>
    </div>
  );
}

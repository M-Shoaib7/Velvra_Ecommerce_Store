'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, Plus, Edit, Trash2, Archive, Eye, ChevronUp, ChevronDown } from 'lucide-react';
import products from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';

export default function AdminProductsPage() {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortCol, setSortCol] = useState<'name' | 'price' | 'stock' | 'sales'>('sales');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()));
    if (catFilter !== 'All') list = list.filter(p => p.category === catFilter);
    if (statusFilter !== 'All') list = list.filter(p => p.status === statusFilter);
    list.sort((a, b) => {
      let aVal: number | string = 0, bVal: number | string = 0;
      if (sortCol === 'name') { aVal = a.name; bVal = b.name; }
      else if (sortCol === 'price') { aVal = a.basePrice; bVal = b.basePrice; }
      else if (sortCol === 'stock') {
        aVal = a.variants.reduce((s, v) => s + v.sizes.reduce((ss, sz) => ss + sz.stock, 0), 0);
        bVal = b.variants.reduce((s, v) => s + v.sizes.reduce((ss, sz) => ss + sz.stock, 0), 0);
      }
      else if (sortCol === 'sales') { aVal = a.totalSales; bVal = b.totalSales; }
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return list;
  }, [search, catFilter, statusFilter, sortCol, sortDir]);

  const toggleSort = (col: typeof sortCol) => {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('desc'); }
  };

  const SortIcon = ({ col }: { col: typeof sortCol }) => (
    sortCol === col ? (sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />) : <ChevronDown size={12} className="opacity-30" />
  );

  const getStockColor = (stock: number) => stock === 0 ? 'text-[#C1121F]' : stock < 5 ? 'text-[#EAB308]' : stock < 10 ? 'text-orange-400' : 'text-[#2D6A4F]';

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Products</h1>
          <p className="text-xs text-[#8A8A8A] mt-1">{products.length} total products</p>
        </div>
        <Link href="/admin/products/add"
          className="flex items-center gap-2 px-5 py-2.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">
          <Plus size={14} />Add Product
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A3A3A]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products, SKU..."
            className="w-full bg-[#0D0D0D] border border-[#2A2A2A] pl-9 pr-4 py-2.5 text-xs text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded" />
        </div>
        {[
          { label: 'Category', opts: ['All', 'Women', 'Men', 'Kids', 'Accessories'], val: catFilter, set: setCatFilter },
          { label: 'Status', opts: ['All', 'active', 'draft', 'archived'], val: statusFilter, set: setStatusFilter },
        ].map(({ label, opts, val, set }) => (
          <select key={label} value={val} onChange={e => set(e.target.value)}
            className="bg-[#0D0D0D] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
            {opts.map(o => <option key={o} value={o}>{label}: {o}</option>)}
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
                    onChange={e => setSelected(e.target.checked ? filtered.map(p => p.id) : [])} className="accent-[#C9A84C]" />
                </th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">Product</th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">Brand / Category</th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase cursor-pointer hover:text-[#C9A84C]" onClick={() => toggleSort('price')}>
                  <span className="flex items-center gap-1">Price <SortIcon col="price" /></span>
                </th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase cursor-pointer hover:text-[#C9A84C]" onClick={() => toggleSort('stock')}>
                  <span className="flex items-center gap-1">Stock <SortIcon col="stock" /></span>
                </th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase">Status</th>
                <th className="px-4 py-3 text-left text-[#8A8A8A] tracking-widest uppercase cursor-pointer hover:text-[#C9A84C]" onClick={() => toggleSort('sales')}>
                  <span className="flex items-center gap-1">Sales <SortIcon col="sales" /></span>
                </th>
                <th className="px-4 py-3 text-[#8A8A8A] tracking-widest uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => {
                const stock = p.variants.reduce((s, v) => s + v.sizes.reduce((ss, sz) => ss + sz.stock, 0), 0);
                return (
                  <motion.tr key={p.id}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
                    className={cn('border-b border-[#1A1A1A] hover:bg-[#111] transition-colors', selected.includes(p.id) ? 'bg-[#C9A84C]/5' : '')}>
                    <td className="px-4 py-3">
                      <input type="checkbox" checked={selected.includes(p.id)}
                        onChange={e => setSelected(prev => e.target.checked ? [...prev, p.id] : prev.filter(id => id !== p.id))} className="accent-[#C9A84C]" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-11 rounded overflow-hidden bg-[#1A1A1A] flex-shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.variants[0]?.images[0]} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-[#FAF7F2] font-medium">{p.name}</p>
                          <p className="text-[#3A3A3A]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{p.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-[#8A8A8A]">{p.brand}</p>
                      <p className="text-[#3A3A3A]">{p.category}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-[#FAF7F2]">{formatPrice(p.basePrice)}</p>
                      {p.compareAtPrice && <p className="text-[#3A3A3A] line-through">{formatPrice(p.compareAtPrice)}</p>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn('font-medium', getStockColor(stock))}>{stock}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn('px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border',
                        p.status === 'active' ? 'text-[#2D6A4F] bg-[#2D6A4F]/10 border-[#2D6A4F]/30' :
                        p.status === 'draft' ? 'text-[#EAB308] bg-[#EAB308]/10 border-[#EAB308]/30' :
                        'text-[#8A8A8A] bg-[#8A8A8A]/10 border-[#8A8A8A]/30')}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#8A8A8A]">{p.totalSales}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 justify-center">
                        <Link href={`/products/${p.slug}`} className="text-[#8A8A8A] hover:text-[#C9A84C] transition-colors" title="View"><Eye size={13} /></Link>
                        <button className="text-[#8A8A8A] hover:text-[#C9A84C] transition-colors" title="Edit"><Edit size={13} /></button>
                        <button className="text-[#8A8A8A] hover:text-[#8A8A8A] transition-colors" title="Archive"><Archive size={13} /></button>
                        <button className="text-[#8A8A8A] hover:text-[#C1121F] transition-colors" title="Delete"><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#1A1A1A] flex items-center justify-between text-[10px] text-[#8A8A8A]">
          <span>Showing {filtered.length} of {products.length} products</span>
        </div>
      </div>
    </div>
  );
}

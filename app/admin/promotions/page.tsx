'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Copy, Trash2, Edit, Check, X, Tag } from 'lucide-react';
import { promoCodes } from '@/data/seed';
import { cn } from '@/lib/utils';

type PromoCode = typeof promoCodes[0];

// Extended type that adds UI-only fields on top of the seed type
type PromoEntry = PromoCode & { description?: string };

const TYPE_COLORS: Record<string, string> = {
  percentage: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
  fixed: 'text-[#C9A84C] bg-[#C9A84C]/10 border-[#C9A84C]/30',
  'free-shipping': 'text-[#2D6A4F] bg-[#2D6A4F]/10 border-[#2D6A4F]/30',
};

type FormState = {
  code: string;
  type: PromoCode['type'];
  value: number;
  minOrderAmount: number;
  usageLimit: number;
  expiryDate: string;
  status: 'active' | 'inactive';
  description: string;
};

function PromoForm({ initial, onSave, onClose }: { initial?: PromoEntry; onSave: (p: FormState) => void; onClose: () => void }) {
  const [form, setForm] = useState<FormState>({
    code: initial?.code || '',
    type: initial?.type || 'percentage',
    value: initial?.value || 10,
    minOrderAmount: initial?.minOrderAmount || 0,
    usageLimit: initial?.usageLimit || 100,
    expiryDate: initial?.expiryDate ? initial.expiryDate.slice(0, 10) : '',
    status: initial?.status || 'active',
    description: initial?.description || '',
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-md bg-[#0A0A0A] border border-[#1A1A1A] rounded">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1A1A1A]">
          <h2 className="text-sm text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>
            {initial?.code ? 'Edit Promo Code' : 'New Promo Code'}
          </h2>
          <button onClick={onClose} className="text-[#8A8A8A] hover:text-[#FAF7F2]"><X size={16} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Code</label>
            <input value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase() }))}
              placeholder="e.g. SAVE20" className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-sm text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded font-mono tracking-widest" />
          </div>
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Description</label>
            <input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="e.g. 20% off sitewide" className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Type</label>
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as PromoCode['type'] }))}
                className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
                <option value="percentage">Percentage %</option>
                <option value="fixed">Fixed PKR</option>
                <option value="free-shipping">Free Shipping</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">
                {form.type === 'percentage' ? 'Discount %' : form.type === 'fixed' ? 'Amount PKR' : 'N/A'}
              </label>
              <input type="number" value={form.value} onChange={e => setForm(f => ({ ...f, value: Number(e.target.value) }))}
                disabled={form.type === 'free-shipping'}
                className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded disabled:opacity-40" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Min Order PKR</label>
              <input type="number" value={form.minOrderAmount} onChange={e => setForm(f => ({ ...f, minOrderAmount: Number(e.target.value) }))}
                className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
            </div>
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Usage Limit</label>
              <input type="number" value={form.usageLimit} onChange={e => setForm(f => ({ ...f, usageLimit: Number(e.target.value) }))}
                className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
            </div>
          </div>
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Expiry Date</label>
            <input type="date" value={form.expiryDate} onChange={e => setForm(f => ({ ...f, expiryDate: e.target.value }))}
              className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
          </div>
          <div className="flex items-center justify-between py-3 border-t border-[#1A1A1A]">
            <span className="text-xs text-[#8A8A8A]">Active</span>
            <button onClick={() => setForm(f => ({ ...f, status: f.status === 'active' ? 'inactive' : 'active' }))}
              className={cn('w-10 h-5 rounded-full transition-colors relative', form.status === 'active' ? 'bg-[#C9A84C]' : 'bg-[#2A2A2A]')}>
              <span className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform', form.status === 'active' ? 'translate-x-5' : 'translate-x-0.5')} />
            </button>
          </div>
        </div>
        <div className="flex gap-2 px-6 pb-6">
          <button onClick={onClose} className="flex-1 py-2.5 border border-[#2A2A2A] text-[#8A8A8A] text-xs tracking-widest uppercase rounded hover:border-[#3A3A3A] transition-colors">Cancel</button>
          <button onClick={() => onSave(form)} className="flex-1 py-2.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">Save Code</button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AdminPromotionsPage() {
  const [codes, setCodes] = useState<PromoEntry[]>(
    promoCodes.map(p => ({ ...p, description: '' }))
  );
  const [showForm, setShowForm] = useState(false);
  const [editCode, setEditCode] = useState<PromoEntry | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSave = (form: FormState) => {
    if (editCode) {
      setCodes(prev => prev.map(c => c.code === editCode.code
        ? { ...c, ...form, expiryDate: form.expiryDate ? new Date(form.expiryDate).toISOString() : c.expiryDate }
        : c
      ));
      setEditCode(null);
    } else {
      const newCode: PromoEntry = {
        id: `PROMO-${Date.now()}`,
        code: form.code,
        type: form.type,
        value: form.value,
        minOrderAmount: form.minOrderAmount,
        usageLimit: form.usageLimit,
        perCustomerLimit: 1,
        usageCount: 0,
        applicableTo: 'all',
        startDate: new Date().toISOString(),
        expiryDate: form.expiryDate ? new Date(form.expiryDate).toISOString() : '',
        status: form.status,
        description: form.description,
      };
      setCodes(prev => [...prev, newCode]);
      setShowForm(false);
    }
  };

  const handleDelete = (code: string) => setCodes(prev => prev.filter(c => c.code !== code));

  const toggleActive = (code: string) => {
    setCodes(prev => prev.map(c => c.code === code
      ? { ...c, status: c.status === 'active' ? 'inactive' : 'active' }
      : c
    ));
  };

  const formatDiscount = (p: PromoEntry) => {
    if (p.type === 'percentage') return `${p.value}% OFF`;
    if (p.type === 'fixed') return `PKR ${p.value.toLocaleString()} OFF`;
    return 'Free Shipping';
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Promotions</h1>
          <p className="text-xs text-[#8A8A8A] mt-1">{codes.filter(c => c.status === 'active').length} active codes</p>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">
          <Plus size={14} />New Code
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Codes', value: codes.length, color: 'text-[#FAF7F2]' },
          { label: 'Active', value: codes.filter(c => c.status === 'active').length, color: 'text-[#2D6A4F]' },
          { label: 'Total Uses', value: codes.reduce((s, c) => s + c.usageCount, 0), color: 'text-[#C9A84C]' },
          { label: 'Expired', value: codes.filter(c => c.expiryDate && new Date(c.expiryDate) < new Date()).length, color: 'text-[#C1121F]' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-4">
            <p className={cn('text-2xl font-medium mb-1', color)}>{value}</p>
            <p className="text-[10px] text-[#8A8A8A] tracking-widest uppercase">{label}</p>
          </div>
        ))}
      </div>

      {/* Promo Codes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {codes.map((promo, i) => {
          const isExpired = promo.expiryDate && new Date(promo.expiryDate) < new Date();
          const usagePercent = promo.usageLimit ? Math.min((promo.usageCount / promo.usageLimit) * 100, 100) : 0;
          const isActive = promo.status === 'active';

          return (
            <motion.div key={promo.code} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className={cn('bg-[#0D0D0D] border rounded p-5 transition-colors',
                !isActive || isExpired ? 'border-[#1A1A1A] opacity-60' : 'border-[#1A1A1A] hover:border-[#C9A84C]/20')}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Tag size={14} className="text-[#C9A84C]" />
                  <button onClick={() => copyCode(promo.code)} className="flex items-center gap-2 group">
                    <span className="text-sm font-medium text-[#FAF7F2]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{promo.code}</span>
                    <span className="text-[#3A3A3A] group-hover:text-[#C9A84C] transition-colors">
                      {copied === promo.code ? <Check size={12} className="text-[#2D6A4F]" /> : <Copy size={12} />}
                    </span>
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => toggleActive(promo.code)}
                    className={cn('w-8 h-4 rounded-full transition-colors relative', isActive ? 'bg-[#C9A84C]' : 'bg-[#2A2A2A]')}>
                    <span className={cn('absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform', isActive ? 'translate-x-4' : 'translate-x-0.5')} />
                  </button>
                  <button onClick={() => setEditCode(promo)} className="text-[#8A8A8A] hover:text-[#C9A84C] transition-colors"><Edit size={13} /></button>
                  <button onClick={() => handleDelete(promo.code)} className="text-[#8A8A8A] hover:text-[#C1121F] transition-colors"><Trash2 size={13} /></button>
                </div>
              </div>

              {promo.description && <p className="text-xs text-[#8A8A8A] mb-3">{promo.description}</p>}

              <div className="flex items-center gap-2 mb-4">
                <span className={cn('px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border', TYPE_COLORS[promo.type] || '')}>
                  {promo.type}
                </span>
                <span className="text-sm font-medium text-[#FAF7F2]">{formatDiscount(promo)}</span>
                {isExpired && <span className="px-2 py-0.5 rounded-full text-[10px] text-[#C1121F] bg-[#C1121F]/10 border border-[#C1121F]/30 uppercase">Expired</span>}
              </div>

              <div className="grid grid-cols-3 gap-3 text-[10px] text-[#8A8A8A] mb-3">
                <div>
                  <p className="text-[#3A3A3A] uppercase tracking-widest mb-0.5">Min Order</p>
                  <p className="text-[#FAF7F2]">{promo.minOrderAmount > 0 ? `PKR ${promo.minOrderAmount.toLocaleString()}` : 'None'}</p>
                </div>
                <div>
                  <p className="text-[#3A3A3A] uppercase tracking-widest mb-0.5">Uses</p>
                  <p className="text-[#FAF7F2]">{promo.usageCount} / {promo.usageLimit || '∞'}</p>
                </div>
                <div>
                  <p className="text-[#3A3A3A] uppercase tracking-widest mb-0.5">Expires</p>
                  <p className="text-[#FAF7F2]">{promo.expiryDate ? new Date(promo.expiryDate).toLocaleDateString('en-PK', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Never'}</p>
                </div>
              </div>

              {promo.usageLimit > 0 && (
                <div className="mt-3">
                  <div className="h-1 bg-[#1A1A1A] rounded-full overflow-hidden">
                    <div className="h-full bg-[#C9A84C] rounded-full transition-all" style={{ width: `${usagePercent}%` }} />
                  </div>
                  <p className="text-[10px] text-[#3A3A3A] mt-1">{usagePercent.toFixed(0)}% used</p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {(showForm || editCode) && (
          <PromoForm
            initial={editCode || undefined}
            onSave={handleSave}
            onClose={() => { setShowForm(false); setEditCode(null); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

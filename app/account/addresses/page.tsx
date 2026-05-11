'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, MapPin, X, Check } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { cn } from '@/lib/utils';

const PAKISTANI_CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala', 'Hyderabad', 'Bahawalpur', 'Sargodha', 'Abbottabad', 'Murree'];
const PROVINCES = ['Punjab', 'Sindh', 'KPK', 'Balochistan', 'Gilgit-Baltistan', 'AJK', 'Islamabad Capital Territory'];

type Address = {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  isDefault: boolean;
};

const DEFAULT_FORM: Omit<Address, 'id'> = {
  label: 'Home',
  fullName: '',
  phone: '',
  address: '',
  city: 'Lahore',
  province: 'Punjab',
  postalCode: '',
  isDefault: false,
};

function AddressForm({ initial, onSave, onClose }: { initial?: Address; onSave: (a: Address) => void; onClose: () => void }) {
  const [form, setForm] = useState<Omit<Address, 'id'>>(initial ? { ...initial } : { ...DEFAULT_FORM });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...form, id: initial?.id || `addr-${Date.now()}` });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-md bg-[#0A0A0A] border border-[#1A1A1A] rounded">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1A1A1A]">
          <h2 className="text-sm text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>
            {initial ? 'Edit Address' : 'Add New Address'}
          </h2>
          <button onClick={onClose} className="text-[#8A8A8A] hover:text-[#FAF7F2]"><X size={16} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-3">
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Label</label>
            <div className="flex gap-2">
              {['Home', 'Work', 'Other'].map(l => (
                <button key={l} type="button" onClick={() => setForm(f => ({ ...f, label: l }))}
                  className={cn('flex-1 py-2 text-[10px] rounded border transition-colors',
                    form.label === l ? 'bg-[#C9A84C]/10 border-[#C9A84C]/30 text-[#C9A84C]' : 'border-[#2A2A2A] text-[#8A8A8A] hover:border-[#3A3A3A]')}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Full Name</label>
              <input required value={form.fullName} onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))}
                className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
            </div>
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Phone</label>
              <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="03XX XXXXXXX"
                className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
            </div>
          </div>
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Street Address</label>
            <input required value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="House/Flat No., Street, Area"
              className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">City</label>
              <select value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
                {PAKISTANI_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Province</label>
              <select value={form.province} onChange={e => setForm(f => ({ ...f, province: e.target.value }))}
                className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
                {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Postal Code</label>
            <input value={form.postalCode} onChange={e => setForm(f => ({ ...f, postalCode: e.target.value }))} placeholder="e.g. 54000"
              className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
          </div>
          <div className="flex items-center gap-3 py-2">
            <button type="button" onClick={() => setForm(f => ({ ...f, isDefault: !f.isDefault }))}
              className={cn('w-10 h-5 rounded-full transition-colors relative', form.isDefault ? 'bg-[#C9A84C]' : 'bg-[#2A2A2A]')}>
              <span className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform', form.isDefault ? 'translate-x-5' : 'translate-x-0.5')} />
            </button>
            <span className="text-xs text-[#8A8A8A]">Set as default address</span>
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 border border-[#2A2A2A] text-[#8A8A8A] text-xs tracking-widest uppercase rounded hover:border-[#3A3A3A] transition-colors">
              Cancel
            </button>
            <button type="submit"
              className="flex-1 py-2.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">
              Save Address
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default function AccountAddressesPage() {
  const { user } = useAuth();
  const [addresses, setAddresses] = useLocalStorage<Address[]>(`addresses-${user?.id || 'guest'}`, []);
  const [showForm, setShowForm] = useState(false);
  const [editAddress, setEditAddress] = useState<Address | null>(null);

  const handleSave = (addr: Address) => {
    if (addr.isDefault) {
      setAddresses(prev => [addr, ...prev.map(a => ({ ...a, isDefault: false })).filter(a => a.id !== addr.id)]);
    } else if (editAddress) {
      setAddresses(prev => prev.map(a => a.id === addr.id ? addr : a));
    } else {
      setAddresses(prev => [...prev, addr]);
    }
    setShowForm(false);
    setEditAddress(null);
  };

  const handleDelete = (id: string) => setAddresses(prev => prev.filter(a => a.id !== id));
  const handleSetDefault = (id: string) => setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })));

  return (
    <div className="min-h-screen bg-[#060606] text-[#FAF7F2] pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Saved Addresses</h1>
            <p className="text-xs text-[#8A8A8A] mt-1">{addresses.length} address{addresses.length !== 1 ? 'es' : ''} saved</p>
          </div>
          <button onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">
            <Plus size={13} />Add Address
          </button>
        </div>

        {addresses.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 border border-[#1A1A1A] rounded">
            <MapPin size={36} className="text-[#1A1A1A] mx-auto mb-4" />
            <p className="text-sm text-[#8A8A8A] mb-2">No saved addresses</p>
            <p className="text-xs text-[#3A3A3A] mb-6">Add an address for faster checkout</p>
            <button onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">
              Add First Address
            </button>
          </motion.div>
        ) : (
          <div className="grid gap-4">
            {[...addresses].sort((a, b) => (b.isDefault ? 1 : 0) - (a.isDefault ? 1 : 0)).map((addr, i) => (
              <motion.div key={addr.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className={cn('bg-[#0A0A0A] border rounded p-5 transition-colors', addr.isDefault ? 'border-[#C9A84C]/30' : 'border-[#1A1A1A] hover:border-[#C9A84C]/20')}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-[#C9A84C]" />
                    <span className="text-xs text-[#C9A84C] tracking-widest uppercase">{addr.label}</span>
                    {addr.isDefault && (
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-full text-[10px] text-[#C9A84C]">
                        <Check size={9} />Default
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {!addr.isDefault && (
                      <button onClick={() => handleSetDefault(addr.id)}
                        className="text-[10px] text-[#8A8A8A] hover:text-[#C9A84C] border border-[#2A2A2A] hover:border-[#C9A84C]/30 px-2 py-1 rounded transition-colors">
                        Set Default
                      </button>
                    )}
                    <button onClick={() => setEditAddress(addr)} className="text-[#8A8A8A] hover:text-[#C9A84C] transition-colors"><Edit size={13} /></button>
                    <button onClick={() => handleDelete(addr.id)} className="text-[#8A8A8A] hover:text-[#C1121F] transition-colors"><Trash2 size={13} /></button>
                  </div>
                </div>
                <div className="space-y-0.5 text-xs">
                  <p className="text-[#FAF7F2] font-medium">{addr.fullName}</p>
                  <p className="text-[#8A8A8A]">{addr.phone}</p>
                  <p className="text-[#8A8A8A] mt-1">{addr.address}</p>
                  <p className="text-[#8A8A8A]">{addr.city}, {addr.province} {addr.postalCode}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {(showForm || editAddress) && (
          <AddressForm
            initial={editAddress || undefined}
            onSave={handleSave}
            onClose={() => { setShowForm(false); setEditAddress(null); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

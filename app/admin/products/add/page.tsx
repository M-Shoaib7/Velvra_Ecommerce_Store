'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Plus, X, Check, Upload } from 'lucide-react';
import { brands } from '@/data/brands';
import { cn } from '@/lib/utils';

const STEPS = ['Basic Info', 'Pricing', 'Variants', 'Images', 'Details', 'Review'];

const CATEGORIES = ['Women', 'Men', 'Kids', 'Accessories'];
const FABRICS = ['Cotton', 'Lawn', 'Chiffon', 'Silk', 'Linen', 'Velvet', 'Georgette', 'Khaddar', 'Cambric', 'Karandi', 'Polyester', 'Viscose'];
const OCCASIONS = ['Casual', 'Formal', 'Wedding', 'Party', 'Eid', 'Office', 'Beach', 'Sport'];
const SIZES_BY_CAT: Record<string, string[]> = {
  Women: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  Men: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
  Kids: ['2Y', '3Y', '4Y', '5Y', '6Y', '7Y', '8Y', '10Y', '12Y'],
  Accessories: ['One Size', 'S/M', 'M/L'],
};

const SWATCH_COLORS = [
  'Black', 'White', 'Navy', 'Red', 'Pink', 'Beige', 'Camel', 'Olive',
  'Teal', 'Maroon', 'Royal Blue', 'Forest Green', 'Mustard', 'Coral', 'Lavender', 'Charcoal'
];

type VariantEntry = { color: string; sizes: { size: string; stock: number }[] };
type FormState = {
  name: string; brand: string; category: string; sku: string; status: string; description: string;
  basePrice: string; compareAtPrice: string; isFeatured: boolean; isNewArrival: boolean;
  variants: VariantEntry[];
  images: string[];
  fabric: string[]; occasion: string[]; care: string; fit: string; origin: string;
  tags: string[];
};

function StepIndicator({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className={cn('w-6 h-6 rounded-full flex items-center justify-center text-[10px] transition-colors',
            i < step ? 'bg-[#C9A84C] text-[#080808]' : i === step ? 'bg-[#C9A84C]/20 border border-[#C9A84C] text-[#C9A84C]' : 'bg-[#1A1A1A] text-[#3A3A3A]')}>
            {i < step ? <Check size={10} /> : i + 1}
          </div>
          <span className={cn('text-[10px] tracking-wider hidden sm:block',
            i === step ? 'text-[#C9A84C]' : i < step ? 'text-[#8A8A8A]' : 'text-[#3A3A3A]')}>
            {STEPS[i]}
          </span>
          {i < total - 1 && <div className={cn('w-8 h-px mx-1', i < step ? 'bg-[#C9A84C]' : 'bg-[#1A1A1A]')} />}
        </div>
      ))}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xs tracking-widest uppercase text-[#C9A84C] mb-6">{children}</h2>;
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">{children}</label>;
}

function Input({ value, onChange, placeholder, type = 'text', className = '' }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string; className?: string }) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      className={cn('w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded', className)} />
  );
}

export default function AddProductPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');

  const [form, setForm] = useState<FormState>({
    name: '', brand: brands[0].name, category: 'Women', sku: '', status: 'draft',
    description: '',
    basePrice: '', compareAtPrice: '', isFeatured: false, isNewArrival: false,
    variants: [{ color: 'Black', sizes: [{ size: 'S', stock: 10 }, { size: 'M', stock: 10 }, { size: 'L', stock: 10 }] }],
    images: [],
    fabric: [], occasion: [], care: 'Machine wash cold, gentle cycle', fit: 'Regular', origin: 'Pakistan',
    tags: [],
  });

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm(f => ({ ...f, [k]: v }));

  const addVariant = () => {
    const availColors = SWATCH_COLORS.filter(c => !form.variants.find(v => v.color === c));
    if (!availColors.length) return;
    const sizes = (SIZES_BY_CAT[form.category] || ['S', 'M', 'L']).map(s => ({ size: s, stock: 10 }));
    set('variants', [...form.variants, { color: availColors[0], sizes }]);
  };

  const removeVariant = (i: number) => set('variants', form.variants.filter((_, idx) => idx !== i));

  const updateVariantColor = (i: number, color: string) => {
    const vars = [...form.variants];
    vars[i] = { ...vars[i], color };
    set('variants', vars);
  };

  const updateSizeStock = (vi: number, si: number, stock: number) => {
    const vars = [...form.variants];
    vars[vi].sizes[si] = { ...vars[vi].sizes[si], stock };
    set('variants', vars);
  };

  const toggleSize = (vi: number, size: string) => {
    const vars = [...form.variants];
    const sizes = vars[vi].sizes;
    const idx = sizes.findIndex(s => s.size === size);
    if (idx >= 0) vars[vi].sizes = sizes.filter((_, i) => i !== idx);
    else vars[vi].sizes = [...sizes, { size, stock: 10 }].sort((a, b) =>
      (SIZES_BY_CAT[form.category] || []).indexOf(a.size) - (SIZES_BY_CAT[form.category] || []).indexOf(b.size)
    );
    set('variants', vars);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => router.push('/admin/products'), 2000);
  };

  const canNext = () => {
    if (step === 0) return form.name && form.sku && form.category && form.brand;
    if (step === 1) return form.basePrice && Number(form.basePrice) > 0;
    if (step === 2) return form.variants.length > 0 && form.variants.every(v => v.sizes.length > 0);
    return true;
  };

  if (submitted) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <div className="w-16 h-16 rounded-full bg-[#2D6A4F]/20 border border-[#2D6A4F]/40 flex items-center justify-center mx-auto mb-4">
            <Check size={24} className="text-[#2D6A4F]" />
          </div>
          <h2 className="text-xl text-[#FAF7F2] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>Product Created!</h2>
          <p className="text-xs text-[#8A8A8A]">Redirecting to products list...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl">
      <div className="flex items-center gap-3 mb-8">
        <button onClick={() => router.back()} className="text-[#8A8A8A] hover:text-[#FAF7F2] transition-colors">
          <ChevronLeft size={18} />
        </button>
        <div>
          <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Add Product</h1>
          <p className="text-xs text-[#8A8A8A] mt-1">Step {step + 1} of {STEPS.length}</p>
        </div>
      </div>

      <StepIndicator step={step} total={STEPS.length} />

      <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-6 mb-6">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>

            {/* Step 0: Basic Info */}
            {step === 0 && (
              <>
                <SectionTitle>Basic Information</SectionTitle>
                <div className="space-y-4">
                  <div>
                    <Label>Product Name *</Label>
                    <Input value={form.name} onChange={v => set('name', v)} placeholder="e.g. Embroidered Lawn Suit" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Brand *</Label>
                      <select value={form.brand} onChange={e => set('brand', e.target.value)}
                        className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
                        {brands.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <Label>Category *</Label>
                      <select value={form.category} onChange={e => set('category', e.target.value)}
                        className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>SKU *</Label>
                      <Input value={form.sku} onChange={v => set('sku', v.toUpperCase())} placeholder="e.g. KHD-2024-001" />
                    </div>
                    <div>
                      <Label>Status</Label>
                      <select value={form.status} onChange={e => set('status', e.target.value)}
                        className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
                        <option value="draft">Draft</option>
                        <option value="active">Active</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <Label>Description</Label>
                    <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={4}
                      placeholder="Describe the product, materials, styling tips..."
                      className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded resize-none" />
                  </div>
                  <div className="flex gap-6">
                    {[
                      { key: 'isFeatured' as const, label: 'Featured Product', sub: 'Show on homepage featured section' },
                      { key: 'isNewArrival' as const, label: 'New Arrival', sub: 'Show "NEW" badge' },
                    ].map(({ key, label, sub }) => (
                      <div key={key} className="flex items-center gap-3 flex-1">
                        <button onClick={() => set(key, !form[key])}
                          className={cn('w-10 h-5 rounded-full transition-colors relative', form[key] ? 'bg-[#C9A84C]' : 'bg-[#2A2A2A]')}>
                          <span className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform', form[key] ? 'translate-x-5' : 'translate-x-0.5')} />
                        </button>
                        <div>
                          <p className="text-xs text-[#FAF7F2]">{label}</p>
                          <p className="text-[10px] text-[#3A3A3A]">{sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Step 1: Pricing */}
            {step === 1 && (
              <>
                <SectionTitle>Pricing</SectionTitle>
                <div className="space-y-4">
                  <div>
                    <Label>Base Price (PKR) *</Label>
                    <Input value={form.basePrice} onChange={v => set('basePrice', v)} type="number" placeholder="e.g. 4500" />
                  </div>
                  <div>
                    <Label>Compare At Price (PKR)</Label>
                    <Input value={form.compareAtPrice} onChange={v => set('compareAtPrice', v)} type="number" placeholder="Original price before discount (optional)" />
                    {form.compareAtPrice && form.basePrice && Number(form.compareAtPrice) > Number(form.basePrice) && (
                      <p className="text-[10px] text-[#2D6A4F] mt-1">
                        {Math.round(((Number(form.compareAtPrice) - Number(form.basePrice)) / Number(form.compareAtPrice)) * 100)}% off badge will show
                      </p>
                    )}
                  </div>
                  {form.basePrice && (
                    <div className="p-4 bg-[#111] border border-[#1A1A1A] rounded space-y-2">
                      <p className="text-[10px] text-[#C9A84C] tracking-widest uppercase mb-3">Price Preview</p>
                      <div className="flex items-center gap-3">
                        <p className="text-xl text-[#FAF7F2]">PKR {Number(form.basePrice).toLocaleString()}</p>
                        {form.compareAtPrice && Number(form.compareAtPrice) > Number(form.basePrice) && (
                          <p className="text-sm text-[#3A3A3A] line-through">PKR {Number(form.compareAtPrice).toLocaleString()}</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Step 2: Variants */}
            {step === 2 && (
              <>
                <SectionTitle>Variants & Stock</SectionTitle>
                <div className="space-y-4">
                  {form.variants.map((variant, vi) => (
                    <div key={vi} className="border border-[#1A1A1A] rounded p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Label>Color</Label>
                          <select value={variant.color} onChange={e => updateVariantColor(vi, e.target.value)}
                            className="bg-[#080808] border border-[#2A2A2A] px-3 py-1.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
                            {SWATCH_COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                        {form.variants.length > 1 && (
                          <button onClick={() => removeVariant(vi)} className="text-[#C1121F] hover:text-red-400 transition-colors"><X size={14} /></button>
                        )}
                      </div>
                      <div>
                        <Label>Sizes & Stock</Label>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {(SIZES_BY_CAT[form.category] || ['S', 'M', 'L']).map(sz => {
                            const included = variant.sizes.find(s => s.size === sz);
                            return (
                              <button key={sz} onClick={() => toggleSize(vi, sz)}
                                className={cn('px-3 py-1.5 text-[10px] rounded border transition-colors',
                                  included ? 'bg-[#C9A84C]/10 border-[#C9A84C]/30 text-[#C9A84C]' : 'border-[#2A2A2A] text-[#3A3A3A] hover:border-[#3A3A3A]')}>
                                {sz}
                              </button>
                            );
                          })}
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {variant.sizes.map((s, si) => (
                            <div key={s.size} className="flex items-center gap-2 bg-[#111] rounded px-2 py-1.5">
                              <span className="text-[10px] text-[#8A8A8A] w-8">{s.size}</span>
                              <input type="number" min={0} value={s.stock}
                                onChange={e => updateSizeStock(vi, si, Number(e.target.value))}
                                className="flex-1 bg-transparent text-xs text-[#FAF7F2] outline-none text-right" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                  <button onClick={addVariant}
                    className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-[#2A2A2A] text-[#8A8A8A] text-xs hover:border-[#C9A84C]/30 hover:text-[#C9A84C] transition-colors rounded">
                    <Plus size={13} />Add Color Variant
                  </button>
                </div>
              </>
            )}

            {/* Step 3: Images */}
            {step === 3 && (
              <>
                <SectionTitle>Product Images</SectionTitle>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input value={newImageUrl} onChange={e => setNewImageUrl(e.target.value)}
                      placeholder="Paste Unsplash or image URL..."
                      className="flex-1 bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded" />
                    <button onClick={() => { if (newImageUrl) { set('images', [...form.images, newImageUrl]); setNewImageUrl(''); } }}
                      className="px-4 py-2.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded">
                      Add
                    </button>
                  </div>
                  {form.images.length === 0 ? (
                    <div className="border-2 border-dashed border-[#1A1A1A] rounded p-12 text-center">
                      <Upload size={24} className="text-[#3A3A3A] mx-auto mb-3" />
                      <p className="text-xs text-[#3A3A3A]">Add image URLs above</p>
                      <p className="text-[10px] text-[#2A2A2A] mt-1">Supports Unsplash and direct image URLs</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-3">
                      {form.images.map((url, i) => (
                        <div key={i} className="relative group aspect-[3/4] bg-[#111] rounded overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={url} alt="" className="w-full h-full object-cover" />
                          <button onClick={() => set('images', form.images.filter((_, idx) => idx !== i))}
                            className="absolute top-2 right-2 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white hover:text-[#C1121F]">
                            <X size={12} />
                          </button>
                          {i === 0 && <span className="absolute bottom-2 left-2 text-[9px] bg-[#C9A84C] text-[#080808] px-1.5 py-0.5 rounded font-semibold uppercase">Primary</span>}
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="text-[10px] text-[#3A3A3A]">First image will be used as the primary product image. Add at least 2-4 images.</p>
                </div>
              </>
            )}

            {/* Step 4: Details */}
            {step === 4 && (
              <>
                <SectionTitle>Product Details</SectionTitle>
                <div className="space-y-5">
                  <div>
                    <Label>Fabric</Label>
                    <div className="flex flex-wrap gap-2">
                      {FABRICS.map(f => (
                        <button key={f} onClick={() => set('fabric', form.fabric.includes(f) ? form.fabric.filter(x => x !== f) : [...form.fabric, f])}
                          className={cn('px-3 py-1.5 text-[10px] rounded border transition-colors',
                            form.fabric.includes(f) ? 'bg-[#C9A84C]/10 border-[#C9A84C]/30 text-[#C9A84C]' : 'border-[#2A2A2A] text-[#3A3A3A] hover:border-[#3A3A3A]')}>
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label>Occasion</Label>
                    <div className="flex flex-wrap gap-2">
                      {OCCASIONS.map(o => (
                        <button key={o} onClick={() => set('occasion', form.occasion.includes(o) ? form.occasion.filter(x => x !== o) : [...form.occasion, o])}
                          className={cn('px-3 py-1.5 text-[10px] rounded border transition-colors',
                            form.occasion.includes(o) ? 'bg-[#C9A84C]/10 border-[#C9A84C]/30 text-[#C9A84C]' : 'border-[#2A2A2A] text-[#3A3A3A] hover:border-[#3A3A3A]')}>
                          {o}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Fit</Label>
                      <select value={form.fit} onChange={e => set('fit', e.target.value)}
                        className="w-full bg-[#080808] border border-[#2A2A2A] px-3 py-2.5 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
                        {['Regular', 'Slim', 'Relaxed', 'Oversized', 'Fitted', 'Straight'].map(f => <option key={f} value={f}>{f}</option>)}
                      </select>
                    </div>
                    <div>
                      <Label>Origin</Label>
                      <Input value={form.origin} onChange={v => set('origin', v)} placeholder="e.g. Pakistan" />
                    </div>
                  </div>
                  <div>
                    <Label>Care Instructions</Label>
                    <Input value={form.care} onChange={v => set('care', v)} placeholder="e.g. Machine wash cold" />
                  </div>
                  <div>
                    <Label>Tags</Label>
                    <div className="flex gap-2 mb-2">
                      <input value={newTag} onChange={e => setNewTag(e.target.value)} placeholder="Add tag..."
                        onKeyDown={e => { if (e.key === 'Enter' && newTag) { set('tags', [...form.tags, newTag]); setNewTag(''); } }}
                        className="flex-1 bg-[#080808] border border-[#2A2A2A] px-3 py-2 text-xs text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded" />
                      <button onClick={() => { if (newTag) { set('tags', [...form.tags, newTag]); setNewTag(''); } }}
                        className="px-3 py-2 bg-[#1A1A1A] border border-[#2A2A2A] text-[#8A8A8A] text-xs rounded hover:border-[#C9A84C]/30 hover:text-[#C9A84C] transition-colors">
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {form.tags.map(tag => (
                        <span key={tag} className="flex items-center gap-1 px-2 py-1 bg-[#1A1A1A] border border-[#2A2A2A] text-xs text-[#8A8A8A] rounded">
                          {tag}
                          <button onClick={() => set('tags', form.tags.filter(t => t !== tag))} className="hover:text-[#C1121F]"><X size={10} /></button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Step 5: Review */}
            {step === 5 && (
              <>
                <SectionTitle>Review & Submit</SectionTitle>
                <div className="space-y-4">
                  {[
                    { title: 'Basic Info', items: [['Name', form.name], ['Brand', form.brand], ['Category', form.category], ['SKU', form.sku], ['Status', form.status]] },
                    { title: 'Pricing', items: [['Base Price', `PKR ${Number(form.basePrice).toLocaleString()}`], ['Compare Price', form.compareAtPrice ? `PKR ${Number(form.compareAtPrice).toLocaleString()}` : '—']] },
                    { title: 'Variants', items: form.variants.map(v => [`${v.color}`, v.sizes.map(s => `${s.size}(${s.stock})`).join(', ')]) },
                    { title: 'Images', items: [['Count', `${form.images.length} image${form.images.length !== 1 ? 's' : ''}`]] },
                    { title: 'Details', items: [['Fabric', form.fabric.join(', ') || '—'], ['Occasion', form.occasion.join(', ') || '—'], ['Fit', form.fit], ['Origin', form.origin]] },
                  ].map(({ title, items }) => (
                    <div key={title} className="bg-[#111] border border-[#1A1A1A] rounded p-4">
                      <p className="text-[10px] text-[#C9A84C] tracking-widest uppercase mb-3">{title}</p>
                      <div className="space-y-1.5">
                        {items.map(([k, v]) => (
                          <div key={k} className="flex justify-between text-xs">
                            <span className="text-[#8A8A8A]">{k}</span>
                            <span className="text-[#FAF7F2] text-right max-w-[60%]">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {form.images.length === 0 && (
                    <div className="px-4 py-3 bg-[#EAB308]/10 border border-[#EAB308]/30 rounded text-xs text-[#EAB308]">
                      No images added. Products without images may not display correctly in the store.
                    </div>
                  )}
                </div>
              </>
            )}

          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button onClick={() => setStep(s => s - 1)} disabled={step === 0}
          className="flex items-center gap-2 px-5 py-2.5 border border-[#2A2A2A] text-[#8A8A8A] text-xs tracking-widest uppercase hover:border-[#3A3A3A] hover:text-[#FAF7F2] transition-colors rounded disabled:opacity-30">
          <ChevronLeft size={14} />Back
        </button>
        {step < STEPS.length - 1 ? (
          <button onClick={() => setStep(s => s + 1)} disabled={!canNext()}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded disabled:opacity-40">
            Next<ChevronRight size={14} />
          </button>
        ) : (
          <button onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-2.5 bg-[#2D6A4F] text-white text-xs tracking-widest uppercase font-semibold hover:bg-[#3A8A64] transition-colors rounded">
            <Check size={14} />Create Product
          </button>
        )}
      </div>
    </div>
  );
}

'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X, SlidersHorizontal } from 'lucide-react';
import { FilterState } from '@/types';
import { cn } from '@/lib/utils';

interface FilterSidebarProps {
  filters: FilterState;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  activeFilterCount: number;
  totalProducts: number;
}

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
const COLORS = [
  { name: 'Black', hex: '#1a1a1a' }, { name: 'White', hex: '#FAF7F2' }, { name: 'Red', hex: '#C1121F' },
  { name: 'Navy', hex: '#1B2A4A' }, { name: 'Beige', hex: '#F5E6D3' }, { name: 'Pink', hex: '#E8C4B8' },
  { name: 'Green', hex: '#2D6A4F' }, { name: 'Blue', hex: '#2563EB' }, { name: 'Brown', hex: '#78350F' },
  { name: 'Gold', hex: '#C9A84C' }, { name: 'Silver', hex: '#A0A0A0' }, { name: 'Orange', hex: '#EA580C' },
  { name: 'Purple', hex: '#7C3AED' }, { name: 'Gray', hex: '#6B7280' }, { name: 'Yellow', hex: '#EAB308' },
  { name: 'Maroon', hex: '#881337' }, { name: 'Teal', hex: '#0D9488' }, { name: 'Olive', hex: '#65A30D' },
  { name: 'Mustard', hex: '#CA8A04' }, { name: 'Coral', hex: '#F97316' },
];
const FABRICS = ['Cotton', 'Lawn', 'Chiffon', 'Silk', 'Linen', 'Velvet', 'Georgette', 'Khaddar', 'Karandi', 'Organza'];
const OCCASIONS = ['Casual', 'Formal', 'Party', 'Bridal', 'Eid', 'Daily Wear', 'Office Wear'];
const CATEGORIES_WOMEN = ['Dresses', 'Tops & Blouses', 'Kurtas', 'Shalwar Kameez', 'Abayas', 'Skirts', 'Trousers', 'Jeans', 'Outerwear', 'Formal Wear'];
const BRANDS = ['Khaadi', 'Gul Ahmed', 'Sana Safinaz', 'Sapphire', 'Alkaram', 'Maria B', 'Limelight', 'Beechtree', 'Generation', 'Cross Stitch', 'Zara', 'H&M'];

function AccordionSection({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#1A1A1A]">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-4 text-xs tracking-widest uppercase text-[#FAF7F2] hover:text-[#C9A84C] transition-colors">
        <span>{title}</span>
        <ChevronDown size={14} className={cn('transition-transform text-[#8A8A8A]', open ? 'rotate-180' : '')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
            <div className="pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function toggleArrayFilter<T>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item];
}

export default function FilterSidebar({ filters, updateFilter, resetFilters, activeFilterCount }: FilterSidebarProps) {
  return (
    <aside className="w-64 flex-shrink-0">
      <div className="sticky top-24">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-[#C9A84C]" />
            <h3 className="text-xs tracking-widest uppercase text-[#FAF7F2]">Filters</h3>
            {activeFilterCount > 0 && (
              <span className="bg-[#C9A84C] text-[#080808] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{activeFilterCount}</span>
            )}
          </div>
          {activeFilterCount > 0 && (
            <button onClick={resetFilters} className="text-[10px] text-[#C9A84C] hover:underline tracking-wider uppercase">Clear All</button>
          )}
        </div>

        {/* Category */}
        <AccordionSection title="Category" defaultOpen>
          <div className="space-y-2">
            {CATEGORIES_WOMEN.map(cat => (
              <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
                <input type="checkbox" checked={filters.categories.includes(cat)}
                  onChange={() => updateFilter('categories', toggleArrayFilter(filters.categories, cat))}
                  className="w-3.5 h-3.5 accent-[#C9A84C]" />
                <span className="text-xs text-[#8A8A8A] group-hover:text-[#FAF7F2] transition-colors">{cat}</span>
              </label>
            ))}
          </div>
        </AccordionSection>

        {/* Brand */}
        <AccordionSection title="Brand">
          <div className="space-y-2">
            {BRANDS.map(brand => (
              <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
                <input type="checkbox" checked={filters.brands.includes(brand)}
                  onChange={() => updateFilter('brands', toggleArrayFilter(filters.brands, brand))}
                  className="w-3.5 h-3.5 accent-[#C9A84C]" />
                <span className="text-xs text-[#8A8A8A] group-hover:text-[#FAF7F2] transition-colors">{brand}</span>
              </label>
            ))}
          </div>
        </AccordionSection>

        {/* Price Range */}
        <AccordionSection title="Price Range" defaultOpen>
          <div className="space-y-3">
            <input type="range" min={0} max={50000} step={500}
              value={filters.priceRange[1]}
              onChange={e => updateFilter('priceRange', [filters.priceRange[0], +e.target.value])}
              className="w-full accent-[#C9A84C]" />
            <div className="flex items-center justify-between text-xs text-[#8A8A8A]">
              <span>PKR {filters.priceRange[0].toLocaleString()}</span>
              <span>PKR {filters.priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        </AccordionSection>

        {/* Size */}
        <AccordionSection title="Size">
          <div className="flex flex-wrap gap-2">
            {SIZES.map(size => (
              <button key={size} onClick={() => updateFilter('sizes', toggleArrayFilter(filters.sizes, size))}
                className={cn('px-3 py-1.5 text-[10px] tracking-wider border rounded transition-all',
                  filters.sizes.includes(size) ? 'bg-[#C9A84C] text-[#080808] border-[#C9A84C]' : 'border-[#2A2A2A] text-[#8A8A8A] hover:border-[#C9A84C]/50')}>
                {size}
              </button>
            ))}
          </div>
        </AccordionSection>

        {/* Color */}
        <AccordionSection title="Color">
          <div className="flex flex-wrap gap-2">
            {COLORS.map(color => (
              <button key={color.name} title={color.name}
                onClick={() => updateFilter('colors', toggleArrayFilter(filters.colors, color.name))}
                className={cn('w-6 h-6 rounded-full border-2 transition-all relative', filters.colors.includes(color.name) ? 'border-[#C9A84C] scale-110' : 'border-[#2A2A2A] hover:border-[#8A8A8A]')}>
                <span className="absolute inset-0.5 rounded-full" style={{ backgroundColor: color.hex }} />
                {filters.colors.includes(color.name) && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <X size={8} className="text-white drop-shadow" />
                  </span>
                )}
              </button>
            ))}
          </div>
        </AccordionSection>

        {/* Fabric */}
        <AccordionSection title="Fabric">
          <div className="space-y-2">
            {FABRICS.map(fabric => (
              <label key={fabric} className="flex items-center gap-2.5 cursor-pointer group">
                <input type="checkbox" checked={filters.fabrics.includes(fabric)}
                  onChange={() => updateFilter('fabrics', toggleArrayFilter(filters.fabrics, fabric))}
                  className="w-3.5 h-3.5 accent-[#C9A84C]" />
                <span className="text-xs text-[#8A8A8A] group-hover:text-[#FAF7F2] transition-colors">{fabric}</span>
              </label>
            ))}
          </div>
        </AccordionSection>

        {/* Occasion */}
        <AccordionSection title="Occasion">
          <div className="space-y-2">
            {OCCASIONS.map(occ => (
              <label key={occ} className="flex items-center gap-2.5 cursor-pointer group">
                <input type="checkbox" checked={filters.occasions.includes(occ)}
                  onChange={() => updateFilter('occasions', toggleArrayFilter(filters.occasions, occ))}
                  className="w-3.5 h-3.5 accent-[#C9A84C]" />
                <span className="text-xs text-[#8A8A8A] group-hover:text-[#FAF7F2] transition-colors">{occ}</span>
              </label>
            ))}
          </div>
        </AccordionSection>

        {/* Discount */}
        <AccordionSection title="Discount">
          <div className="space-y-2">
            {['10', '20', '30', '50'].map(pct => (
              <label key={pct} className="flex items-center gap-2.5 cursor-pointer group">
                <input type="radio" name="discount" value={pct} checked={filters.discount === pct}
                  onChange={() => updateFilter('discount', filters.discount === pct ? '' : pct)}
                  className="accent-[#C9A84C]" />
                <span className="text-xs text-[#8A8A8A] group-hover:text-[#FAF7F2] transition-colors">{pct}%+ off</span>
              </label>
            ))}
          </div>
        </AccordionSection>

        {/* Rating */}
        <AccordionSection title="Rating">
          <div className="space-y-2">
            {['4', '3'].map(r => (
              <label key={r} className="flex items-center gap-2.5 cursor-pointer group">
                <input type="radio" name="rating" value={r} checked={filters.rating === r}
                  onChange={() => updateFilter('rating', filters.rating === r ? '' : r)}
                  className="accent-[#C9A84C]" />
                <span className="text-xs text-[#8A8A8A] group-hover:text-[#FAF7F2] transition-colors">{'★'.repeat(+r)} & above</span>
              </label>
            ))}
          </div>
        </AccordionSection>

        {/* In Stock */}
        <div className="py-4 border-b border-[#1A1A1A]">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-xs tracking-widest uppercase text-[#FAF7F2]">In Stock Only</span>
            <button onClick={() => updateFilter('inStockOnly', !filters.inStockOnly)}
              className={cn('w-9 h-5 rounded-full transition-colors relative', filters.inStockOnly ? 'bg-[#C9A84C]' : 'bg-[#2A2A2A]')}>
              <span className={cn('absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform', filters.inStockOnly ? 'translate-x-4' : 'translate-x-0.5')} />
            </button>
          </label>
        </div>
      </div>
    </aside>
  );
}

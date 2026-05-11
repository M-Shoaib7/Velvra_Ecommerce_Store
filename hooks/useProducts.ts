'use client';
import { useMemo, useState } from 'react';
import { Product, FilterState } from '@/types';
import products from '@/data/products';

const defaultFilters: FilterState = {
  categories: [], brands: [], priceRange: [0, 50000],
  sizes: [], colors: [], fabrics: [], occasions: [],
  discount: '', rating: '', inStockOnly: false,
};

export function useProducts(initialFilters?: Partial<FilterState>) {
  const [filters, setFilters] = useState<FilterState>({ ...defaultFilters, ...initialFilters });
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const perPage = 24;

  const filtered = useMemo(() => {
    let list = [...products];
    if (filters.categories.length) list = list.filter(p => filters.categories.includes(p.category) || filters.categories.includes(p.subCategory));
    if (filters.brands.length) list = list.filter(p => filters.brands.includes(p.brand));
    list = list.filter(p => p.basePrice >= filters.priceRange[0] && p.basePrice <= filters.priceRange[1]);
    if (filters.sizes.length) list = list.filter(p => p.variants.some(v => v.sizes.some(s => filters.sizes.includes(s.size) && s.stock > 0)));
    if (filters.fabrics.length) list = list.filter(p => filters.fabrics.some(f => p.attributes.fabric.toLowerCase().includes(f.toLowerCase())));
    if (filters.occasions.length) list = list.filter(p => filters.occasions.some(o => p.attributes.occasions.includes(o)));
    if (filters.inStockOnly) list = list.filter(p => p.variants.some(v => v.sizes.some(s => s.stock > 0)));
    if (filters.discount) {
      const pct = parseInt(filters.discount);
      list = list.filter(p => p.compareAtPrice && ((p.compareAtPrice - p.basePrice) / p.compareAtPrice * 100) >= pct);
    }
    if (filters.rating) {
      const r = parseFloat(filters.rating);
      list = list.filter(p => p.rating >= r);
    }
    // sort
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.basePrice - b.basePrice); break;
      case 'price-desc': list.sort((a, b) => b.basePrice - a.basePrice); break;
      case 'popular': list.sort((a, b) => b.totalSales - a.totalSales); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'discount': list.sort((a, b) => {
        const da = a.compareAtPrice ? (a.compareAtPrice - a.basePrice) / a.compareAtPrice : 0;
        const db = b.compareAtPrice ? (b.compareAtPrice - b.basePrice) / b.compareAtPrice : 0;
        return db - da;
      }); break;
      default: list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return list;
  }, [filters, sort]);

  const paginated = useMemo(() => filtered.slice(0, page * perPage), [filtered, page]);
  const hasMore = paginated.length < filtered.length;

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };
  const resetFilters = () => { setFilters(defaultFilters); setPage(1); };
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.categories.length) count++;
    if (filters.brands.length) count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 50000) count++;
    if (filters.sizes.length) count++;
    if (filters.colors.length) count++;
    if (filters.fabrics.length) count++;
    if (filters.occasions.length) count++;
    if (filters.discount) count++;
    if (filters.rating) count++;
    if (filters.inStockOnly) count++;
    return count;
  }, [filters]);

  return { products: paginated, total: filtered.length, filters, sort, setSort, updateFilter, resetFilters, activeFilterCount, hasMore, loadMore: () => setPage(p => p + 1) };
}

export function useProduct(slug: string) {
  return useMemo(() => {
    const product = products.find(p => p.slug === slug || p.id === slug);
    if (!product) return null;
    const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 6);
    return { product, related };
  }, [slug]);
}

export function useFeaturedProducts() {
  return useMemo(() => products.filter(p => p.isFeatured).slice(0, 8), []);
}

export function useNewArrivals() {
  return useMemo(() => [...products].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8), []);
}

export function useSaleProducts() {
  return useMemo(() => products.filter(p => p.compareAtPrice).sort((a, b) => {
    const da = a.compareAtPrice ? (a.compareAtPrice - a.basePrice) / a.compareAtPrice : 0;
    const db = b.compareAtPrice ? (b.compareAtPrice - b.basePrice) / b.compareAtPrice : 0;
    return db - da;
  }), []);
}

export function useProductsByCategory(category: string) {
  return useMemo(() => products.filter(p => p.category === category || p.subCategory === category), [category]);
}

export function useProductsByBrand(brandSlug: string) {
  return useMemo(() => products.filter(p => p.brand.toLowerCase().replace(/\s+/g, '-') === brandSlug || p.brand.toLowerCase().replace(/[^a-z0-9]+/g, '-') === brandSlug), [brandSlug]);
}

export function useSearch(query: string) {
  return useMemo(() => {
    if (!query || query.length < 2) return { products: [], categories: [], brands: [] };
    const q = query.toLowerCase();
    const matchedProducts = products.filter(p =>
      p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) || p.tags.some(t => t.includes(q))
    ).slice(0, 8);
    const cats = [...new Set(matchedProducts.map(p => p.category))].slice(0, 3);
    const brnds = [...new Set(matchedProducts.map(p => p.brand))].slice(0, 3);
    return { products: matchedProducts, categories: cats, brands: brnds };
  }, [query]);
}

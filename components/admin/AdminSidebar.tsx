'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Package, ShoppingBag, Users, Tag, BarChart3, Settings, LogOut, Boxes } from 'lucide-react';
import { useAdminAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingBag },
  { label: 'Customers', href: '/admin/customers', icon: Users },
  { label: 'Promotions', href: '/admin/promotions', icon: Tag },
  { label: 'Inventory', href: '/admin/inventory', icon: Boxes },
  { label: 'Reports', href: '/admin/reports', icon: BarChart3 },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { adminLogout } = useAdminAuth();

  return (
    <aside className="w-56 bg-[#080808] border-r border-[#1A1A1A] flex flex-col fixed top-0 left-0 bottom-0 z-30">
      <div className="px-5 py-5 border-b border-[#1A1A1A]">
        <span className="text-xl text-[#C9A84C]" style={{ fontFamily: 'Cormorant Garamond, serif', letterSpacing: '0.2em' }}>VELVRA</span>
        <p className="text-[10px] text-[#3A3A3A] tracking-widest mt-0.5">Admin Panel</p>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || (href !== '/admin' && pathname.startsWith(href));
          return (
            <Link key={href} href={href}
              className={cn('flex items-center gap-3 px-3 py-2.5 rounded text-xs transition-all',
                active ? 'bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/20' : 'text-[#8A8A8A] hover:text-[#FAF7F2] hover:bg-[#1A1A1A]')}>
              <Icon size={15} />
              <span className="tracking-wider">{label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="px-3 py-4 border-t border-[#1A1A1A]">
        <button onClick={() => { adminLogout(); router.push('/admin/login'); }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs text-[#8A8A8A] hover:text-[#C1121F] hover:bg-[#C1121F]/10 transition-all">
          <LogOut size={15} /><span className="tracking-wider">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

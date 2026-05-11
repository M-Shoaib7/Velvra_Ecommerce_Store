import Link from 'next/link';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

const footerLinks = {
  'Shop': [
    { label: 'Women', href: '/shop/women' },
    { label: 'Men', href: '/shop/men' },
    { label: 'Kids', href: '/shop/kids' },
    { label: 'Accessories', href: '/shop/accessories' },
    { label: 'Sale', href: '/sale' },
    { label: 'New Arrivals', href: '/shop/new-arrivals' },
  ],
  'Help': [
    { label: 'Size Guide', href: '/size-guide' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Returns & Exchanges', href: '/returns' },
    { label: 'Order Tracking', href: '/orders' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQs', href: '/faqs' },
  ],
  'Company': [
    { label: 'About Velvra', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Blog', href: '/blog' },
    { label: 'Brands', href: '/brands' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#1A1A1A]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/">
              <span className="text-3xl text-[#C9A84C]" style={{ fontFamily: 'Cormorant Garamond, serif', letterSpacing: '0.25em' }}>VELVRA</span>
            </Link>
            <p className="mt-1 text-xs tracking-widest text-[#8A8A8A] uppercase">Wear Your Story</p>
            <p className="mt-4 text-sm text-[#8A8A8A] leading-relaxed max-w-xs">
              Pakistan&apos;s most curated luxury fashion destination. Discover 500+ premium brands, authentic products, and an unmatched shopping experience.
            </p>
            {/* Contact */}
            <div className="mt-6 space-y-2">
              <a href="https://wa.me/923001234567" className="flex items-center gap-2 text-sm text-[#8A8A8A] hover:text-[#C9A84C] transition-colors">
                <Phone size={14} /><span>+92 300 123 4567</span>
              </a>
              <a href="mailto:hello@velvra.pk" className="flex items-center gap-2 text-sm text-[#8A8A8A] hover:text-[#C9A84C] transition-colors">
                <Mail size={14} /><span>hello@velvra.pk</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-[#8A8A8A]">
                <MapPin size={14} /><span>Karachi, Pakistan</span>
              </div>
            </div>
            {/* Social */}
            <div className="mt-6 flex items-center gap-3">
              {['IG', 'FB', 'TW', 'YT'].map(label => (
                <a key={label} href="#" aria-label={label}
                  className="w-8 h-8 border border-[#2A2A2A] rounded-full flex items-center justify-center text-[#8A8A8A] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all text-[9px] font-semibold tracking-wider">
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#C9A84C] mb-5">{heading}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-[#8A8A8A] hover:text-[#FAF7F2] transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="mt-12 pt-8 border-t border-[#1A1A1A]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-3">Accepted Payments</p>
              <div className="flex items-center gap-3 flex-wrap">
                {['Cash on Delivery', 'EasyPaisa', 'JazzCash', 'Bank Transfer', 'Visa/MC'].map(p => (
                  <span key={p} className="px-3 py-1 border border-[#2A2A2A] rounded text-[10px] text-[#8A8A8A] tracking-wider">{p}</span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-6 text-[10px] text-[#8A8A8A] tracking-wider">
              <span>🔒 Secure Checkout</span>
              <span>🚚 Free Returns</span>
              <span>✓ Authentic Products</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1A1A1A] bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[#8A8A8A]">© 2024 Velvra. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs text-[#8A8A8A]">
            <Link href="/privacy" className="hover:text-[#C9A84C] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#C9A84C] transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-[#C9A84C] transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

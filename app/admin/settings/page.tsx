'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Store, Bell, Shield, Truck, CreditCard, Globe, Save, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const TABS = [
  { id: 'store', label: 'Store', icon: Store },
  { id: 'shipping', label: 'Shipping', icon: Truck },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'seo', label: 'SEO', icon: Globe },
];

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!value)}
      className={cn('w-10 h-5 rounded-full transition-colors relative flex-shrink-0', value ? 'bg-[#C9A84C]' : 'bg-[#2A2A2A]')}>
      <span className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform', value ? 'translate-x-5' : 'translate-x-0.5')} />
    </button>
  );
}

function Field({ label, sub, children }: { label: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-[#1A1A1A] last:border-0">
      <div className="flex-1 mr-8">
        <p className="text-xs text-[#FAF7F2]">{label}</p>
        {sub && <p className="text-[10px] text-[#3A3A3A] mt-0.5">{sub}</p>}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

function Input({ value, onChange, placeholder, type = 'text' }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      className="w-64 bg-[#080808] border border-[#2A2A2A] px-3 py-2 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
  );
}

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('store');
  const [saved, setSaved] = useState(false);

  // Store Settings
  const [storeName, setStoreName] = useState('Velvra');
  const [storeEmail, setStoreEmail] = useState('hello@velvra.pk');
  const [storePhone, setStorePhone] = useState('+92 300 1234567');
  const [storeAddress, setStoreAddress] = useState('DHA Phase 5, Lahore, Pakistan');
  const [currency, setCurrency] = useState('PKR');
  const [timezone, setTimezone] = useState('Asia/Karachi');

  // Shipping Settings
  const [freeShippingThreshold, setFreeShippingThreshold] = useState('5000');
  const [flatShippingRate, setFlatShippingRate] = useState('299');
  const [expressRate, setExpressRate] = useState('599');
  const [codAvailable, setCodAvailable] = useState(true);
  const [codCharge, setCodCharge] = useState('0');

  // Payment Settings
  const [easypaisaEnabled, setEasypaisaEnabled] = useState(true);
  const [jazzcashEnabled, setJazzcashEnabled] = useState(true);
  const [cardEnabled, setCardEnabled] = useState(false);
  const [bankEnabled, setBankEnabled] = useState(true);

  // Notification Settings
  const [orderConfirmEmail, setOrderConfirmEmail] = useState(true);
  const [orderConfirmSMS, setOrderConfirmSMS] = useState(true);
  const [shippingUpdateEmail, setShippingUpdateEmail] = useState(true);
  const [shippingUpdateSMS, setShippingUpdateSMS] = useState(false);
  const [adminNewOrder, setAdminNewOrder] = useState(true);
  const [adminLowStock, setAdminLowStock] = useState(true);
  const [lowStockThreshold, setLowStockThreshold] = useState('5');

  // Security
  const [twoFactor, setTwoFactor] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState('60');
  const [loginAttempts, setLoginAttempts] = useState('5');

  // SEO
  const [metaTitle, setMetaTitle] = useState('Velvra — Premium Fashion in Pakistan');
  const [metaDesc, setMetaDesc] = useState('Shop the finest designer fashion, luxury clothing, and accessories. Free shipping on orders above PKR 5,000.');
  const [ogImage, setOgImage] = useState('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl text-[#FAF7F2]" style={{ fontFamily: 'Playfair Display, serif' }}>Settings</h1>
          <p className="text-xs text-[#8A8A8A] mt-1">Manage your store configuration</p>
        </div>
        <button onClick={handleSave}
          className={cn('flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase font-semibold transition-colors rounded',
            saved ? 'bg-[#2D6A4F] text-white' : 'bg-[#C9A84C] text-[#080808] hover:bg-[#DFC078]')}>
          {saved ? <><Check size={14} />Saved!</> : <><Save size={14} />Save Changes</>}
        </button>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Tabs */}
        <aside className="w-48 flex-shrink-0">
          <nav className="space-y-0.5">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs transition-all text-left',
                  activeTab === id ? 'bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/20' : 'text-[#8A8A8A] hover:text-[#FAF7F2] hover:bg-[#1A1A1A]')}>
                <Icon size={14} />
                <span className="tracking-wider">{label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <motion.div key={activeTab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
            className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-6">

            {activeTab === 'store' && (
              <>
                <h2 className="text-sm text-[#C9A84C] tracking-widest uppercase mb-1">Store Information</h2>
                <p className="text-[10px] text-[#3A3A3A] mb-6">Basic details about your store</p>
                <Field label="Store Name"><Input value={storeName} onChange={setStoreName} /></Field>
                <Field label="Support Email"><Input value={storeEmail} onChange={setStoreEmail} type="email" /></Field>
                <Field label="Phone Number"><Input value={storePhone} onChange={setStorePhone} /></Field>
                <Field label="Business Address" sub="Used on invoices and receipts"><Input value={storeAddress} onChange={setStoreAddress} /></Field>
                <Field label="Currency" sub="Display currency for all prices">
                  <select value={currency} onChange={e => setCurrency(e.target.value)}
                    className="w-32 bg-[#080808] border border-[#2A2A2A] px-3 py-2 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
                    {['PKR', 'USD', 'EUR', 'GBP'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Timezone">
                  <select value={timezone} onChange={e => setTimezone(e.target.value)}
                    className="w-48 bg-[#080808] border border-[#2A2A2A] px-3 py-2 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded">
                    {['Asia/Karachi', 'Asia/Kolkata', 'UTC'].map(tz => <option key={tz} value={tz}>{tz}</option>)}
                  </select>
                </Field>
              </>
            )}

            {activeTab === 'shipping' && (
              <>
                <h2 className="text-sm text-[#C9A84C] tracking-widest uppercase mb-1">Shipping Configuration</h2>
                <p className="text-[10px] text-[#3A3A3A] mb-6">Shipping rates and delivery options</p>
                <Field label="Free Shipping Threshold (PKR)" sub="Orders above this amount get free shipping">
                  <Input value={freeShippingThreshold} onChange={setFreeShippingThreshold} type="number" />
                </Field>
                <Field label="Standard Shipping Rate (PKR)"><Input value={flatShippingRate} onChange={setFlatShippingRate} type="number" /></Field>
                <Field label="Express Shipping Rate (PKR)"><Input value={expressRate} onChange={setExpressRate} type="number" /></Field>
                <Field label="Cash on Delivery" sub="Allow COD payment option"><Toggle value={codAvailable} onChange={setCodAvailable} /></Field>
                <Field label="COD Surcharge (PKR)" sub="Additional charge for COD orders"><Input value={codCharge} onChange={setCodCharge} type="number" /></Field>
              </>
            )}

            {activeTab === 'payments' && (
              <>
                <h2 className="text-sm text-[#C9A84C] tracking-widest uppercase mb-1">Payment Methods</h2>
                <p className="text-[10px] text-[#3A3A3A] mb-6">Enable or disable payment options at checkout</p>
                <Field label="EasyPaisa" sub="Mobile wallet payments via EasyPaisa"><Toggle value={easypaisaEnabled} onChange={setEasypaisaEnabled} /></Field>
                <Field label="JazzCash" sub="Mobile wallet payments via JazzCash"><Toggle value={jazzcashEnabled} onChange={setJazzcashEnabled} /></Field>
                <Field label="Debit / Credit Card" sub="Online card payments (requires payment gateway)"><Toggle value={cardEnabled} onChange={setCardEnabled} /></Field>
                <Field label="Bank Transfer" sub="Manual bank transfer with order reference"><Toggle value={bankEnabled} onChange={setBankEnabled} /></Field>
                {!easypaisaEnabled && !jazzcashEnabled && !cardEnabled && !bankEnabled && (
                  <div className="mt-4 px-4 py-3 bg-[#C1121F]/10 border border-[#C1121F]/30 rounded text-xs text-[#C1121F]">
                    Warning: At least one payment method must be enabled (COD is always available).
                  </div>
                )}
              </>
            )}

            {activeTab === 'notifications' && (
              <>
                <h2 className="text-sm text-[#C9A84C] tracking-widest uppercase mb-1">Notification Settings</h2>
                <p className="text-[10px] text-[#3A3A3A] mb-6">Configure customer and admin notifications</p>
                <p className="text-[10px] text-[#C9A84C] tracking-widest uppercase mb-3">Customer Notifications</p>
                <Field label="Order Confirmation Email"><Toggle value={orderConfirmEmail} onChange={setOrderConfirmEmail} /></Field>
                <Field label="Order Confirmation SMS"><Toggle value={orderConfirmSMS} onChange={setOrderConfirmSMS} /></Field>
                <Field label="Shipping Update Email"><Toggle value={shippingUpdateEmail} onChange={setShippingUpdateEmail} /></Field>
                <Field label="Shipping Update SMS"><Toggle value={shippingUpdateSMS} onChange={setShippingUpdateSMS} /></Field>
                <p className="text-[10px] text-[#C9A84C] tracking-widest uppercase mt-6 mb-3">Admin Notifications</p>
                <Field label="New Order Alert"><Toggle value={adminNewOrder} onChange={setAdminNewOrder} /></Field>
                <Field label="Low Stock Alert"><Toggle value={adminLowStock} onChange={setAdminLowStock} /></Field>
                <Field label="Low Stock Threshold" sub="Alert when stock falls below this number">
                  <Input value={lowStockThreshold} onChange={setLowStockThreshold} type="number" />
                </Field>
              </>
            )}

            {activeTab === 'security' && (
              <>
                <h2 className="text-sm text-[#C9A84C] tracking-widest uppercase mb-1">Security Settings</h2>
                <p className="text-[10px] text-[#3A3A3A] mb-6">Admin access and security configuration</p>
                <Field label="Two-Factor Authentication" sub="Require 2FA for admin login"><Toggle value={twoFactor} onChange={setTwoFactor} /></Field>
                <Field label="Session Timeout (minutes)" sub="Auto-logout after inactivity">
                  <Input value={sessionTimeout} onChange={setSessionTimeout} type="number" />
                </Field>
                <Field label="Max Login Attempts" sub="Lock account after failed attempts">
                  <Input value={loginAttempts} onChange={setLoginAttempts} type="number" />
                </Field>
                <div className="mt-6 pt-4 border-t border-[#1A1A1A]">
                  <p className="text-[10px] text-[#C9A84C] tracking-widest uppercase mb-3">Change Admin Password</p>
                  <div className="space-y-3">
                    <Input value="" onChange={() => {}} placeholder="Current password" type="password" />
                    <Input value="" onChange={() => {}} placeholder="New password" type="password" />
                    <Input value="" onChange={() => {}} placeholder="Confirm new password" type="password" />
                    <button className="px-4 py-2 bg-[#1A1A1A] border border-[#2A2A2A] text-[#8A8A8A] text-xs tracking-widest uppercase rounded hover:border-[#C9A84C]/30 hover:text-[#C9A84C] transition-colors">
                      Update Password
                    </button>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'seo' && (
              <>
                <h2 className="text-sm text-[#C9A84C] tracking-widest uppercase mb-1">SEO & Meta</h2>
                <p className="text-[10px] text-[#3A3A3A] mb-6">Search engine optimization settings</p>
                <Field label="Meta Title" sub="Shown in browser tabs and search results">
                  <input value={metaTitle} onChange={e => setMetaTitle(e.target.value)}
                    className="w-80 bg-[#080808] border border-[#2A2A2A] px-3 py-2 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
                </Field>
                <div className="py-4 border-b border-[#1A1A1A]">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 mr-8">
                      <p className="text-xs text-[#FAF7F2]">Meta Description</p>
                      <p className="text-[10px] text-[#3A3A3A] mt-0.5">Shown in search result snippets (160 chars max)</p>
                    </div>
                    <textarea value={metaDesc} onChange={e => setMetaDesc(e.target.value)} rows={3}
                      className="w-80 bg-[#080808] border border-[#2A2A2A] px-3 py-2 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded resize-none" />
                  </div>
                  <p className={cn('text-[10px] mt-1 text-right', metaDesc.length > 160 ? 'text-[#C1121F]' : 'text-[#3A3A3A]')}>{metaDesc.length}/160</p>
                </div>
                <Field label="OG Image URL" sub="Social media share preview image">
                  <input value={ogImage} onChange={e => setOgImage(e.target.value)}
                    className="w-80 bg-[#080808] border border-[#2A2A2A] px-3 py-2 text-xs text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
                </Field>
                {ogImage && (
                  <div className="mt-4">
                    <p className="text-[10px] text-[#3A3A3A] mb-2">Preview:</p>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={ogImage} alt="OG Preview" className="w-full max-w-xs h-40 object-cover rounded border border-[#2A2A2A]" />
                  </div>
                )}
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

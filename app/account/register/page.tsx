'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', password: '', confirmPassword: '', gender: 'Female' as 'Male' | 'Female' | 'Prefer not to say' });

  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const result = register({ fullName: form.fullName, email: form.email, phone: form.phone, password: form.password, gender: form.gender });
    if (result.success) { toast.success('Account created! Welcome to Velvra.'); router.push('/account/dashboard'); }
    else toast.error(result.message);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/"><span className="text-3xl text-[#C9A84C]" style={{ fontFamily: 'Cormorant Garamond, serif', letterSpacing: '0.25em' }}>VELVRA</span></Link>
        </div>
        <h1 className="text-2xl text-[#FAF7F2] mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>Create Account</h1>
        <p className="text-sm text-[#8A8A8A] mb-8">Join Velvra for an elevated shopping experience</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { key: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Your full name' },
            { key: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
            { key: 'phone', label: 'Phone Number', type: 'tel', placeholder: '03xxxxxxxxx' },
          ].map(({ key, label, type, placeholder }) => (
            <div key={key}>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">{label}</label>
              <input type={type} value={form[key as keyof typeof form]} onChange={e => update(key, e.target.value)} required placeholder={placeholder}
                className="w-full bg-[#0D0D0D] border border-[#2A2A2A] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded transition-colors" />
            </div>
          ))}

          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Gender</label>
            <div className="flex gap-3">
              {(['Female', 'Male', 'Prefer not to say'] as const).map(g => (
                <button key={g} type="button" onClick={() => update('gender', g)}
                  className={`flex-1 py-2.5 text-xs border rounded transition-all ${form.gender === g ? 'border-[#C9A84C] bg-[#C9A84C]/10 text-[#C9A84C]' : 'border-[#2A2A2A] text-[#8A8A8A] hover:border-[#C9A84C]/40'}`}>
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Password</label>
            <div className="relative">
              <input type={showPw ? 'text' : 'password'} value={form.password} onChange={e => update('password', e.target.value)} required placeholder="Min. 6 characters"
                className="w-full bg-[#0D0D0D] border border-[#2A2A2A] px-4 pr-10 py-3 text-sm text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded transition-colors" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3A3A3A] hover:text-[#8A8A8A]">
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Confirm Password</label>
            <input type="password" value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} required placeholder="Re-enter password"
              className="w-full bg-[#0D0D0D] border border-[#2A2A2A] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded transition-colors" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded disabled:opacity-60">
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-[#8A8A8A] mt-8">
          Already have an account?{' '}
          <Link href="/account/login" className="text-[#C9A84C] hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}

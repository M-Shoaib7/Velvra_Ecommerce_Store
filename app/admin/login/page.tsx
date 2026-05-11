'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock, Mail } from 'lucide-react';
import { useAdminAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

export default function AdminLoginPage() {
  const router = useRouter();
  const { adminLogin } = useAdminAuth();
  const [email, setEmail] = useState('admin@velvra.pk');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));
    const ok = adminLogin(email, password);
    if (ok) { toast.success('Welcome, Admin!'); router.push('/admin'); }
    else toast.error('Invalid credentials');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
        <div className="text-center mb-10">
          <span className="text-3xl text-[#C9A84C]" style={{ fontFamily: 'Cormorant Garamond, serif', letterSpacing: '0.25em' }}>VELVRA</span>
          <p className="text-xs text-[#3A3A3A] mt-1 tracking-widest uppercase">Admin Panel</p>
        </div>
        <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-8">
          <h1 className="text-xl text-[#FAF7F2] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>Administrator Login</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Email</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A3A3A]" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  className="w-full bg-[#080808] border border-[#2A2A2A] pl-9 pr-4 py-3 text-sm text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A3A3A]" />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
                  className="w-full bg-[#080808] border border-[#2A2A2A] pl-9 pr-4 py-3 text-sm text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded" />
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-3 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded disabled:opacity-60">
              {loading ? 'Signing in...' : 'Sign In to Admin'}
            </button>
          </form>
          <p className="text-[10px] text-[#3A3A3A] text-center mt-4">Demo: admin@velvra.pk / admin123</p>
        </div>
      </motion.div>
    </div>
  );
}

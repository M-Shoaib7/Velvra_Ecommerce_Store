'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(email, password);
    if (result.success) {
      toast.success('Welcome back!');
      router.push('/account/dashboard');
    } else {
      toast.error(result.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#080808] flex">
      {/* Left — editorial image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&h=1200&fit=crop" alt="Fashion" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#080808]/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-12">
          <span className="text-4xl text-[#C9A84C]" style={{ fontFamily: 'Cormorant Garamond, serif', letterSpacing: '0.25em' }}>VELVRA</span>
          <p className="text-sm text-[#FAF7F2]/60 mt-2 tracking-widest uppercase">Wear Your Story</p>
        </div>
      </div>

      {/* Right — form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="lg:hidden text-center mb-10">
            <span className="text-3xl text-[#C9A84C]" style={{ fontFamily: 'Cormorant Garamond, serif', letterSpacing: '0.25em' }}>VELVRA</span>
          </div>
          <h1 className="text-2xl text-[#FAF7F2] mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>Welcome Back</h1>
          <p className="text-sm text-[#8A8A8A] mb-8">Sign in to your Velvra account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A3A3A]" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="your@email.com"
                  className="w-full bg-[#0D0D0D] border border-[#2A2A2A] pl-9 pr-4 py-3 text-sm text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3A3A3A]" />
                <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••"
                  className="w-full bg-[#0D0D0D] border border-[#2A2A2A] pl-9 pr-10 py-3 text-sm text-[#FAF7F2] placeholder-[#3A3A3A] outline-none focus:border-[#C9A84C] rounded transition-colors" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3A3A3A] hover:text-[#8A8A8A]">
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div className="flex justify-end">
              <Link href="/account/forgot-password" className="text-xs text-[#C9A84C] hover:underline">Forgot password?</Link>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-3.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded disabled:opacity-60">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="relative my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-[#1A1A1A]" />
            <span className="text-xs text-[#3A3A3A]">OR</span>
            <div className="flex-1 h-px bg-[#1A1A1A]" />
          </div>

          <button onClick={() => { login('ayesha.siddiqui@gmail.com', 'demo'); router.push('/account/dashboard'); }}
            className="w-full py-3 border border-[#2A2A2A] text-xs text-[#8A8A8A] hover:border-[#C9A84C] hover:text-[#FAF7F2] transition-all rounded">
            Continue as Guest (Demo Account)
          </button>

          <p className="text-center text-sm text-[#8A8A8A] mt-8">
            Don&apos;t have an account?{' '}
            <Link href="/account/register" className="text-[#C9A84C] hover:underline">Create one</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Gift, Star, ShoppingBag, Heart, Share2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const HOW_TO_EARN = [
  { icon: ShoppingBag, label: 'Every Purchase', desc: 'Earn 1 point per PKR 10 spent', pts: '+10 pts' },
  { icon: Star, label: 'Write a Review', desc: 'Share your experience', pts: '+50 pts' },
  { icon: Heart, label: 'First Wishlist', desc: 'Save your first item', pts: '+25 pts' },
  { icon: Share2, label: 'Refer a Friend', desc: 'When they place first order', pts: '+200 pts' },
];

export default function RewardsPage() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => { if (!user) router.push('/account/login'); }, [user, router]);
  if (!user) return null;

  const pkrValue = Math.floor(user.rewardPoints / 10);

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/account/dashboard" className="flex items-center gap-2 text-xs text-[#8A8A8A] hover:text-[#C9A84C] mb-6 transition-colors"><ArrowLeft size={14} />Dashboard</Link>
        <h1 className="text-2xl text-[#FAF7F2] mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>Reward Points</h1>

        {/* Balance card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden bg-gradient-to-br from-[#C9A84C]/20 to-[#080808] border border-[#C9A84C]/30 rounded p-8 mb-8 text-center">
          <Gift size={40} className="text-[#C9A84C] mx-auto mb-4" />
          <p className="text-5xl font-medium text-[#C9A84C] mb-2">{user.rewardPoints.toLocaleString()}</p>
          <p className="text-sm text-[#8A8A8A]">points = PKR {pkrValue.toLocaleString()} value</p>
          <p className="text-xs text-[#8A8A8A] mt-4">Use at checkout · 10 pts = PKR 1</p>
        </motion.div>

        {/* How to earn */}
        <h2 className="text-lg text-[#FAF7F2] mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>How to Earn Points</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {HOW_TO_EARN.map(({ icon: Icon, label, desc, pts }) => (
            <div key={label} className="flex items-center gap-4 p-4 bg-[#0D0D0D] border border-[#1A1A1A] rounded hover:border-[#C9A84C]/20 transition-colors">
              <div className="w-10 h-10 bg-[#C9A84C]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-[#C9A84C]" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-[#FAF7F2]">{label}</p>
                <p className="text-xs text-[#8A8A8A]">{desc}</p>
              </div>
              <span className="text-sm text-[#2D6A4F] font-medium">{pts}</span>
            </div>
          ))}
        </div>

        {/* Points history placeholder */}
        <h2 className="text-lg text-[#FAF7F2] mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>Points History</h2>
        <div className="bg-[#0D0D0D] border border-[#1A1A1A] rounded overflow-hidden">
          <div className="grid grid-cols-3 px-5 py-3 border-b border-[#1A1A1A] text-[10px] tracking-widest uppercase text-[#8A8A8A]">
            <span>Activity</span><span className="text-center">Date</span><span className="text-right">Points</span>
          </div>
          {[
            { activity: 'Account Created', date: user.createdAt, pts: '+100' },
            { activity: 'First Purchase Bonus', date: user.createdAt, pts: '+50' },
          ].map((r, i) => (
            <div key={i} className="grid grid-cols-3 px-5 py-4 border-b border-[#1A1A1A] last:border-0 text-sm">
              <span className="text-[#FAF7F2]">{r.activity}</span>
              <span className="text-[#8A8A8A] text-center text-xs">{new Date(r.date).toLocaleDateString()}</span>
              <span className="text-[#2D6A4F] text-right font-medium">{r.pts}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

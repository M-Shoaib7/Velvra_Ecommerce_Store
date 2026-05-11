'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const router = useRouter();
  const { user, updateProfile } = useAuth();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', gender: 'Female' as 'Male'|'Female'|'Prefer not to say', dateOfBirth: '' });

  useEffect(() => {
    if (!user) { router.push('/account/login'); return; }
    setForm({ fullName: user.fullName, email: user.email, phone: user.phone, gender: user.gender, dateOfBirth: user.dateOfBirth || '' });
  }, [user, router]);

  if (!user) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(r => setTimeout(r, 600));
    updateProfile(form);
    toast.success('Profile updated!');
    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/account/dashboard" className="flex items-center gap-2 text-xs text-[#8A8A8A] hover:text-[#C9A84C] mb-6 transition-colors"><ArrowLeft size={14} />Dashboard</Link>
        <h1 className="text-2xl text-[#FAF7F2] mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>My Profile</h1>

        {/* Avatar */}
        <div className="flex items-center gap-5 mb-8 p-5 bg-[#0D0D0D] border border-[#1A1A1A] rounded">
          <div className="w-16 h-16 bg-[#C9A84C]/20 border border-[#C9A84C]/30 rounded-full flex items-center justify-center">
            <User size={28} className="text-[#C9A84C]" />
          </div>
          <div>
            <p className="text-[#FAF7F2] font-medium">{user.fullName}</p>
            <p className="text-xs text-[#8A8A8A]">Member since {new Date(user.createdAt).getFullYear()}</p>
            <p className="text-xs text-[#C9A84C] mt-1">{user.rewardPoints.toLocaleString()} reward points</p>
          </div>
        </div>

        <motion.form onSubmit={handleSave} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#0D0D0D] border border-[#1A1A1A] rounded p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { key: 'fullName', label: 'Full Name', type: 'text' },
              { key: 'email', label: 'Email Address', type: 'email' },
              { key: 'phone', label: 'Phone Number', type: 'tel' },
              { key: 'dateOfBirth', label: 'Date of Birth', type: 'date' },
            ].map(({ key, label, type }) => (
              <div key={key}>
                <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-1.5">{label}</label>
                <input type={type} value={form[key as keyof typeof form]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                  className="w-full bg-[#080808] border border-[#2A2A2A] px-4 py-3 text-sm text-[#FAF7F2] outline-none focus:border-[#C9A84C] rounded transition-colors" />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-[10px] tracking-widest uppercase text-[#8A8A8A] mb-2">Gender</label>
            <div className="flex gap-3">
              {(['Female', 'Male', 'Prefer not to say'] as const).map(g => (
                <button key={g} type="button" onClick={() => setForm(p => ({ ...p, gender: g }))}
                  className={`flex-1 py-2.5 text-xs border rounded transition-all ${form.gender === g ? 'border-[#C9A84C] bg-[#C9A84C]/10 text-[#C9A84C]' : 'border-[#2A2A2A] text-[#8A8A8A] hover:border-[#C9A84C]/40'}`}>
                  {g}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" disabled={saving}
            className="w-full py-3.5 bg-[#C9A84C] text-[#080808] text-xs tracking-widest uppercase font-semibold hover:bg-[#DFC078] transition-colors rounded disabled:opacity-60">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </motion.form>
      </div>
    </div>
  );
}

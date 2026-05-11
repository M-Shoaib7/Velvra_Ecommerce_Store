'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

const TABS = ['Women', 'Men', 'Kids', 'Shoes'];

const SIZE_DATA = {
  Women: [
    { size: 'XS', chest: '32"', waist: '26"', hip: '35"', length: '53"' },
    { size: 'S', chest: '34"', waist: '28"', hip: '37"', length: '54"' },
    { size: 'M', chest: '36"', waist: '30"', hip: '39"', length: '55"' },
    { size: 'L', chest: '38"', waist: '32"', hip: '41"', length: '56"' },
    { size: 'XL', chest: '40"', waist: '34"', hip: '43"', length: '57"' },
    { size: 'XXL', chest: '42"', waist: '36"', hip: '45"', length: '58"' },
    { size: 'XXXL', chest: '44"', waist: '38"', hip: '47"', length: '59"' },
  ],
  Men: [
    { size: 'S', chest: '36"', waist: '30"', hip: '37"', length: '28"' },
    { size: 'M', chest: '38"', waist: '32"', hip: '39"', length: '29"' },
    { size: 'L', chest: '40"', waist: '34"', hip: '41"', length: '30"' },
    { size: 'XL', chest: '42"', waist: '36"', hip: '43"', length: '30"' },
    { size: 'XXL', chest: '44"', waist: '38"', hip: '45"', length: '31"' },
    { size: 'XXXL', chest: '46"', waist: '40"', hip: '47"', length: '32"' },
  ],
  Kids: [
    { size: '2-3 yrs', chest: '21"', waist: '20"', hip: '22"', length: '20"' },
    { size: '4-5 yrs', chest: '23"', waist: '22"', hip: '24"', length: '22"' },
    { size: '6-7 yrs', chest: '25"', waist: '23"', hip: '26"', length: '25"' },
    { size: '8-10 yrs', chest: '28"', waist: '25"', hip: '29"', length: '28"' },
    { size: '11-13 yrs', chest: '31"', waist: '27"', hip: '32"', length: '32"' },
    { size: '14 yrs', chest: '33"', waist: '28"', hip: '34"', length: '35"' },
  ],
  Shoes: [
    { size: 'EU 35', chest: 'UK 2', waist: 'US 4.5', hip: '22 cm', length: '' },
    { size: 'EU 36', chest: 'UK 3', waist: 'US 5.5', hip: '23 cm', length: '' },
    { size: 'EU 37', chest: 'UK 4', waist: 'US 6.5', hip: '24 cm', length: '' },
    { size: 'EU 38', chest: 'UK 5', waist: 'US 7.5', hip: '24.5 cm', length: '' },
    { size: 'EU 39', chest: 'UK 6', waist: 'US 8.5', hip: '25 cm', length: '' },
    { size: 'EU 40', chest: 'UK 7', waist: 'US 9', hip: '25.5 cm', length: '' },
    { size: 'EU 41', chest: 'UK 7.5', waist: 'US 9.5', hip: '26 cm', length: '' },
  ],
};

const HEADERS: Record<string, string[]> = {
  Women: ['Size', 'Chest', 'Waist', 'Hip', 'Length'],
  Men: ['Size', 'Chest', 'Waist', 'Hip', 'Trouser'],
  Kids: ['Age', 'Chest', 'Waist', 'Hip', 'Length'],
  Shoes: ['EU', 'UK', 'US', 'Foot Length', ''],
};

export default function SizeGuidePage() {
  const [tab, setTab] = useState('Women');
  const rows = SIZE_DATA[tab as keyof typeof SIZE_DATA];
  const headers = HEADERS[tab];

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-2">Measurements</p>
          <h1 className="text-3xl text-[#FAF7F2] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>Size Guide</h1>
          <p className="text-sm text-[#8A8A8A] mb-10">Find your perfect fit with our comprehensive size guide.</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2.5 text-xs tracking-widest uppercase border transition-all ${tab === t ? 'bg-[#C9A84C] text-[#080808] border-[#C9A84C]' : 'border-[#2A2A2A] text-[#8A8A8A] hover:border-[#C9A84C]/40'}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded border border-[#1A1A1A]">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#0D0D0D] border-b border-[#1A1A1A]">
                {headers.filter(h => h).map(h => (
                  <th key={h} className="px-5 py-3.5 text-[10px] tracking-widest uppercase text-[#C9A84C] text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className={`border-b border-[#1A1A1A] hover:bg-[#C9A84C]/5 transition-colors ${i % 2 === 0 ? 'bg-[#080808]' : 'bg-[#0A0A0A]'}`}>
                  {Object.values(row).filter(v => v !== '').map((val, j) => (
                    <td key={j} className={`px-5 py-3.5 text-sm ${j === 0 ? 'text-[#C9A84C] font-medium' : 'text-[#8A8A8A]'}`}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* How to measure */}
        <div className="mt-12 bg-[#0D0D0D] border border-[#1A1A1A] rounded p-8">
          <h2 className="text-xl text-[#FAF7F2] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>How to Measure</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Chest / Bust', desc: 'Measure around the fullest part of your chest, keeping the tape horizontal.' },
              { title: 'Waist', desc: 'Measure around your natural waistline, keeping the tape comfortably loose.' },
              { title: 'Hip', desc: 'Measure around the fullest part of your hips, about 8 inches below your waist.' },
              { title: 'Length', desc: 'Measure from the top of your shoulder down to your desired hemline.' },
            ].map(({ title, desc }) => (
              <div key={title} className="flex gap-3">
                <div className="w-1 bg-[#C9A84C] rounded-full flex-shrink-0" />
                <div>
                  <p className="text-sm text-[#FAF7F2] font-medium mb-1">{title}</p>
                  <p className="text-xs text-[#8A8A8A] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-[#1A1A1A]">
            <p className="text-xs text-[#8A8A8A]">
              Still unsure?{' '}
              <a href="https://wa.me/923001234567" className="text-[#C9A84C] hover:underline">Chat with us on WhatsApp</a>{' '}
              for personalised sizing advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

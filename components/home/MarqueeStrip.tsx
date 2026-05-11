export default function MarqueeStrip() {
  const text = '✦ FREE SHIPPING ABOVE PKR 5,000 ✦ EASY RETURNS ✦ CASH ON DELIVERY ✦ 500+ PREMIUM BRANDS ✦ EID COLLECTION NOW LIVE ✦ AUTHENTIC PRODUCTS GUARANTEED ';
  const items = Array(6).fill(text);

  return (
    <div className="bg-[#C9A84C] overflow-hidden py-3">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="text-[10px] tracking-[0.25em] text-[#080808] font-medium flex-shrink-0" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.75rem' }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

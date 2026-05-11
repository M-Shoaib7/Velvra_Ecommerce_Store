'use client';
import { useEffect, useState } from 'react';

function getTimeLeft(target: Date) {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}

interface CountdownTimerProps {
  targetDate?: Date;
  className?: string;
}

export default function CountdownTimer({ targetDate, className }: CountdownTimerProps) {
  const target = targetDate || new Date('2025-04-10T00:00:00');
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(target));

  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(getTimeLeft(target)), 1000);
    return () => clearInterval(interval);
  }, [target]);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Sec', value: timeLeft.seconds },
  ];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {units.map(({ label, value }, i) => (
        <div key={label} className="flex items-center gap-3">
          <div className="text-center">
            <div className="bg-[#1A1A1A] border border-[#C9A84C]/30 rounded px-3 py-2 min-w-[52px]">
              <span className="text-2xl font-medium text-[#C9A84C] flip-digit" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {String(value).padStart(2, '0')}
              </span>
            </div>
            <p className="text-[9px] tracking-widest uppercase text-[#8A8A8A] mt-1">{label}</p>
          </div>
          {i < units.length - 1 && <span className="text-[#C9A84C] text-xl font-light mb-4">:</span>}
        </div>
      ))}
    </div>
  );
}

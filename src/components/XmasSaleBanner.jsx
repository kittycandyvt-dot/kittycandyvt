import React, { useEffect, useState } from "react";
import { Gift } from "lucide-react";
import { xmasSale } from "@/data/siteData";

function getRemaining(endsAt) {
  const diff = new Date(endsAt).getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function XmasSaleBanner() {
  const [remaining, setRemaining] = useState(() => getRemaining(xmasSale.endsAt));

  useEffect(() => {
    const timer = setInterval(() => {
      setRemaining(getRemaining(xmasSale.endsAt));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!remaining) return null;

  const units = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Mins", value: remaining.minutes },
    { label: "Secs", value: remaining.seconds },
  ];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-plum-900 via-plum-800 to-plum-900 border border-gold-400/40 shadow-lg px-6 py-6 md:px-10 md:py-7 mb-8">
      <div className="pointer-events-none absolute -top-10 -right-6 text-7xl opacity-20 select-none">🎄</div>
      <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div className="flex items-start gap-3">
          <span className="grid place-items-center w-11 h-11 rounded-full bg-gold-400/20 text-gold-200 shrink-0">
            <Gift size={20} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gold-300">
              {xmasSale.title}
            </p>
            <h3 className="font-display text-xl md:text-2xl font-bold text-white mt-1">
              Merry Kitty Christmas 🎁
            </h3>
            <p className="text-sm text-plum-100 mt-1 max-w-xl">{xmasSale.message}</p>
          </div>
        </div>

        <div className="flex gap-2 md:gap-3">
          {units.map((u) => (
            <div
              key={u.label}
              className="min-w-[62px] rounded-2xl bg-white/10 border border-white/15 px-3 py-2 text-center backdrop-blur-sm"
            >
              <p className="font-display text-xl md:text-2xl font-bold text-white tabular-nums">
                {String(u.value).padStart(2, "0")}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-gold-200">{u.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
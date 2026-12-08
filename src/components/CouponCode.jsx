import React, { useState } from "react";
import { Tag, Copy, Check } from "lucide-react";

export default function CouponCode({ code, label }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-gold-400 bg-gold-50 px-6 py-5 mb-8">
      <div className="flex items-center gap-3">
        <span className="grid place-items-center w-10 h-10 rounded-full bg-gold-200 text-gold-800 shrink-0">
          <Tag size={18} />
        </span>
        <div>
          <p className="font-display font-bold text-plum-900">{label}</p>
          <p className="text-sm text-plum-500">
            Use code{" "}
            <span className="font-mono font-bold tracking-wider text-pink-600">{code}</span>{" "}
            at checkout.
          </p>
        </div>
      </div>

      <button
        onClick={copy}
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-105 transition-transform shadow"
      >
        {copied ? <Check size={15} /> : <Copy size={15} />}
        {copied ? "Copied!" : "Copy code"}
      </button>
    </div>
  );
}
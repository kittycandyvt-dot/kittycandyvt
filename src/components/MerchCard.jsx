import React from "react";
import { ShoppingBag } from "lucide-react";

export default function MerchCard({ item }) {
  return (
    <div className="rounded-3xl bg-white border border-pink-100 overflow-hidden hover:shadow-xl transition-shadow flex flex-col">
      <div className="relative aspect-square bg-gradient-to-br from-pink-100 to-fuchsia-100 grid place-items-center text-5xl overflow-hidden">
        {item.img ? (
          <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <span>🎁</span>
        )}
        {item.discount && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-plum-900 bg-gold-300 shadow">
            {item.discount}
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        {item.category && (
          <span className="text-xs font-semibold text-pink-500 uppercase tracking-wide">
            {item.category}
          </span>
        )}
        <h3 className="font-bold text-plum-900 mt-1">{item.name}</h3>
        <p className="text-sm text-plum-400 mt-1">{item.desc}</p>

        {item.includes && (
          <p className="text-xs text-plum-500 mt-3">
            <span className="font-semibold text-plum-700">Includes:</span>{" "}
            {item.includes.join(" · ")}
          </p>
        )}

        <div className="flex items-center justify-between mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold text-plum-900">{item.price}</span>
            {item.compareAt && (
              <span className="text-sm text-plum-400 line-through">{item.compareAt}</span>
            )}
          </div>

          {item.available && item.link ? (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold transition-all text-white bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-105 shadow"
            >
              <ShoppingBag size={14} /> Buy
            </a>
          ) : (
            <button
              disabled={!item.available}
              className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                item.available
                  ? "text-white bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:scale-105 shadow"
                  : "text-plum-400 bg-pink-50 cursor-not-allowed"
              }`}
            >
              {item.available ? (
                <>
                  <ShoppingBag size={14} /> Buy
                </>
              ) : (
                "Sold Out"
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
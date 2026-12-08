import React, { useState } from "react";
import { merch, merchCategories, merchBundles } from "@/data/siteData";
import SectionHeading from "@/components/SectionHeading";
import MerchCard from "@/components/MerchCard";
import XmasSaleBanner from "@/components/XmasSaleBanner";

export default function Merch() {
  const [active, setActive] = useState("All");
  const cats = ["All", ...merchCategories];
  const listed = active === "All" ? merch : merch.filter((m) => m.category === active);
  const filtered = [...listed].sort(
    (a, b) => (b.category === "Christmas") - (a.category === "Christmas")
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
      <SectionHeading eyebrow="Merch" title="Cute Merch Store 🛍️" subtitle="Take a little piece of the magic home with you." />

      <XmasSaleBanner />

      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              active === c
                ? "text-white bg-gradient-to-r from-pink-500 to-fuchsia-500 shadow"
                : "text-plum-600 bg-white border border-pink-100 hover:bg-pink-50"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((m) => (
          <MerchCard key={m.name} item={m} />
        ))}
      </div>

      {merchBundles.length > 0 && (
        <section className="mt-16">
          <SectionHeading
            eyebrow="Bundle Sets"
            title="Save more, get the whole set 🎀"
            subtitle="Every piece of the collection together, at a friendlier price."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {merchBundles.map((b) => (
              <MerchCard key={b.name} item={b} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
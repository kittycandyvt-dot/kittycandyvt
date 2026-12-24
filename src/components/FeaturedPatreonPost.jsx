import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Music, ExternalLink } from "lucide-react";

export default function FeaturedPatreonPost() {
  const [post, setPost] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await base44.functions.invoke("getPatreonLatestPost", {});
        if (active && res.data?.configured && res.data.post) {
          setPost(res.data.post);
        }
      } catch {
        // stays hidden until Patreon is connected
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  if (!post) return null;

  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div className="mb-10 rounded-3xl border border-orange-900/30 bg-gradient-to-br from-[#1a0b10]/95 to-[#12070a]/95 p-6 md:p-8 relative overflow-hidden">
      <div className="absolute -top-16 -right-16 w-56 h-56 bg-orange-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 flex flex-col md:flex-row gap-6 md:items-center">
        {post.imageUrl && (
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full md:w-48 h-40 md:h-32 object-cover rounded-2xl border border-orange-900/30"
          />
        )}

        <div className="flex-1 text-center md:text-left">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-orange-400 mb-2">
            <Music size={14} /> New on Patreon
          </span>

          <h3 className="font-display text-xl md:text-2xl font-bold text-white">
            {post.title}
          </h3>

          {post.excerpt && (
            <p className="text-sm text-pink-100/60 mt-2">{post.excerpt}</p>
          )}

          {date && (
            <p className="text-xs text-pink-300/40 mt-2">{date}</p>
          )}
        </div>

        <a
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-orange-500 to-pink-600 shadow-lg hover:scale-105 transition-transform shrink-0"
        >
          Listen on Patreon <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
}
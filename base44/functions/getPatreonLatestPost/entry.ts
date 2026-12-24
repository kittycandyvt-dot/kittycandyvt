import { secrets } from 'base44:runtime';

const CACHE_MS = 5 * 60 * 1000;
let cache: { at: number; data: any } | null = null;

function toText(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function toExcerpt(html: string, max = 240) {
  const text = toText(html || '');
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}

function firstImage(html: string) {
  const match = /<img[^>]+src=["']([^"']+)["']/i.exec(html || '');
  return match ? match[1] : null;
}

export default async function (req: Request): Promise<Response> {
  try {
    if (cache && Date.now() - cache.at < CACHE_MS) {
      return Response.json(cache.data);
    }

    let token = '';
    let campaignId = '';
    try {
      token = secrets.get('PATREON_ACCESS_TOKEN') || '';
      campaignId = secrets.get('PATREON_CAMPAIGN_ID') || '';
    } catch {
      token = '';
    }

    if (!token || !campaignId) {
      return Response.json({ configured: false, post: null });
    }

    const url =
      `https://www.patreon.com/api/oauth2/v2/campaigns/${encodeURIComponent(campaignId)}/posts` +
      '?fields%5Bpost%5D=title,content,teaser_text,published_at,url,is_paid&sort=-published_at&page%5Bcount%5D=1';

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      return Response.json({ configured: true, post: null });
    }

    const json = await res.json();
    const item = json?.data?.[0];
    if (!item) {
      return Response.json({ configured: true, post: null });
    }

    const attrs = item.attributes || {};
    const data = {
      configured: true,
      post: {
        title: (attrs.title || 'New audio on Patreon').trim(),
        excerpt: toExcerpt(attrs.teaser_text || attrs.content || ''),
        url: attrs.url || 'https://www.patreon.com/c/SpicyKittyxxVA',
        publishedAt: attrs.published_at || null,
        isPaid: Boolean(attrs.is_paid),
        imageUrl: firstImage(attrs.content || ''),
      },
    };

    cache = { at: Date.now(), data };
    return Response.json(data);
  } catch (error: any) {
    return Response.json({ configured: false, post: null, error: error?.message || 'Failed to load Patreon post' });
  }
}
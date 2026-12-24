import { secrets } from 'base44:runtime';

const CACHE_MS = 60 * 1000;
const API = 'https://www.patreon.com/api/oauth2/v2';
const POST_FIELDS = 'title,content,published_at,url,is_paid';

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

async function patreonGet(path: string, token: string) {
  return fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(10000),
  });
}

function postsPath(campaignId: string) {
  return `/campaigns/${encodeURIComponent(campaignId)}/posts` +
    `?fields%5Bpost%5D=${POST_FIELDS}&page%5Bcount%5D=100`;
}

async function findCampaignId(token: string) {
  const res = await patreonGet('/campaigns?fields%5Bcampaign%5D=vanity,creation_name&page%5Bcount%5D=10', token);
  if (!res.ok) {
    const body = await res.text();
    console.log('Patreon campaigns lookup failed', res.status, body.slice(0, 300));
    return null;
  }
  const json = await res.json();
  const first = json?.data?.[0];
  return first?.id || null;
}

async function latestPost(token: string, campaignId: string) {
  let res = await patreonGet(postsPath(campaignId), token);

  if (!res.ok) {
    const resolved = await findCampaignId(token);
    if (resolved && resolved !== campaignId) {
      res = await patreonGet(postsPath(resolved), token);
    }
  }

  if (!res.ok) {
    const body = await res.text();
    console.log('Patreon API error', res.status, body.slice(0, 300));
    return null;
  }

  const json = await res.json();
  const posts = (json?.data || []).slice().sort((a: any, b: any) => {
    const at = new Date(a?.attributes?.published_at || 0).getTime();
    const bt = new Date(b?.attributes?.published_at || 0).getTime();
    return bt - at;
  });
  return posts[0] || null;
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

    if (!token) {
      return Response.json({ configured: false, post: null });
    }

    const item = await latestPost(token, campaignId);
    if (!item) {
      return Response.json({ configured: true, post: null });
    }

    const attrs = item.attributes || {};
    const data = {
      configured: true,
      post: {
        title: (attrs.title || 'New audio on Patreon').trim(),
        excerpt: toExcerpt(attrs.content || ''),
        url: attrs.url
          ? (attrs.url.startsWith('http') ? attrs.url : `https://www.patreon.com${attrs.url}`)
          : 'https://www.patreon.com/c/SpicyKittyxxVA',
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
import { put, list, get } from '@vercel/blob';

const PREFIX = 'orders/';

export async function saveOrder(order) {
  const path = `${PREFIX}${order.author}/${order.createdAt.replace(/[:.]/g, '-')}-${order.id}.json`;
  await put(path, JSON.stringify(order), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
  });
  return order;
}

async function readJson(pathname) {
  const res = await get(pathname, { access: 'private', useCache: false });
  if (!res || !res.stream) return null;
  const text = await new Response(res.stream).text();
  try { return JSON.parse(text); } catch { return null; }
}

export async function getOrders(slug) {
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix: `${PREFIX}${slug}/`, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  const orders = (await Promise.all(blobs.map((b) => readJson(b.pathname)))).filter(Boolean);
  return orders.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getOrderedCopies(slug) {
  try {
    const orders = await getOrders(slug);
    return orders.reduce((s, o) => s + (o.quantity || 0), 0);
  } catch {
    return null;
  }
}

export function summarize(author, orders) {
  const byTier = author.tiers.map((t) => {
    const os = orders.filter((o) => o.tier === t.id);
    const copies = os.reduce((s, o) => s + o.quantity, 0);
    return { ...t, orders: os.length, copies, revenue: t.price ? copies * t.price : null };
  });
  const byPickup = author.pickup.map((p) => ({
    ...p,
    copies: orders.filter((o) => o.pickup === p.id).reduce((s, o) => s + o.quantity, 0),
  }));
  const days = {};
  for (const o of orders) {
    const d = o.createdAt.slice(0, 10);
    days[d] = (days[d] || 0) + o.quantity;
  }
  const byDay = Object.entries(days).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  const copies = orders.reduce((s, o) => s + o.quantity, 0);
  const priced = byTier.every((t) => t.price);
  const revenue = priced ? byTier.reduce((s, t) => s + t.revenue, 0) : null;
  return { copies, orders: orders.length, byTier, byPickup, byDay, revenue };
}

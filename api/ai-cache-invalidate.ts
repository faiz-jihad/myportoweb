// Vercel Serverless Function — POST /api/ai-cache-invalidate
// Protected admin endpoint to immediately invalidate Redis knowledge cache
// whenever admin adds, edits, deletes, or toggles knowledge items.

import { redisCmd } from '../lib/ai/fallback.js';

const ADMIN_EMAIL = 'faizalba74@gmail.com';
const KNOWLEDGE_CACHE_KEY = 'fa-ai-knowledge-active-v1';

async function verifyAdminJwt(req: any): Promise<boolean> {
  const auth = req.headers?.authorization || req.headers?.Authorization;
  if (typeof auth !== 'string' || !auth.startsWith('Bearer ')) return false;
  const token = auth.slice(7).trim();
  const sbUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const sbKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!token || !sbUrl || !sbKey) return false;

  try {
    const res = await fetch(`${sbUrl.replace(/\/$/, '')}/auth/v1/user`, {
      headers: { apikey: sbKey, Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return false;
    const user: any = await res.json();
    return String(user?.email || '').toLowerCase() === ADMIN_EMAIL;
  } catch {
    return false;
  }
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Akses tidak diizinkan.' });
  }

  const isAdmin = await verifyAdminJwt(req);
  if (!isAdmin) {
    return res.status(401).json({ ok: false, error: 'Akses tidak diizinkan.' });
  }

  await redisCmd(['DEL', KNOWLEDGE_CACHE_KEY]);
  return res.status(200).json({ ok: true });
}


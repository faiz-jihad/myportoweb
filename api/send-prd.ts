// Vercel Serverless Function — POST /api/send-prd
// Uses Resend REST API (zero extra runtime dependency) via env vars:
//   RESEND_API_KEY
//   DEVELOPER_EMAIL (defaults to faizalba74@gmail.com)
//
// For Next.js App Router, place the same handler logic in app/api/send-prd/route.ts
// exporting `export async function POST(req: Request)`.

interface PrdPayload {
  clientName?: string;
  clientEmail?: string;
  clientWhatsapp?: string;
  projectName?: string;
  problemDescription?: string;
  services?: string[];
  features?: string[];
  customFeatures?: string;
  timeline?: string;
  budget?: string;
  referenceUrl?: string;
  markdown?: string;
  submittedAt?: string;
}

const SERVICE_LABELS: Record<string, string> = {
  'company-profile': 'Website Company Profile / Landing Page',
  'web-app-custom': 'Web App Custom (Dashboard / ERP / SaaS)',
  'mobile-app': 'Aplikasi Mobile (Android / iOS — Flutter)',
  'ai-integration': 'Integrasi AI / Machine Learning / Chatbot',
  'ecommerce-pos': 'E-Commerce / Marketplace / POS (Kasir)',
  'redesign-fix': 'Redesign / Perbaikan Sistem yang Sudah Ada',
};

const FEATURE_LABELS: Record<string, string> = {
  'auth-roles': 'Autentikasi (Login/Register, Role Admin & User)',
  'online-payment': 'Pembayaran Online (Payment Gateway / QRIS)',
  notifications: 'Notifikasi (WhatsApp / Email / Push Notification)',
  'data-export': 'Manajemen Data / Laporan & Export (PDF/Excel)',
  'third-party-api': 'Integrasi API Pihak Ketiga / Maps',
  'ai-features': 'Fitur AI (Deteksi Gambar, RAG/Chatbot, Analitik Cerdas)',
};

const TIMELINE_LABELS: Record<string, string> = {
  urgent: 'Mendesak (< 1 bulan)',
  normal: 'Normal (1–3 bulan)',
  flexible: 'Fleksibel (> 3 bulan)',
  unsure: 'Belum pasti',
};

const BUDGET_LABELS: Record<string, string> = {
  'under-5m': 'Di bawah Rp5 jt',
  '5m-15m': 'Rp5 – 15 jt',
  '15m-30m': 'Rp15 – 30 jt',
  'above-30m': 'Di atas Rp30 jt',
  discuss: 'Diskusi dulu',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailHtml(payload: Required<Pick<PrdPayload, 'clientName' | 'clientEmail' | 'projectName'>> & PrdPayload): string {
  const services = (payload.services || []).map((id) => SERVICE_LABELS[id] || id);
  const features = (payload.features || []).map((id) => FEATURE_LABELS[id] || id);
  const timeline = (payload.timeline && TIMELINE_LABELS[payload.timeline]) || payload.timeline || 'Belum dipilih';
  const budget = (payload.budget && BUDGET_LABELS[payload.budget]) || payload.budget || 'Belum dipilih';
  const submittedAt = payload.submittedAt || new Date().toISOString();

  const listHtml = (items: string[], fallback: string) =>
    items.length > 0
      ? items.map((it) => `<li style="margin:6px 0;color:#18181b;">${escapeHtml(it)}</li>`).join('')
      : `<li style="margin:6px 0;color:#71717a;">${escapeHtml(fallback)}</li>`;

  return `<!DOCTYPE html>
<html lang="id">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#18181b;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e4e4e7;border-radius:14px;overflow:hidden;">
    <div style="padding:24px 28px;background:#09090b;color:#fafafa;">
      <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#a1a1aa;">Pengajuan PRD Baru</p>
      <h1 style="margin:0;font-size:22px;line-height:1.25;">${escapeHtml(payload.projectName)}</h1>
      <p style="margin:8px 0 0;font-size:12px;color:#d4d4d8;">Dikirim pada ${escapeHtml(submittedAt)}</p>
    </div>

    <div style="padding:24px 28px;">
      <h2 style="margin:0 0 10px;font-size:14px;text-transform:uppercase;letter-spacing:0.06em;color:#52525b;">Informasi Kontak Klien</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:22px;">
        <tr><td style="padding:6px 0;color:#71717a;width:160px;">Nama / Bisnis</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(payload.clientName)}</td></tr>
        <tr><td style="padding:6px 0;color:#71717a;">Email</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(payload.clientEmail)}" style="color:#09090b;">${escapeHtml(payload.clientEmail)}</a></td></tr>
        <tr><td style="padding:6px 0;color:#71717a;">WhatsApp</td><td style="padding:6px 0;">${escapeHtml(payload.clientWhatsapp || '-')}</td></tr>
      </table>

      <h2 style="margin:0 0 8px;font-size:14px;text-transform:uppercase;letter-spacing:0.06em;color:#52525b;">Latar Belakang Masalah</h2>
      <p style="margin:0 0 22px;padding:14px 16px;background:#f4f4f5;border-radius:10px;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(payload.problemDescription || '-')}</p>

      <h2 style="margin:0 0 8px;font-size:14px;text-transform:uppercase;letter-spacing:0.06em;color:#52525b;">Target Layanan &amp; Platform</h2>
      <ul style="margin:0 0 22px;padding-left:18px;font-size:14px;">${listHtml(services, 'Belum ditentukan')}</ul>

      <h2 style="margin:0 0 8px;font-size:14px;text-transform:uppercase;letter-spacing:0.06em;color:#52525b;">Daftar Fitur Utama (Scope of Work)</h2>
      <ul style="margin:0 0 16px;padding-left:18px;font-size:14px;">${listHtml(features, 'Akan didiskusikan saat discovery call')}</ul>
      ${
        payload.customFeatures?.trim()
          ? `<p style="margin:0 0 22px;padding:12px 14px;border-left:3px solid #18181b;background:#fafafa;font-size:13.5px;line-height:1.55;white-space:pre-wrap;"><strong>Fitur Khusus Tambahan:</strong><br/>${escapeHtml(payload.customFeatures.trim())}</p>`
          : ''
      }

      <h2 style="margin:0 0 10px;font-size:14px;text-transform:uppercase;letter-spacing:0.06em;color:#52525b;">Estimasi Timeline &amp; Anggaran</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:6px 0;color:#71717a;width:160px;">Target Waktu</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(timeline)}</td></tr>
        <tr><td style="padding:6px 0;color:#71717a;">Estimasi Budget</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(budget)}</td></tr>
        ${
          payload.referenceUrl?.trim()
            ? `<tr><td style="padding:6px 0;color:#71717a;">Referensi</td><td style="padding:6px 0;">${escapeHtml(payload.referenceUrl.trim())}</td></tr>`
            : ''
        }
      </table>
    </div>
  </div>
</body>
</html>`;
}

// Compatible with Vercel Node.js Serverless Functions (req, res)
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method tidak diizinkan. Gunakan POST.' });
  }

  const body: PrdPayload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  const clientName = String(body.clientName || '').trim();
  const clientEmail = String(body.clientEmail || '').trim();
  const projectName = String(body.projectName || '').trim();

  if (!clientName || !clientEmail || !projectName) {
    return res.status(400).json({
      ok: false,
      error: 'Nama klien, email, dan nama proyek wajib diisi.',
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(clientEmail)) {
    return res.status(400).json({
      ok: false,
      error: 'Format email klien tidak valid.',
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const developerEmail = process.env.DEVELOPER_EMAIL || 'faizalba74@gmail.com';
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'PRD Builder <onboarding@resend.dev>';

  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      code: 'NOT_CONFIGURED',
      error: 'RESEND_API_KEY belum dikonfigurasi di server. Gunakan opsi Kirim via Email atau Download PRD (.md).',
    });
  }

  try {
    const html = buildEmailHtml({ ...body, clientName, clientEmail, projectName });
    const text = String(body.markdown || `PRD baru dari ${clientName} (${clientEmail}) untuk proyek ${projectName}.`);

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [developerEmail],
        reply_to: clientEmail,
        subject: `[PRD Proyek] ${projectName} — ${clientName}`,
        html,
        text,
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return res.status(response.status).json({
        ok: false,
        error: data?.message || 'Gagal mengirim email melalui layanan Resend.',
      });
    }

    return res.status(200).json({ ok: true, id: data?.id || null });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Terjadi kesalahan saat mengirim PRD.';
    return res.status(500).json({ ok: false, error: message });
  }
}


// Vercel Serverless Function — POST /api/send-prd
// Sends a full custom HTML email via Gmail SMTP (Nodemailer) — free, zero Resend!
// Required Vercel Environment Variables:
//   GMAIL_USER         (e.g. faizalba74@gmail.com)
//   GMAIL_APP_PASSWORD (16-char Google App Password, NOT your normal Gmail password)
// Optional:
//   DEVELOPER_EMAIL    (defaults to GMAIL_USER or faizalba74@gmail.com)

import nodemailer from 'nodemailer';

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
  submittedAt?: string;
}

const SERVICE_LABELS: Record<string, string> = {
  'company-profile': 'Website Profil & Promosi',
  'web-app-custom': 'Web App & Dashboard',
  'mobile-app': 'Aplikasi HP (Flutter)',
  'ai-integration': 'Tools AI / Chatbot',
  'ecommerce-pos': 'Toko Online & Kasir',
  'redesign-fix': 'Rapihin Sistem Lama',
};

const FEATURE_LABELS: Record<string, string> = {
  'auth-roles': 'Login & Hak Akses',
  'online-payment': 'Bayar Online / QRIS',
  notifications: 'Notif Otomatis',
  'data-export': 'Laporan & Rekap',
  'third-party-api': 'Peta & Koneksi Luar',
  'ai-features': 'Fitur AI',
};

const TIMELINE_LABELS: Record<string, string> = {
  urgent: 'Cepat (< 1 bulan)',
  normal: 'Normal (1–3 bulan)',
  flexible: 'Santai (> 3 bulan)',
  unsure: 'Belum pasti',
};

const BUDGET_LABELS: Record<string, string> = {
  'under-5m': 'Di bawah Rp5 jt',
  '5m-15m': 'Rp5 – 15 jt',
  '15m-30m': 'Rp15 – 30 jt',
  'above-30m': 'Di atas Rp30 jt',
  discuss: 'Ngobrol dulu',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function waLink(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, '');
  if (!digits) return '';
  const intl = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${intl}`;
}

function buildCustomEmailHtml(
  payload: Required<Pick<PrdPayload, 'clientName' | 'clientEmail' | 'projectName'>> & PrdPayload,
): string {
  const services = (payload.services || []).map((id) => SERVICE_LABELS[id] || id);
  const features = (payload.features || []).map((id) => FEATURE_LABELS[id] || id);
  const timeline = (payload.timeline && TIMELINE_LABELS[payload.timeline]) || payload.timeline || '-';
  const budget = (payload.budget && BUDGET_LABELS[payload.budget]) || payload.budget || '-';
  const submittedAt = payload.submittedAt || new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
  const waHref = payload.clientWhatsapp ? waLink(payload.clientWhatsapp) : '';

  const chips = (items: string[], empty: string) =>
    items.length > 0
      ? items
          .map(
            (item) =>
              `<span style="display:inline-block;margin:0 6px 6px 0;padding:5px 11px;border-radius:999px;background:#f4f4f5;border:1px solid #e4e4e7;font-size:12.5px;color:#18181b;font-weight:500;">${escapeHtml(item)}</span>`,
          )
          .join('')
      : `<span style="font-size:13px;color:#71717a;">${escapeHtml(empty)}</span>`;

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
</head>
<body style="margin:0;padding:24px 12px;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e4e4e7;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="padding:28px 30px;background:#09090b;color:#fafafa;">
        <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#00AA6C;">Project Brief Baru</p>
        <h1 style="margin:0;font-size:24px;line-height:1.2;font-weight:700;color:#ffffff;">${escapeHtml(payload.projectName)}</h1>
        <p style="margin:10px 0 0;font-size:12.5px;color:#a1a1aa;">Dari ${escapeHtml(payload.clientName)} &middot; ${escapeHtml(submittedAt)} WIB</p>
      </td>
    </tr>

    <tr>
      <td style="padding:24px 30px 10px;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#fafafa;border:1px solid #ececef;border-radius:12px;">
          <tr>
            <td style="padding:14px 18px;width:50%;border-right:1px solid #ececef;">
              <div style="font-size:10.5px;text-transform:uppercase;letter-spacing:0.08em;color:#71717a;font-weight:700;">Target Waktu</div>
              <div style="font-size:14.5px;font-weight:700;color:#18181b;margin-top:4px;">${escapeHtml(timeline)}</div>
            </td>
            <td style="padding:14px 18px;width:50%;">
              <div style="font-size:10.5px;text-transform:uppercase;letter-spacing:0.08em;color:#71717a;font-weight:700;">Budget</div>
              <div style="font-size:14.5px;font-weight:700;color:#00AA6C;margin-top:4px;">${escapeHtml(budget)}</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <tr>
      <td style="padding:16px 30px 6px;">
        <h2 style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#71717a;">Masalah / Tujuan</h2>
        <div style="padding:14px 16px;background:#f9f9fb;border-left:3px solid #09090b;border-radius:6px;font-size:14px;line-height:1.6;color:#27272a;white-space:pre-wrap;">${escapeHtml(payload.problemDescription || '-')}</div>
      </td>
    </tr>

    <tr>
      <td style="padding:16px 30px 6px;">
        <h2 style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#71717a;">Layanan</h2>
        <div>${chips(services, 'Belum dipilih')}</div>
      </td>
    </tr>

    <tr>
      <td style="padding:14px 30px 6px;">
        <h2 style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#71717a;">Fitur Pilihan</h2>
        <div>${chips(features, 'Dibahas saat ngobrol')}</div>
        ${
          payload.customFeatures?.trim()
            ? `<p style="margin:8px 0 0;font-size:13px;color:#3f3f46;line-height:1.5;"><strong>Tambahan:</strong> ${escapeHtml(payload.customFeatures.trim())}</p>`
            : ''
        }
      </td>
    </tr>

    <tr>
      <td style="padding:18px 30px 22px;">
        <h2 style="margin:0 0 10px;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#71717a;">Kontak Klien</h2>
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="font-size:13.5px;border-collapse:collapse;">
          <tr><td style="padding:5px 0;color:#71717a;width:110px;">Nama</td><td style="padding:5px 0;font-weight:600;color:#18181b;">${escapeHtml(payload.clientName)}</td></tr>
          <tr><td style="padding:5px 0;color:#71717a;">Email</td><td style="padding:5px 0;"><a href="mailto:${escapeHtml(payload.clientEmail)}" style="color:#18181b;text-decoration:underline;">${escapeHtml(payload.clientEmail)}</a></td></tr>
          <tr><td style="padding:5px 0;color:#71717a;">WhatsApp</td><td style="padding:5px 0;color:#18181b;">${escapeHtml(payload.clientWhatsapp || '-')}</td></tr>
          ${
            payload.referenceUrl?.trim()
              ? `<tr><td style="padding:5px 0;color:#71717a;">Referensi</td><td style="padding:5px 0;color:#18181b;">${escapeHtml(payload.referenceUrl.trim())}</td></tr>`
              : ''
          }
        </table>

        <div style="margin-top:20px;">
          <a href="mailto:${escapeHtml(payload.clientEmail)}?subject=${encodeURIComponent(`Re: ${payload.projectName}`)}" style="display:inline-block;padding:11px 20px;background:#09090b;color:#ffffff;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600;margin-right:8px;">Balas Email</a>
          ${
            waHref
              ? `<a href="${waHref}" style="display:inline-block;padding:11px 20px;background:#00AA6C;color:#ffffff;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600;">Chat WhatsApp</a>`
              : ''
          }
        </div>
      </td>
    </tr>

    <tr>
      <td style="padding:14px 30px;background:#f4f4f5;border-top:1px solid #e4e4e7;font-size:11.5px;color:#71717a;text-align:center;">
        Dikirim dari Portfolio Studio &mdash; Faiz Al Baihaqi
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Use POST.' });
  }

  const body: PrdPayload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  const clientName = String(body.clientName || '').trim();
  const clientEmail = String(body.clientEmail || '').trim();
  const projectName = String(body.projectName || '').trim();

  if (!clientName || !clientEmail || !projectName) {
    return res.status(400).json({ ok: false, error: 'Nama, email, dan nama proyek wajib diisi.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) {
    return res.status(400).json({ ok: false, error: 'Format email tidak valid.' });
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  const toEmail = process.env.DEVELOPER_EMAIL || gmailUser || 'faizalba74@gmail.com';

  if (!gmailUser || !gmailPass) {
    return res.status(503).json({
      ok: false,
      code: 'NOT_CONFIGURED',
      error: 'GMAIL_USER / GMAIL_APP_PASSWORD belum diset di Vercel.',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass.replace(/\s+/g, ''),
      },
    });

    const html = buildCustomEmailHtml({ ...body, clientName, clientEmail, projectName });
    const info = await transporter.sendMail({
      from: `"Portfolio Brief" <${gmailUser}>`,
      to: toEmail,
      replyTo: clientEmail,
      subject: `[Proyek Baru] ${projectName} — ${clientName}`,
      html,
    });

    return res.status(200).json({ ok: true, id: info.messageId });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal kirim email via Gmail SMTP.';
    return res.status(500).json({ ok: false, error: message });
  }
}

/**
 * Helper untuk membangun URL LinkedIn "Add to Profile" (Licenses & Certifications).
 * Dokumentasi endpoint resmi: https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME
 */

interface LinkedInCertBase {
  /** Nama sertifikasi / lisensi (wajib) */
  name: string;
  /** Tahun terbit (opsional) */
  issueYear?: number;
  /** Bulan terbit 1–12 (opsional) */
  issueMonth?: number;
  /** Tahun kedaluwarsa (opsional) */
  expirationYear?: number;
  /** Bulan kedaluwarsa 1–12 (opsional) */
  expirationMonth?: number;
  /** Credential ID (opsional) */
  certId?: string;
  /** URL verifikasi publik HTTPS (opsional) */
  certUrl?: string;
}

/**
 * TypeScript discriminated/xor union: minimal salah satu `organizationName`
 * atau `organizationId` wajib diberikan saat compile time.
 */
export type LinkedInCertInput = LinkedInCertBase &
  (
    | { organizationName: string; organizationId?: string }
    | { organizationId: string; organizationName?: string }
  );

function assertMonth(value: number | undefined, field: string): void {
  if (value === undefined) return;
  if (!Number.isInteger(value) || value < 1 || value > 12) {
    throw new Error(`${field} harus berupa bilangan bulat antara 1 sampai 12.`);
  }
}

function assertYear(value: number | undefined, field: string): void {
  if (value === undefined) return;
  if (!Number.isInteger(value) || value < 1900 || value > 2100) {
    throw new Error(`${field} harus berupa tahun yang valid (1900–2100).`);
  }
}

function assertHttpsUrl(value: string | undefined, field: string): string | undefined {
  if (value === undefined) return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`${field} bukan URL yang valid.`);
  }

  if (parsed.protocol !== 'https:') {
    throw new Error(`${field} harus menggunakan protokol https://.`);
  }

  return parsed.toString();
}

/**
 * Membangun URL LinkedIn "Add to Profile" untuk Licenses & Certifications.
 * Parameter yang kosong / undefined tidak akan ditambahkan ke query string.
 */
export function buildLinkedInCertUrl(input: LinkedInCertInput): string {
  const name = input.name?.trim();
  if (!name) {
    throw new Error('name wajib diisi.');
  }

  const orgName = input.organizationName?.trim();
  const orgId = input.organizationId?.trim();
  if (!orgName && !orgId) {
    throw new Error('Minimal salah satu dari organizationName atau organizationId wajib diisi.');
  }

  assertYear(input.issueYear, 'issueYear');
  assertMonth(input.issueMonth, 'issueMonth');
  assertYear(input.expirationYear, 'expirationYear');
  assertMonth(input.expirationMonth, 'expirationMonth');

  const validCertUrl = assertHttpsUrl(input.certUrl, 'certUrl');
  const certId = input.certId?.trim();

  const params = new URLSearchParams();
  params.set('startTask', 'CERTIFICATION_NAME');
  params.set('name', name);

  if (orgName) params.set('organizationName', orgName);
  if (orgId) params.set('organizationId', orgId);
  if (input.issueYear !== undefined) params.set('issueYear', String(input.issueYear));
  if (input.issueMonth !== undefined) params.set('issueMonth', String(input.issueMonth));
  if (input.expirationYear !== undefined) {
    params.set('expirationYear', String(input.expirationYear));
  }
  if (input.expirationMonth !== undefined) {
    params.set('expirationMonth', String(input.expirationMonth));
  }
  if (certId) params.set('certId', certId);
  if (validCertUrl) params.set('certUrl', validCertUrl);

  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}


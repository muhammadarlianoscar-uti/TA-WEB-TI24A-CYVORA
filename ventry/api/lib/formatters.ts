import * as crypto from 'crypto';

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function generateOrderCode(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `ORD-${datePart}-${randomPart}`;
}

export function generateTicketCode(): string {
  return `VTR-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}
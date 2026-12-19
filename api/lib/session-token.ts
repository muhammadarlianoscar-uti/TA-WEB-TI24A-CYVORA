import * as crypto from 'crypto';

const SECRET = process.env.SESSION_SECRET || 'ventry-secret';

export interface SessionPayload {
  userId: string;
  email: string;
  role: string;
}

export function createSessionToken(payload: SessionPayload): string {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SECRET)
    .update(data)
    .digest('base64url');
  return `${data}.${signature}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const [data, signature] = token.split('.');
  if (!data || !signature) return null;

  const expectedSig = crypto
    .createHmac('sha256', SECRET)
    .update(data)
    .digest('base64url');

  if (signature !== expectedSig) return null;
  return JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
}
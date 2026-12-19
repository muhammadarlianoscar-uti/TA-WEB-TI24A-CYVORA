import * as crypto from 'crypto';

const SECRET = process.env.SESSION_SECRET || 'ventry-secret';

export interface SessionPayload {
  userId: string;
  email: string;
  role: string;
}


export interface SessionPayload {
    userId: string;
    email: string;
    role: string;
    exp?: number;
}
export declare function createSessionToken(payload: Omit<SessionPayload, 'exp'>, ttlSeconds?: number): string;
export declare function verifySessionToken(token: string): SessionPayload | null;

import * as crypto from 'crypto';
const SALT_LENGTH = 16;
const KEY_LENGTH = 64;
export function hashPassword(password) {
    const salt = crypto.randomBytes(SALT_LENGTH).toString('hex');
    const derivedKey = crypto.scryptSync(password, salt, KEY_LENGTH).toString('hex');
    return `${salt}:${derivedKey}`;
}
export function verifyPassword(password, storedHash) {
    if (!password || !storedHash || !storedHash.includes(':'))
        return false;
    const parts = storedHash.split(':');
    if (parts.length !== 2)
        return false;
    const [salt, originalHashHex] = parts;
    if (!salt || !originalHashHex)
        return false;
    const originalBuffer = Buffer.from(originalHashHex, 'hex');
    if (originalBuffer.length !== KEY_LENGTH)
        return false;
    const derivedBuffer = crypto.scryptSync(password, salt, KEY_LENGTH);
    return crypto.timingSafeEqual(originalBuffer, derivedBuffer);
}
//# sourceMappingURL=password.js.map
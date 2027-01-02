import * as crypto from 'crypto';
export function slugify(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
}
export function generateOrderCode() {
    const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
    return `ORD-${datePart}-${randomPart}`;
}
export function generateTicketCode() {
    return `VTR-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
}
export function normalizeEmail(email) {
    return email.trim().toLowerCase();
}
//# sourceMappingURL=formatters.js.map
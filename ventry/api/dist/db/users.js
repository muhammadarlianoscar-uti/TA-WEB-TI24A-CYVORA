import { hashPassword } from '../lib/password.js';
export async function seedDefaultUsers(prisma) {
    const accounts = [
        { email: 'admin@ventry.id', name: 'Admin Ventry', role: 'ADMIN' },
        { email: 'staff@ventry.id', name: 'Petugas Gate 1', role: 'STAFF' },
        { email: 'user@ventry.id', name: 'Pembeli Demo', role: 'USER' },
    ];
    for (const acc of accounts) {
        const hashedPassword = hashPassword('password123');
        await prisma.user.upsert({
            where: { email: acc.email },
            update: {
                name: acc.name,
                role: acc.role,
                password: hashedPassword,
            },
            create: {
                email: acc.email,
                name: acc.name,
                password: hashedPassword,
                role: acc.role,
            },
        });
    }
}
//# sourceMappingURL=users.js.map
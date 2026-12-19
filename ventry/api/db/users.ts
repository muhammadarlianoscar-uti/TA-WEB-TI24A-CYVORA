import { PrismaClient } from '@prisma/client';

export async function seedDefaultUsers(prisma: PrismaClient) {
  await prisma.user.upsert({
    where: { email: 'admin@ventry.id' },
    update: {},
    create: {
      email: 'admin@ventry.id',
      name: 'Admin Ventry',
      password: 'password123',
      role: 'ADMIN',
    },
  });

  await prisma.user.upsert({
    where: { email: 'staff@ventry.id' },
    update: {},
    create: {
      email: 'staff@ventry.id',
      name: 'Petugas Gate 1',
      password: 'password123',
      role: 'STAFF',
    },
  });
}
import { PrismaClient } from '@prisma/client';
import { seedDefaultUsers } from './users';

const prisma = new PrismaClient();

async function main() {
  console.log('Memulai proses seeding database Ventry...');

  await prisma.siteSetting.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      siteName: 'Ventry',
      heroTitle: 'Experience Live Music Like Never Before',
      heroTagline: 'Platform pemesanan e-ticket konser dan festival terpercaya.',
    },
  });

  await seedDefaultUsers(prisma);

  const festivalCat = await prisma.eventCategory.upsert({
    where: { slug: 'festival' },
    update: {},
    create: { name: 'Festival', slug: 'festival' },
  });

  const indieCat = await prisma.eventCategory.upsert({
    where: { slug: 'indie' },
    update: {},
    create: { name: 'Indie & Jazz', slug: 'indie' },
  });

  await seedInitialEvents(festivalCat.id, indieCat.id);
  console.log('Seeding database selesai!');
}
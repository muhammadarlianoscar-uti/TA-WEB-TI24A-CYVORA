import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';
import { seedDefaultUsers } from './users';
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error('DATABASE_URL belum dikonfigurasi di file .env');
}
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });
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
        create: {
            name: 'Festival',
            slug: 'festival',
        },
    });
    const indieCat = await prisma.eventCategory.upsert({
        where: { slug: 'indie' },
        update: {},
        create: {
            name: 'Indie & Jazz',
            slug: 'indie',
        },
    });
    await seedInitialEvents(festivalCat.id, indieCat.id);
    console.log('Seeding database selesai!');
}
async function seedInitialEvents(festivalCatId, indieCatId) {
    await prisma.event.upsert({
        where: { slug: 'monolith-festival-2026' },
        update: {},
        create: {
            title: 'Monolith Music Festival 2026',
            slug: 'monolith-festival-2026',
            description: 'Festival musik lintas genre terbesar tahun ini dengan tata panggung spektakuler.',
            venue: 'Stadion Utama PKOR Way Halim',
            city: 'Bandar Lampung',
            eventDate: new Date('2026-12-28T18:00:00Z'),
            posterUrl: '/assets/images/poster_monolith_festival_1797145740902.jpg',
            isFeatured: true,
            categoryId: festivalCatId,
            tiers: {
                create: [
                    {
                        name: 'Early Bird Festival',
                        price: 250000,
                        quota: 200,
                    },
                    {
                        name: 'VIP Lounge Pass',
                        price: 650000,
                        quota: 50,
                    },
                ],
            },
        },
    });
    await prisma.event.upsert({
        where: { slug: 'midnight-indie-session' },
        update: {},
        create: {
            title: 'Midnight Indie & Velvet Jazz Session',
            slug: 'midnight-indie-session',
            description: 'Malam akustik intim bersama musisi indie dan jazz pilihan.',
            venue: 'Taman Budaya Lampung',
            city: 'Bandar Lampung',
            eventDate: new Date('2027-01-15T19:30:00Z'),
            posterUrl: '/assets/images/poster_midnight_indie_1797145739402.jpg',
            isFeatured: false,
            categoryId: indieCatId,
            tiers: {
                create: [
                    {
                        name: 'Regular Seating',
                        price: 150000,
                        quota: 120,
                    },
                    {
                        name: 'Front Row VIP',
                        price: 350000,
                        quota: 30,
                    },
                ],
            },
        },
    });
}
main()
    .catch((error) => {
    console.error('Seeding database gagal:', error);
    process.exitCode = 1;
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map
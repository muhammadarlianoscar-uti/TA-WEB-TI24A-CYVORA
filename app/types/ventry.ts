export interface TicketTier {
  id: string;
  name: string;
  price: number;
  quota: number;
  sold: number;
}

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  venue: string;
  city: string;
  eventDate: string;
  posterUrl: string;
  isFeatured: boolean;
  category: { id: string; name: string; slug: string };
  tiers: TicketTier[];
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'STAFF' | 'ADMIN';
}
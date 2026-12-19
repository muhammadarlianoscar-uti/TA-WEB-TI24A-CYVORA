import { EventItem } from '../types/ventry';

const API_BASE_URL = 'http://localhost:3000/api';

export const ventryApi = {
  async checkHealth() {
    const res = await fetch(`${API_BASE_URL}/health/dog`);
    return res.json();
  },

  async login(email: string, password: string) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error('Login gagal');
    return res.json();
  },

  async getEvents(search = '', category = 'all'): Promise<EventItem[]> {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (category) params.append('category', category);

    const res = await fetch(`${API_BASE_URL}/events?${params.toString()}`);
    if (!res.ok) throw new Error('Gagal memuat daftar acara');
    return res.json();
  },

  async createOrder(payload: unknown) {
    const res = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Gagal memproses pesanan tiket');
    return res.json();
  },

  async scanTicket(ticketCode: string) {
    const res = await fetch(`${API_BASE_URL}/tickets/scan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ticketCode }),
    });
    if (!res.ok) throw new Error('Validasi tiket gagal');
    return res.json();
  },

  async getAdminSummary(token: string) {
    const res = await fetch(`${API_BASE_URL}/admin/summary`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Gagal memuat ringkasan admin');
    return res.json();
  },
};
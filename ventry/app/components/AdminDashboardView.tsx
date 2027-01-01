import React from 'react';
import { EventItem, UserProfile } from '../types/ventry';

interface AdminDashboardViewProps {
  token: string | null;
  user: UserProfile | null;
  onEventsMutated?: () => void;
}

interface SummaryData {
  totalEvents: number;
  totalOrders: number;
  totalTickets: number;
  totalRevenue: number;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  token,
  user,
  onEventsMutated,
}) => {
  return <section />;
};
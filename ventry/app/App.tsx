// 1. Tambahkan di bagian impor atas:
import { AdminDashboardView } from './components/AdminDashboardView';
import { GateScannerView } from './components/GateScannerView';
import { Alert } from './components/ui/alert';

// 2. Tambahkan di dalam <main>:
{activePage === 'admin' && (
  user?.role === 'ADMIN' ? (
    <AdminDashboardView
      token={token}
      user={user}
      onEventsMutated={() => loadEvents()}
    />
  ) : (
    <Alert variant="destructive">
      Halaman Admin Dashboard hanya dapat diakses oleh akun dengan peran ADMIN.
    </Alert>
  )
)}

{activePage === 'scanner' && (
  user?.role === 'STAFF' || user?.role === 'ADMIN' ? (
    <GateScannerView user={user} />
  ) : (
    <Alert variant="destructive">
      Halaman Gate Scanner hanya dapat diakses oleh STAFF atau ADMIN.
    </Alert>
  )
)}
export type ActivePage = 'catalog' | 'detail' | 'auth' | 'tickets' | 'admin' | 'scanner';
<nav>
  {(user?.role === 'STAFF' || user?.role === 'ADMIN') && (
  <button
    type="button"
    onClick={() => onNavigate('scanner')}
    className={`text-sm font-medium transition-colors ${
      activePage === 'scanner' ? 'text-orange-400' : 'text-slate-300 hover:text-white'
    }`}
  >
    Gate Scanner
  </button>
)}
{user?.role === 'ADMIN' && (
  <button
    type="button"
    onClick={() => onNavigate('admin')}
    className={`text-sm font-medium transition-colors ${
      activePage === 'admin' ? 'text-orange-400' : 'text-slate-300 hover:text-white'
    }`}
  >
    Admin
  </button>
)}
</nav>
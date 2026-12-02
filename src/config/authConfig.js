export const ADMIN_ACCOUNTS = [
  {
    id: 'usr-01',
    name: 'Admin Operasional TBS',
    email: 'admin@tamabuanaservice.co.id',
    password: 'admin123',
    role: 'ADMIN_OPERASIONAL',
    roleLabel: 'Admin Operasional',
    allowedMenus: ['katalog', 'request', 'tracking', 'peta', 'laporan'],
  },
  {
    id: 'usr-02',
    name: 'Staff Gudang TBS',
    email: 'gudang@tamabuanaservice.co.id',
    password: 'gudang123',
    role: 'ADMIN_GUDANG',
    roleLabel: 'Admin Gudang',
    // Role terbatas: hanya boleh kelola katalog sparepart
    allowedMenus: ['katalog'],
  },
];

export const ADMIN_MENUS = [
  { key: 'katalog', label: 'Pengelolaan Katalog' },
  { key: 'request', label: 'Request Service' },
  { key: 'tracking', label: 'Tracking Work Order' },
  { key: 'peta', label: 'Peta Jobsite' },
  { key: 'laporan', label: 'Laporan' },
];

export function canAccessMenu(user, menuKey) {
  if (!user || !Array.isArray(user.allowedMenus)) return false;
  return user.allowedMenus.includes(menuKey);
}
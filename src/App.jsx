import React, { useState, useEffect, useCallback } from 'react';
import PublicPage from './pages/public/PublicPage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminPage from './pages/admin/AdminPage';

const SESSION_KEY = 'tbs_admin_session';
const WO_STORAGE_KEY = 'tbs_work_orders_v2';
const REQ_STORAGE_KEY = 'tbs_service_requests_v2';
const PART_STORAGE_KEY = 'tbs_spareparts_v2';
const SITE_STORAGE_KEY = 'tbs_jobsites_v2';

const DEFAULT_SPAREPARTS = [
  {
    id: 'SP-001',
    partNumber: '708-2L-00300',
    name: 'Hydraulic Main Pump PC200',
    unitType: 'Komatsu PC200-8 / PC210',
    category: 'Hydraulic System',
    stock: 'Ready Stock',
    image: '',
  },
  {
    id: 'SP-002',
    partNumber: '6754-71-1210',
    name: 'Fuel Injector Assembly',
    unitType: 'Komatsu PC200-8 / D65P',
    category: 'Engine Parts',
    stock: 'Ready Stock',
    image: '',
  },
];

const DEFAULT_WORK_ORDERS = [
  {
    id: 'WO-2026-001',
    woNumber: 'WO-2026-001',
    clientName: 'PT Mitra Energi Kaltim',
    unit: 'Excavator Komatsu PC200-8',
    serviceType: 'Perbaikan Sistem Hidrolik',
    location: 'Jobsite Loa Janan',
    status: 'Dalam Pengerjaan',
    progress: 65,
    isArchived: false,
    usedParts: [
      {
        id: 'UP-1',
        partNumber: '708-2L-00300',
        name: 'Hydraulic Main Pump PC200',
        qty: 1,
      },
    ],
    trackingHistory: [
      {
        id: 'TRK-1',
        stage: 'Inspeksi & Pembongkaran Hidrolik',
        photo: '',
        updatedAt: '02 Des 2026, 10:30 WITA',
      },
    ],
  },
  {
    id: 'WO-2026-002',
    woNumber: 'WO-2026-002',
    clientName: 'PT Borneo Prima Coal',
    unit: 'Bulldozer Komatsu D85ESS',
    serviceType: 'Overhaul Cylinder Blade',
    location: 'Jobsite Sangatta',
    status: 'Selesai',
    progress: 100,
    isArchived: false,
    usedParts: [],
    trackingHistory: [
      {
        id: 'TRK-2',
        stage: 'Pengujian Tekanan & Serah Terima Unit',
        photo: '',
        updatedAt: '01 Des 2026, 16:15 WITA',
      },
    ],
  },
];

const DEFAULT_REQUESTS = [
  {
    id: 'REQ-001',
    woNumber: 'WO-2026-001',
    clientName: 'PT Mitra Energi Kaltim',
    picName: 'Hendra Wijaya',
    phone: '0812-5400-8899',
    unitModel: 'Excavator Komatsu PC200-8',
    issue: 'Tekanan main pump hidrolik melemah saat operasi berat',
    location: 'Jobsite Loa Janan',
    createdAt: '02 Des 2026, 08:45 WITA',
    status: 'Menunggu Verifikasi',
  },
];

const DEFAULT_JOBSITES = [
  {
    id: 'site-1',
    name: 'Workshop Utama Samarinda',
    region: 'Samarinda, Kalimantan Timur',
    lat: -0.502106,
    lng: 117.153709,
    services: 'Overhaul Engine, Hydraulic Cylinder, Fabrikasi & Kalibrasi',
    status: 'Aktif - Standby Teknisi 24 Jam',
  },
  {
    id: 'site-2',
    name: 'Jobsite Loa Janan',
    region: 'Kutai Kartanegara, Kalimantan Timur',
    lat: -0.583333,
    lng: 117.083333,
    services: 'Field Maintenance Excavator PC200/PC400 & Bulldozer',
    status: 'Aktif Beroperasi',
  },
  {
    id: 'site-3',
    name: 'Jobsite Sangatta',
    region: 'Kutai Timur, Kalimantan Timur',
    lat: 0.5022,
    lng: 117.5419,
    services: 'Preventive Maintenance Dump Truck & Sistem Hidrolik',
    status: 'Aktif Beroperasi',
  },
];

function getStoredSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => getStoredSession());
  const [pathname, setPathname] = useState(() => window.location.pathname);

  const [vision, setVision] = useState(
    'Menjadi perusahaan jasa pemeliharaan dan perbaikan alat berat terkemuka yang mengutamakan kualitas, keselamatan kerja, dan ketepatan waktu.'
  );
  const [mission, setMission] = useState([
    'Memberikan layanan perawatan dan perbaikan alat berat yang andal dan profesional.',
    'Menyediakan suku cadang berkualitas sesuai standar operasional industri.',
    'Membangun kemitraan jangka panjang yang transparan dan terpercaya.',
  ]);
  const [galleries, setGalleries] = useState([]);
  const [newsList, setNewsList] = useState([]);

  const [spareparts, setSparepartsState] = useState(() =>
    loadFromStorage(PART_STORAGE_KEY, DEFAULT_SPAREPARTS)
  );
  const [workOrders, setWorkOrdersState] = useState(() =>
    loadFromStorage(WO_STORAGE_KEY, DEFAULT_WORK_ORDERS)
  );
  const [serviceRequests, setServiceRequestsState] = useState(() =>
    loadFromStorage(REQ_STORAGE_KEY, DEFAULT_REQUESTS)
  );
  const [jobsites, setJobsitesState] = useState(() =>
    loadFromStorage(SITE_STORAGE_KEY, DEFAULT_JOBSITES)
  );

  const setSpareparts = useCallback((updater) => {
    setSparepartsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem(PART_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Abaikan jika kapasitas storage penuh
      }
      return next;
    });
  }, []);

  const setWorkOrders = useCallback((updater) => {
    setWorkOrdersState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem(WO_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Abaikan
      }
      return next;
    });
  }, []);

  const setServiceRequests = useCallback((updater) => {
    setServiceRequestsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem(REQ_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Abaikan
      }
      return next;
    });
  }, []);

  const setJobsites = useCallback((updater) => {
    setJobsitesState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem(SITE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Abaikan
      }
      return next;
    });
  }, []);

  // Sinkronisasi real-time antar-tab browser (Tab Admin <-> Tab Publik)
  useEffect(() => {
    const syncAcrossTabs = (e) => {
      if (e.key === PART_STORAGE_KEY && e.newValue) {
        setSparepartsState(JSON.parse(e.newValue));
      }
      if (e.key === WO_STORAGE_KEY && e.newValue) {
        setWorkOrdersState(JSON.parse(e.newValue));
      }
      if (e.key === REQ_STORAGE_KEY && e.newValue) {
        setServiceRequestsState(JSON.parse(e.newValue));
      }
      if (e.key === SITE_STORAGE_KEY && e.newValue) {
        setJobsitesState(JSON.parse(e.newValue));
      }
    };

    window.addEventListener('storage', syncAcrossTabs);
    return () => window.removeEventListener('storage', syncAcrossTabs);
  }, []);

  const navigate = useCallback((to, replace = false) => {
    if (replace) {
      window.history.replaceState(null, '', to);
    } else {
      window.history.pushState(null, '', to);
    }
    setPathname(to);
  }, []);

  const handleSetCurrentView = useCallback(
    (view) => {
      if (view === 'admin' || view === 'login') {
        navigate('/admin/login');
      } else {
        navigate('/');
      }
    },
    [navigate]
  );

  // UAT-6.4: Proteksi akses langsung ke URL /admin tanpa login
  useEffect(() => {
    const session = getStoredSession();
    const isAdminRoute = pathname.startsWith('/admin');

    if (isAdminRoute && !session) {
      setCurrentUser(null);
      if (pathname !== '/admin/login') {
        navigate('/admin/login', true);
      }
    } else if (pathname === '/admin/login' && session) {
      setCurrentUser(session);
      navigate('/admin/dashboard', true);
    }
  }, [pathname, navigate]);

  // UAT-6.6: Kunci tombol Back browser setelah admin keluar
  useEffect(() => {
    const enforceAuthOnNavigation = () => {
      const currentPath = window.location.pathname;
      const session = getStoredSession();
      setPathname(currentPath);

      if (currentPath.startsWith('/admin') && !session) {
        setCurrentUser(null);
        window.history.replaceState(null, '', '/admin/login');
        setPathname('/admin/login');
      }
    };

    window.addEventListener('popstate', enforceAuthOnNavigation);
    window.addEventListener('pageshow', enforceAuthOnNavigation);

    return () => {
      window.removeEventListener('popstate', enforceAuthOnNavigation);
      window.removeEventListener('pageshow', enforceAuthOnNavigation);
    };
  }, []);

  const handleLoginSuccess = (userData) => {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(userData));
    setCurrentUser(userData);
    navigate('/admin/dashboard', true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
    window.history.replaceState({ loggedOut: true }, '', '/admin/login');
    setPathname('/admin/login');
  };

  if (pathname.startsWith('/admin')) {
    if (!currentUser) {
      return (
        <AdminLogin
          onLoginSuccess={handleLoginSuccess}
          onBackToPublic={() => navigate('/')}
        />
      );
    }

    return (
      <AdminPage
        currentUser={currentUser}
        onLogout={handleLogout}
        onBackToPublic={() => navigate('/')}
        vision={vision}
        setVision={setVision}
        mission={mission}
        setMission={setMission}
        spareparts={spareparts}
        setSpareparts={setSpareparts}
        galleries={galleries}
        setGalleries={setGalleries}
        newsList={newsList}
        setNewsList={setNewsList}
        workOrders={workOrders}
        setWorkOrders={setWorkOrders}
        serviceRequests={serviceRequests}
        setServiceRequests={setServiceRequests}
        jobsites={jobsites}
        setJobsites={setJobsites}
      />
    );
  }

  return (
    <PublicPage
      setCurrentView={handleSetCurrentView}
      vision={vision}
      mission={mission}
      spareparts={spareparts}
      galleries={galleries}
      newsList={newsList}
      workOrders={workOrders}
      setWorkOrders={setWorkOrders}
      serviceRequests={serviceRequests}
      setServiceRequests={setServiceRequests}
      jobsites={jobsites}
    />
  );
}

import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapSection({ lang }) {
  const t = {
    id: { mapTitle: "Peta Interaktif Jobsite & Hotmap Service", mapDesc: "Visualisasi wilayah kerja dan titik koordinat layanan perbaikan luar (Kepatuhan etika subkontraktor: tanpa mempublikasikan nama klien pihak ketiga)." },
    en: { mapTitle: "Interactive Jobsite Mapping & Hotmap Service", mapDesc: "Visualization of work areas and coordinate points for external repair services (Subcontractor ethics compliance: without publishing third-party client names)." }
  };
  const currentT = t[lang];

  const jobsites = [
    { lat: -0.485, lng: 117.145, title: "Jobsite Area Samarinda Utara", type: "Mining & Heavy Repair" },
    { lat: -0.520, lng: 117.180, title: "Jobsite Area Loa Janan", type: "Workshop & Field Service" },
    { lat: -1.237, lng: 116.852, title: "Jobsite Area Port Balikpapan", type: "Marine Engine & Port Service" },
    { lat: -0.135, lng: 117.002, title: "Jobsite Kutai Kartanegara", type: "FMC Heavy Equipment" }
  ];

  return (
    <section id="jobsite" className="py-20 md:py-24 max-w-7xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">{currentT.mapTitle}</h2>
        <div className="w-16 h-1 bg-[#D90429] mx-auto mt-3 rounded-full"></div>
        <p className="text-slate-600 mt-4 text-sm">{currentT.mapDesc}</p>
      </div>
      <div className="bg-white p-3 sm:p-4 rounded-2xl shadow-md border border-slate-200">
        <div className="h-[350px] sm:h-[450px] w-full rounded-xl overflow-hidden z-10">
          <MapContainer center={[-0.502106, 117.153709]} zoom={10} style={{ height: '100%', width: '100%' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {jobsites.map((site, idx) => (
              <Marker key={idx} position={[site.lat, site.lng]}><Popup><strong>{site.title}</strong><br />Kategori: {site.type}</Popup></Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </section>
  );
}
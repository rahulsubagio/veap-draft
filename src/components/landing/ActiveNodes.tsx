"use client";

import { motion } from "framer-motion";
import { Activity, MapPin, Wifi, Zap, Settings2 } from "lucide-react";
import Link from "next/link";

const mockNodes = [
  {
    id: "green-pyramid",
    name: "Green Pyramid",
    location: "Sektor Hidroponik",
    status: "online",
    sensors: 8,
    lastUpdate: "Beberapa detik yang lalu",
    description: "Sistem Hidroponik Skala Medium dengan kontrol iklim presisi."
  },
  {
    id: "smartdec",
    name: "Smartdec",
    location: "Fasilitas Pengomposan",
    status: "online",
    sensors: 5,
    lastUpdate: "1 menit yang lalu",
    description: "Pemantauan suhu dan kelembaban dekomposisi kompos."
  },
  {
    id: "indoor-hydroponic",
    name: "Indoor Hydroponic",
    location: "Laboratorium Indoor",
    status: "online",
    sensors: 12,
    lastUpdate: "Beberapa detik yang lalu",
    description: "Sistem hidroponik dalam ruangan dengan pencahayaan buatan (Grow Lights)."
  },
  {
    id: "vertagri",
    name: "Vertagri",
    location: "Fasilitas Vertikultur",
    status: "online",
    sensors: 6,
    lastUpdate: "5 menit yang lalu",
    description: "Sistem pertanian vertikal terintegrasi IoT."
  }
];

export default function ActiveNodes() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white"
          >
            Portal Akses <span className="text-blue-500">Node IoT</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 dark:text-slate-400"
          >
            Pantau dan kontrol berbagai titik penelitian (node) secara langsung melalui dashboard interaktif.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockNodes.slice(0, 3).map((node, index) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-50 dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors group relative overflow-hidden"
            >
              {/* Status Indicator Background Glow */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity ${node.status === 'online' ? 'bg-blue-500' : 'bg-red-500'}`}></div>

              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${node.status === 'online' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400' : 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400'}`}>
                    <Activity size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-slate-900 dark:text-white">{node.name}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1">
                      <MapPin size={12} />
                      {node.location}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-2 h-10 relative z-10">
                {node.description}
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6 relative z-10">
                <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-100 dark:border-slate-800 flex items-center gap-3">
                  <Zap size={16} className="text-amber-500" />
                  <div>
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Sensor</p>
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">{node.sensors} Aktif</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-100 dark:border-slate-800 flex items-center gap-3">
                  <Wifi size={16} className={node.status === 'online' ? 'text-blue-500' : 'text-slate-400'} />
                  <div>
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Status</p>
                    <p className={`font-semibold text-sm ${node.status === 'online' ? 'text-blue-600 dark:text-blue-400' : 'text-red-600 dark:text-red-400'}`}>
                      {node.status === 'online' ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between relative z-10">
                <p className="text-xs text-slate-400">
                  Update: {node.lastUpdate}
                </p>
                <Link
                  href={`/nodes/${node.id}`}
                  className={`inline-flex items-center justify-center p-3 rounded-xl transition-all ${
                    node.status === 'online' 
                      ? 'bg-slate-900 hover:bg-blue-600 text-white dark:bg-white dark:hover:bg-blue-500 dark:text-slate-900 dark:hover:text-white shadow-md' 
                      : 'bg-slate-200 text-slate-400 dark:bg-slate-800 cursor-not-allowed'
                  }`}
                  onClick={(e) => node.status !== 'online' && e.preventDefault()}
                >
                  <Settings2 size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

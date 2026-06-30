"use client";

import { motion } from "framer-motion";
import { Activity, Database, ShieldCheck, Newspaper } from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Real-time Monitoring",
    description: "Pantau metrik sensor seperti suhu, kelembaban, dan pH tanah secara real-time dari perangkat IoT.",
    color: "text-blue-500",
    bg: "bg-blue-100 dark:bg-blue-900/30",
  },
  {
    icon: Database,
    title: "Data Logging & Ekspor",
    description: "Seluruh data sensor tersimpan aman di database. Unduh laporan historis untuk analisis riset Anda.",
    color: "text-sky-500",
    bg: "bg-sky-100 dark:bg-sky-900/30",
  },
  {
    icon: ShieldCheck,
    title: "Kontrol Akses Aman",
    description: "Sistem RBAC memastikan hanya operator berwenang yang dapat mengontrol perangkat atau aktuator IoT.",
    color: "text-violet-500",
    bg: "bg-violet-100 dark:bg-violet-900/30",
  },
  {
    icon: Newspaper,
    title: "Publikasi Terbuka",
    description: "Akses publik untuk membaca hasil riset, metodologi, dan pengumuman terbaru dari para peneliti VEAP.",
    color: "text-orange-500",
    bg: "bg-orange-100 dark:bg-orange-900/30",
  },
];

export default function FeaturesSection() {
  return (
    <section id="facilities" className="py-24 bg-white dark:bg-slate-950 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white"
          >
            Fitur Utama <span className="text-blue-500">Platform</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 dark:text-slate-400"
          >
            Sistem terpadu yang dirancang khusus untuk memfasilitasi kebutuhan peneliti, mahasiswa, dan masyarakat dalam eksplorasi pertanian pintar.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feature.bg} ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

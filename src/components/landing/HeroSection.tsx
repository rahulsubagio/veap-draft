"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Activity, Leaf } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/20">
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-sky-300/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-medium text-sm border border-blue-200 dark:border-blue-800/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Sistem IoT Sedang Aktif
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Masa Depan <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-400">
                Pertanian Pintar
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0">
              Veteran Education Agro Park (VEAP) adalah platform terintegrasi untuk riset pertanian modern berbasis IoT, menghubungkan data sensor real-time dengan inovasi penelitian di UPN Veteran Yogyakarta.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/nodes"
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-semibold transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 flex items-center justify-center gap-2 group"
              >
                Akses Portal IoT
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#research"
                className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-2xl font-semibold transition-all flex items-center justify-center gap-2"
              >
                Lihat Hasil Riset
              </Link>
            </div>
          </motion.div>

          {/* Visual Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative lg:h-[600px] w-full hidden md:flex items-center justify-center"
          >
            {/* Mock Dashboard UI Floating */}
            <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden z-20">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
                <div className="flex items-center gap-2">
                  <Activity size={18} className="text-blue-500" />
                  <span className="font-semibold text-sm">Green Pyramid</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                </div>
              </div>
              <div className="p-6 grid grid-cols-2 gap-4">
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl">
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Suhu Ruangan</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">24.5°C</p>
                  <div className="mt-2 h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[60%] rounded-full"></div>
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl">
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Kelembaban</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">68%</p>
                  <div className="mt-2 h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[75%] rounded-full"></div>
                  </div>
                </div>
                <div className="col-span-2 bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl h-32 flex items-end justify-between relative overflow-hidden">
                  <div className="absolute top-4 left-4">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">pH Tanah Tren</p>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">6.5</p>
                  </div>
                  {/* Mock Chart */}
                  <svg className="w-full h-16 text-sky-500" viewBox="0 0 200 50" preserveAspectRatio="none">
                    <path d="M0,50 L0,20 C20,30 40,10 60,25 C80,40 100,15 120,30 C140,45 160,20 180,35 C190,42 200,30 200,30 L200,50 Z" fill="currentColor" fillOpacity="0.2" />
                    <path d="M0,20 C20,30 40,10 60,25 C80,40 100,15 120,30 C140,45 160,20 180,35 C190,42 200,30 200,30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Decorative Floating Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-6 top-20 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 z-30 flex items-center gap-4"
            >
              <div className="bg-sky-100 dark:bg-sky-900/30 p-3 rounded-full text-sky-600 dark:text-sky-400">
                <Leaf size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Status Tanaman</p>
                <p className="font-bold text-slate-900 dark:text-white">Optimal</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

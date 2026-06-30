"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, User, Search } from "lucide-react";
import Link from "next/link";

const bgColors = [
  "bg-sky-200 dark:bg-sky-900/50",
  "bg-blue-200 dark:bg-blue-900/50",
  "bg-amber-200 dark:bg-amber-900/50",
  "bg-emerald-200 dark:bg-emerald-900/50"
];

export default function ResearchPage() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch("/api/articles?status=PUBLISHED");
        if (res.ok) {
          const data = await res.json();
          setArticles(data);
        }
      } catch (error) {
        console.error("Error fetching articles", error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">

        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white"
          >
            Publikasi & <span className="text-blue-500">Riset</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 dark:text-slate-400"
          >
            Jelajahi seluruh hasil penelitian, artikel inovasi, dan jurnal terbaru dari kegiatan riset VEAP.
          </motion.p>
        </div>

        {/* Search & Filter */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Cari judul artikel, penulis, atau topik riset..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-slate-900 dark:text-white shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full text-center py-12 text-slate-500">
              Memuat data riset...
            </div>
          ) : articles.length === 0 ? (
            <div className="col-span-full text-center py-12 text-slate-500">
              Belum ada publikasi riset yang diterbitkan.
            </div>
          ) : (
            articles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-950 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-800 transition-all duration-300 group flex flex-col h-full"
              >
                {/* Card Image Placeholder */}
                <div className={`h-48 w-full ${bgColors[index % bgColors.length]} relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                  <div className="w-full h-full opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,0,0,0.1) 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
                  <span className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-xs font-bold px-3 py-1 rounded-full text-slate-800 dark:text-slate-200">
                    {article.category || "General"}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(article.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      {article.author}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors line-clamp-2">
                    <Link href={`/research/${article.id}`}>
                      {article.title}
                    </Link>
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3 flex-1">
                    {article.excerpt || "Tidak ada ringkasan..."}
                  </p>

                  <Link
                    href={`/research/${article.id}`}
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors mt-auto"
                  >
                    Baca Selengkapnya
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))
          )}
        </div>
      </div>
    </main>
  );
}

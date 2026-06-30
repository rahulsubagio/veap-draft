"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, User } from "lucide-react";
import Link from "next/link";

const bgColors = [
  "bg-sky-200 dark:bg-sky-900/50", 
  "bg-blue-200 dark:bg-blue-900/50", 
  "bg-amber-200 dark:bg-amber-900/50", 
  "bg-emerald-200 dark:bg-emerald-900/50"
];

export default function LatestResearch() {
  const [articles, setArticles] = useState<any[]>([]);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch("/api/articles?status=PUBLISHED&limit=3");
        if (res.ok) {
          const data = await res.json();
          setArticles(data);
        }
      } catch (error) {
        console.error("Error fetching articles", error);
      }
    };
    fetchArticles();
  }, []);
  return (
    <section id="research" className="py-24 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white"
            >
              Publikasi <span className="text-blue-500">Riset</span> Terbaru
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-600 dark:text-slate-400"
            >
              Temukan berbagai hasil penelitian, laporan eksperimen, dan inovasi terbaru dari komunitas akademik VEAP.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link 
              href="/research"
              className="hidden md:flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors group"
            >
              Lihat Semua Publikasi
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.length === 0 ? (
            <div className="col-span-full text-center py-12 text-slate-500">
              Belum ada publikasi riset saat ini.
            </div>
          ) : (
            articles.map((article, index) => (
              <motion.article 
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-950 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-800 transition-all duration-300 group flex flex-col h-full"
              >
                {/* Card Image Placeholder */}
                <div className={`h-48 w-full ${bgColors[index % bgColors.length]} relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                  {/* Fallback pattern for visual interest */}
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
        
        <div className="mt-10 text-center md:hidden">
          <Link 
            href="/research"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
          >
            Lihat Semua Publikasi
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}

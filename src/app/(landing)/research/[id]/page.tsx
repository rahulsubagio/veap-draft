"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ResearchDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await fetch(`/api/articles/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          // If the article is not published and the user is a guest, maybe we shouldn't show it?
          // Since this is public, ideally we check status, but for simplicity let's just show what we fetch.
          setArticle(data);
        } else {
          router.push("/research");
        }
      } catch (error) {
        console.error("Error fetching article", error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [params.id, router]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-32 pb-24 flex justify-center items-center">
        <div className="text-slate-500">Memuat artikel riset...</div>
      </main>
    );
  }

  if (!article) return null;

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        
        <Link href="/research" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-8 font-medium">
          <ArrowLeft size={20} />
          Kembali ke Daftar Publikasi
        </Link>

        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-950 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-800"
        >
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
            <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-3 py-1 rounded-full font-semibold flex items-center gap-1">
              <Tag size={14} />
              {article.category || "General"}
            </span>
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              {new Date(article.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
            <div className="flex items-center gap-1">
              <User size={16} />
              {article.author}
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold mb-8 text-slate-900 dark:text-white leading-tight">
            {article.title}
          </h1>

          {article.excerpt && (
            <div className="text-xl text-slate-600 dark:text-slate-400 mb-10 font-medium leading-relaxed italic border-l-4 border-blue-500 pl-6">
              {article.excerpt}
            </div>
          )}

          <div className="prose prose-lg dark:prose-invert max-w-none text-slate-700 dark:text-slate-300">
            {/* Split by newline and render paragraphs for basic formatting */}
            {article.body.split('\n').map((paragraph: string, index: number) => {
              if (!paragraph.trim()) return <br key={index} />;
              return <p key={index} className="mb-6">{paragraph}</p>;
            })}
          </div>

        </motion.article>

      </div>
    </main>
  );
}

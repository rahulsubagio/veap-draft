import Link from "next/link";
import { Activity, Thermometer, Droplets, ArrowRight, UserPlus, ArrowLeft } from "lucide-react";

export default function NodesPage() {
  const nodes = [
    { id: "green-pyramid", name: "Green Pyramid", desc: "Sistem Hidroponik Skala Medium" },
    { id: "smartdec", name: "Smartdec", desc: "Ruang Pengering Pintar" },
    { id: "indoor-hydroponic", name: "Indoor Hydroponic", desc: "Sistem Hidroponik Dalam Ruangan" },
    { id: "vertagri", name: "Vertagri", desc: "Sistem Pertanian Vertikal" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-12 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors font-medium">
            <ArrowLeft size={18} />
            Kembali ke Beranda
          </Link>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3">Portal IoT Node</h1>
            <p className="text-slate-500 max-w-2xl">
              Pilih salah satu node riset di bawah ini untuk melihat metrik real-time. Anda harus login sebagai Tamu (Guest) atau Operator untuk masuk ke dalam dashboard.
            </p>
          </div>
          <Link href="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all shrink-0 shadow-lg shadow-blue-500/20">
            <UserPlus size={18} />
            Login / Masuk
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nodes.map((node) => (
            <Link 
              key={node.id} 
              href={`/nodes/${node.id}`}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 hover:shadow-xl hover:shadow-blue-500/5 transition-all group block"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-2xl text-blue-600 dark:text-blue-400">
                  <Activity size={24} />
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full text-xs font-semibold">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                {node.name}
              </h3>
              <p className="text-slate-500 text-sm mb-6 h-10">
                {node.desc}
              </p>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Thermometer size={16} /> 24°C
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Droplets size={16} /> 65%
                </div>
              </div>

              <div className="w-full flex items-center justify-between text-blue-600 dark:text-blue-400 font-medium text-sm group-hover:translate-x-1 transition-transform">
                <span>Lihat Dashboard Node</span>
                <ArrowRight size={18} />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}

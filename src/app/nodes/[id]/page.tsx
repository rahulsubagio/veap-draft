"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Thermometer, Droplets, Sun, Wind, Activity, Power, Settings2, ArrowLeft, LogOut } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const historicalData = [
  { time: '10:00', temp: 23.5, hum: 68 },
  { time: '10:30', temp: 24.1, hum: 65 },
  { time: '11:00', temp: 24.5, hum: 63 },
  { time: '11:30', temp: 25.2, hum: 60 },
  { time: '12:00', temp: 25.8, hum: 58 },
  { time: '12:30', temp: 25.4, hum: 59 },
  { time: '13:00', temp: 24.8, hum: 62 },
];

export default function NodeDetail() {
  const params = useParams();
  const nodeId = params.id as string;
  
  const { data: session } = useSession();
  const role = session?.user?.role as string | undefined;
  const isGuest = role === "GUEST";

  // Mock Actuator States
  const [pumpActive, setPumpActive] = useState(false);
  const [fanActive, setFanActive] = useState(true);
  const [lightActive, setLightActive] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Standalone Topbar */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 sticky top-0 z-50 flex items-center justify-between">
        <Link href="/nodes" className="flex items-center gap-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors font-medium">
          <ArrowLeft size={18} />
          Kembali ke Portal
        </Link>
        <button 
          onClick={() => signOut({ callbackUrl: "/nodes" })}
          className="flex items-center gap-2 text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 px-4 py-2 rounded-xl transition-colors font-medium text-sm"
        >
          <LogOut size={16} />
          Keluar
        </button>
      </div>

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Header Info */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white capitalize">
              {nodeId.replace('-', ' ')}
            </h1>
            <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/30 rounded-full flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Online
            </span>
          </div>
          <p className="text-slate-500 text-sm">Last updated: Just now via MQTT</p>
        </div>
        <div className="flex items-center gap-3">
          {!isGuest && (
            <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-medium text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-2">
              <Settings2 size={16} /> Configure Node
            </button>
          )}
        </div>
      </div>

      {isGuest && (
        <div className="bg-blue-50 border border-blue-200 text-blue-700 dark:bg-blue-900/20 dark:border-blue-900/50 dark:text-blue-400 px-4 py-3 rounded-xl flex items-center gap-3 shadow-sm">
          <Activity size={18} className="shrink-0" />
          <p className="text-sm font-medium">Anda masuk sebagai Tamu (Guest). Sistem kontrol aktuator dinonaktifkan dan Anda hanya dapat memantau data sensor secara real-time.</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Realtime Sensors */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Live Telemetry</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
              <Thermometer className="text-orange-500 mb-3" size={24} />
              <p className="text-xs text-slate-500 font-medium mb-1">Temperature</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">24.8°C</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
              <Droplets className="text-blue-500 mb-3" size={24} />
              <p className="text-xs text-slate-500 font-medium mb-1">Humidity</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">62%</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
              <Activity className="text-emerald-500 mb-3" size={24} />
              <p className="text-xs text-slate-500 font-medium mb-1">Soil pH</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">6.5</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
              <Sun className="text-amber-500 mb-3" size={24} />
              <p className="text-xs text-slate-500 font-medium mb-1">Light Intensity</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">850 lx</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 h-80">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Temperature & Humidity Trend</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalData} margin={{ top: 5, right: 5, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                  itemStyle={{ fontSize: '14px' }}
                />
                <Line type="monotone" dataKey="temp" stroke="#f97316" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="hum" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Actuator Controls */}
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Device Control</h2>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 space-y-4">
            
            {/* Pump Toggle */}
            <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${pumpActive ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/40' : 'bg-slate-200 text-slate-400 dark:bg-slate-800'}`}>
                  <Droplets size={20} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white text-sm">Water Pump</p>
                  <p className="text-xs text-slate-500">{pumpActive ? 'Running' : 'Stopped'}</p>
                </div>
              </div>
              <button 
                onClick={() => setPumpActive(!pumpActive)}
                disabled={isGuest}
                className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${pumpActive ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'} ${isGuest ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform duration-300 ${pumpActive ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>

            {/* Fan Toggle */}
            <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${fanActive ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40' : 'bg-slate-200 text-slate-400 dark:bg-slate-800'}`}>
                  <Wind size={20} className={fanActive ? 'animate-spin-slow' : ''} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white text-sm">Exhaust Fan</p>
                  <p className="text-xs text-slate-500">{fanActive ? 'Running' : 'Stopped'}</p>
                </div>
              </div>
              <button 
                onClick={() => setFanActive(!fanActive)}
                disabled={isGuest}
                className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${fanActive ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'} ${isGuest ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform duration-300 ${fanActive ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>

            {/* Grow Light Toggle */}
            <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${lightActive ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/40' : 'bg-slate-200 text-slate-400 dark:bg-slate-800'}`}>
                  <Sun size={20} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white text-sm">Grow Lights</p>
                  <p className="text-xs text-slate-500">{lightActive ? 'On' : 'Off'}</p>
                </div>
              </div>
              <button 
                onClick={() => setLightActive(!lightActive)}
                disabled={isGuest}
                className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${lightActive ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-700'} ${isGuest ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform duration-300 ${lightActive ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>
            
            <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
              <button disabled={isGuest} className={`w-full py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 text-sm ${isGuest ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 cursor-not-allowed' : 'bg-red-100 hover:bg-red-200 text-red-600 dark:bg-red-900/20 dark:hover:bg-red-900/40'}`}>
                <Power size={18} />
                Emergency Stop All
              </button>
            </div>

          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

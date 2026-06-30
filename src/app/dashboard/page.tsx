"use client";

import { Activity, Thermometer, Droplets, Leaf, Wifi, MapPin } from "lucide-react";
import Link from "next/link";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const summaryData = [
  { time: '00:00', avgTemp: 22, avgHum: 70 },
  { time: '04:00', avgTemp: 21, avgHum: 75 },
  { time: '08:00', avgTemp: 24, avgHum: 65 },
  { time: '12:00', avgTemp: 28, avgHum: 55 },
  { time: '16:00', avgTemp: 26, avgHum: 60 },
  { time: '20:00', avgTemp: 23, avgHum: 68 },
];

const mockNodes = [
  { id: "node-alpha", name: "Greenhouse Alpha", status: "online", temp: "24.5°C", hum: "68%", location: "Zona Timur" },
  { id: "node-beta", name: "Open Field Beta", status: "online", temp: "28.1°C", hum: "55%", location: "Zona Barat" },
  { id: "node-gamma", name: "Laboratorium Indoor", status: "offline", temp: "--", hum: "--", location: "Gedung Riset" },
];

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl">
            <Activity size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Nodes</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">3</p>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="p-4 bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 rounded-xl">
            <Wifi size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Nodes Online</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">2</p>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="p-4 bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 rounded-xl">
            <Thermometer size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Avg Temperature</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">26.3°C</p>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="p-4 bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-400 rounded-xl">
            <Droplets size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Avg Humidity</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">61.5%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">System Averages (24h)</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={summaryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorHum" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                  itemStyle={{ fontSize: '14px' }}
                />
                <Area type="monotone" dataKey="avgTemp" name="Temp (°C)" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorTemp)" />
                <Area type="monotone" dataKey="avgHum" name="Humidity (%)" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorHum)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Nodes List */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">IoT Nodes</h2>
            <Link href="/dashboard/nodes" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</Link>
          </div>
          <div className="space-y-4">
            {mockNodes.map(node => (
              <div key={node.id} className="p-4 border border-slate-100 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <Leaf size={16} className={node.status === 'online' ? "text-green-500" : "text-slate-400"} />
                    <span className="font-semibold text-sm text-slate-900 dark:text-white">{node.name}</span>
                  </div>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                    node.status === 'online' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}>
                    {node.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <Thermometer size={14} /> {node.temp}
                  </div>
                  <div className="flex items-center gap-1">
                    <Droplets size={14} /> {node.hum}
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                  <MapPin size={12} /> {node.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

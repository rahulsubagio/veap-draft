"use client";

import { usePathname } from "next/navigation";
import { Bell, Search, UserCircle } from "lucide-react";

export default function TopHeader() {
  const pathname = usePathname();

  // Helper to format pathname into a readable title
  const getPageTitle = () => {
    if (pathname === "/dashboard") return "Dashboard Overview";
    if (pathname?.startsWith("/dashboard/nodes")) return "IoT Nodes Management";
    if (pathname?.startsWith("/dashboard/cms")) return "Content Management System";
    if (pathname?.startsWith("/dashboard/users")) return "User Management";
    if (pathname?.startsWith("/dashboard/settings")) return "System Settings";
    return "Dashboard";
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-8 sticky top-0 z-40">
      <h1 className="text-xl font-bold text-slate-900 dark:text-white hidden md:block">
        {getPageTitle()}
      </h1>
      
      {/* Search & Actions */}
      <div className="flex items-center gap-4 ml-auto">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search..." 
            className="pl-10 pr-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-slate-950 focus:ring-0 text-sm w-64 transition-all outline-none"
          />
        </div>
        
        <button className="relative p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
        </button>

        <div className="flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-slate-800 cursor-pointer">
          <UserCircle size={32} className="text-slate-400" />
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-900 dark:text-white leading-none">Super Admin</p>
            <p className="text-xs text-slate-500 mt-1">admin@veap.upnyk.ac.id</p>
          </div>
        </div>
      </div>
    </header>
  );
}

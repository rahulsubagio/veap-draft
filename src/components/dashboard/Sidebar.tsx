"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Cpu, 
  FileText, 
  Users, 
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen
} from "lucide-react";
import { useState, useEffect } from "react";
import { signOut } from "next-auth/react";

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Close mobile sidebar when route changes
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const navItems = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "IoT Nodes", href: "/dashboard/nodes", icon: Cpu },
    { name: "Content (CMS)", href: "/dashboard/cms", icon: FileText },
    { name: "Users", href: "/dashboard/users", icon: Users },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed md:sticky top-0 h-screen z-50 bg-slate-900 text-slate-300 transition-all duration-300 border-r border-slate-800 flex flex-col
          ${isCollapsed ? "w-20" : "w-64"}
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Logo Area */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
          <Link href="/" className={`flex items-center gap-2 overflow-hidden ${isCollapsed ? "justify-center" : ""}`}>
            <img src="/logo.png" alt="VEAP Logo" className="h-8 w-auto brightness-0 invert flex-shrink-0" />
          </Link>
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:block text-slate-400 hover:text-white transition-colors"
          >
            {isCollapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            // Exact match for /dashboard, otherwise check if starts with
            const isActive = item.href === "/dashboard" 
              ? pathname === "/dashboard"
              : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all group ${
                  isActive 
                    ? "bg-blue-600 text-white" 
                    : "hover:bg-slate-800 text-slate-400 hover:text-white"
                }`}
                title={isCollapsed ? item.name : undefined}
              >
                <Icon size={20} className="flex-shrink-0" />
                <span className={`font-medium whitespace-nowrap transition-all duration-300 ${
                  isCollapsed ? "opacity-0 w-0 hidden" : "opacity-100"
                }`}>
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={() => signOut({ callbackUrl: "/nodes" })}
            className="flex items-center gap-3 px-3 py-3 w-full text-left text-slate-400 hover:bg-slate-800 hover:text-red-400 rounded-xl transition-colors group"
            title={isCollapsed ? "Logout" : undefined}
          >
            <LogOut size={20} className="flex-shrink-0" />
            <span className={`font-medium whitespace-nowrap transition-all duration-300 ${
              isCollapsed ? "opacity-0 w-0 hidden" : "opacity-100"
            }`}>
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Menu Toggle Button (Visible only on mobile) */}
      <button 
        onClick={() => setIsMobileOpen(true)}
        className="md:hidden fixed bottom-6 right-6 p-4 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-600/30 z-30"
      >
        <LayoutDashboard size={24} />
      </button>
    </>
  );
}

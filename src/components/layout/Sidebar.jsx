"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, BarChart3, ClipboardList,
  Settings, Wrench, FolderOpen, Package, X, Briefcase, Search, FileText,
} from "lucide-react";
import { useSidebar } from "./SidebarContext";
import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {
  const pathname = usePathname();
  const { open, setOpen } = useSidebar();
  const { user } = useAuth();

  const menuItems = [
    user?.permissions?.dashboard && { name: "Dashboard",        path: "/dashboard",       icon: LayoutDashboard },
    user?.permissions?.sales     && { name: "Sales",            path: "/sales",           icon: BarChart3 },
    user?.permissions?.allocate  && { name: "Allocate Leads",   path: "/allocate-leads",  icon: ClipboardList },
    user?.permissions?.services  && { name: "Services",         path: "/services",        icon: Wrench },
    user?.permissions?.projects  && { name: "Projects",         path: "/projects",        icon: FolderOpen },
    user?.permissions?.documents && { name: "Document Formats", path: "/document-formats", icon: FileText },
    user?.permissions?.stock     && { name: "Stock Management", path: "/stock",           icon: Package },
    user?.permissions?.employees && { name: "Employees",        path: "/employees",       icon: Briefcase },
    user?.permissions?.users     && { name: "Users",            path: "/users",           icon: Users },
    user?.permissions?.settings  && { name: "Settings",         path: "/settings",        icon: Settings },
  ].filter(Boolean);

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div 
          className="fixed inset-0 bg-black/20 z-40" 
          onClick={() => setOpen(false)} 
          aria-hidden="true" 
        />
      )}

      {/* Sidebar Panel */}
      <aside 
        className={`fixed top-0 left-0 h-screen w-64 bg-white flex flex-col z-50 border-r border-slate-200 shadow-[4px_0_28px_rgba(0,0,0,0.07)] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] font-sans ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between pt-5 pb-4 px-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Logo"
              width={140}
              height={80}
              priority
              className="h-10 w-auto object-contain"
            />
          </div>
          <button 
            className="w-7 h-7 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer flex items-center justify-center text-slate-500 transition-all shrink-0 hover:bg-red-100 hover:border-red-200 hover:text-red-500" 
            onClick={() => setOpen(false)} 
            aria-label="Close menu"
          >
            <X size={13} />
          </button>
        </div>

        {/* Search */}
        <div className="pt-3 px-3 pb-3 border-b border-slate-200/80">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 transition-all focus-within:border-[#1e657f] focus-within:bg-white">
            <Search size={13} className="text-slate-400 shrink-0" />
            <input 
              className="border-none outline-none bg-transparent text-[13px] font-medium text-slate-900 w-full font-sans placeholder-slate-500" 
              placeholder="Search..." 
            />
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:w-[3px] [&::-webkit-scrollbar-thumb]:bg-slate-200 [&::-webkit-scrollbar-thumb]:rounded-full">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = pathname === item.path || pathname.startsWith(item.path + "/");
            return (
              <Link
                key={index}
                href={item.path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 py-3 px-4 text-[13.5px] transition-colors border-b border-slate-200/75 group ${
                  isActive
                    ? "bg-[#1e657f] text-white font-semibold"
                    : "text-slate-800 font-medium hover:bg-[#1e657f]/10 hover:text-[#1e657f]"
                }`}
              >
                <Icon 
                  size={17} 
                  className={`shrink-0 transition-colors ${isActive ? "text-white" : "text-[#1e657f] group-hover:text-[#1e657f]"}`} 
                />
                <span className="flex-1 whitespace-nowrap overflow-hidden text-ellipsis">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="py-3 px-4 border-t border-slate-200">
          <p className="text-[10.5px] font-medium text-slate-500 text-center tracking-[0.2px]">© 2026 A N Global Services Private Limited</p>
        </div>
      </aside>
    </>
  );
}

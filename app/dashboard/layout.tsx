"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Lightbulb,
  BarChart3,
  Users,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ChevronDown,
  Plus,
  PanelLeftClose,
  PanelLeft,
  User,
  MessageSquare,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LogoutDialog } from "@/components/logout-dialog"
import { NotificationPopover } from "@/components/notification-popover"
import { UpgradeBlock } from "@/components/upgrade-block"
import { UserMenu } from "@/components/user-menu"
import { Suspense } from "react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Mes Idees", href: "/dashboard/ideas", icon: Lightbulb },
  { name: "Analyses", href: "/dashboard/analyses", icon: BarChart3 },
  { name: "Concurrents", href: "/dashboard/competitors", icon: Users },
  { name: "Rapports", href: "/dashboard/reports", icon: FileText },
  { name: "Parametres", href: "/dashboard/settings", icon: Settings },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="min-h-screen bg-[#030303] text-white">
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        <aside className={`fixed top-0 left-0 z-50 h-full bg-[#0a0a0a] border-r border-zinc-800 transition-all duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} ${collapsed ? "lg:w-20" : "lg:w-64"} w-64`}>
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between h-16 px-4 border-b border-zinc-800">
              {!collapsed && <Link href="/dashboard" className="text-xl font-light">ValidateAI</Link>}
              <button 
                className="hidden lg:flex items-center justify-center w-10 h-10 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors ml-auto"
                onClick={() => setCollapsed(!collapsed)}
              >
                {collapsed ? <PanelLeft className="w-5 h-5" /> : <PanelLeftClose className="w-5 h-5" />}
              </button>
              <button className="lg:hidden text-zinc-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-3 py-4">
              <Link href="/dashboard/ideas/new">
                <Button className={`w-full bg-[#5100fd] hover:bg-[#6610ff] text-white rounded-lg gap-2 ${collapsed ? "px-0 justify-center" : ""}`}>
                  <Plus className="w-4 h-4" />
                  {!collapsed && <span>Nouvelle Idee</span>}
                </Button>
              </Link>
            </div>

            <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
              {navigation.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href))
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    title={collapsed ? item.name : undefined}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${collapsed ? "justify-center" : ""} ${isActive ? "bg-[#5100fd]/10 text-[#5100fd] border-l-2 border-[#5100fd]" : "text-zinc-400 hover:text-white hover:bg-zinc-900"}`}
                  >
                    <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-[#5100fd]" : ""}`} />
                    {!collapsed && <span>{item.name}</span>}
                  </Link>
                )
              })}
            </nav>

            <div className="mt-auto border-t border-zinc-800">
              <UpgradeBlock collapsed={collapsed} />
            </div>
          </div>
        </aside>

        <div className={`transition-all duration-300 ${collapsed ? "lg:pl-20" : "lg:pl-64"}`}>
          <header className="sticky top-0 z-30 h-16 bg-[#030303]/80 backdrop-blur-xl border-b border-zinc-800">
            <div className="flex items-center justify-between h-full px-4 lg:px-8">
              <div className="flex items-center gap-4">
                <button className="lg:hidden text-zinc-400 hover:text-white" onClick={() => setSidebarOpen(true)}>
                  <Menu className="w-6 h-6" />
                </button>
                <div className="hidden sm:flex items-center gap-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <Input placeholder="Rechercher..." className="w-64 pl-9 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus:border-[#5100fd]" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <NotificationPopover />
                <div className="h-8 w-px bg-zinc-800 mx-1 hidden sm:block" />
                <UserMenu />
              </div>
            </div>
          </header>
          <main className="p-4 lg:p-8">{children}</main>
        </div>
      </div>
    </Suspense>
  )
}

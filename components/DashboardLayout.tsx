'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  MapPin, 
  User, 
  Heart, 
  FileText, 
  Settings, 
  LogOut,
  Menu,
  X,
  Bell
} from 'lucide-react'

interface DashboardLayoutProps {
  children: React.ReactNode
}

const navItems = [
  { href: '/dashboard/explore', icon: MapPin, label: 'Explore' },
  { href: '/dashboard/profile', icon: User, label: 'My Profile' },
  { href: '/dashboard/saved', icon: Heart, label: 'Saved Assets' },
  { href: '/dashboard/activity', icon: FileText, label: 'Activity Log' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
]

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isRenterMode, setIsRenterMode] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-80 glass-strong border-r border-white/10
          transform transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full p-6">
          {/* Profile Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-slate-100">PeerShare</h2>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-slate-400 hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="glass rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-lg font-bold text-slate-900">
                  RG
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-100">R G</p>
                  <p className="text-xs text-slate-400">Authenticated Node</p>
                </div>
              </div>
              
              <div className="mt-3 pt-3 border-t border-white/10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 animate-pulse-glow">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm font-bold text-emerald-400">99% TRUST SCORE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                    ${isActive 
                      ? 'bg-emerald-500/10 text-emerald-400 border-l-4 border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.2)]' 
                      : 'text-slate-300 hover:bg-white/5 hover:text-slate-100'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Mode Toggle */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="glass rounded-xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-300">Mode</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsRenterMode(true)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    isRenterMode
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  Renter
                </button>
                <button
                  onClick={() => setIsRenterMode(false)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    !isRenterMode
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  Lender
                </button>
              </div>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="mt-4 flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="glass-strong border-b border-white/10 p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-300 hover:text-slate-100"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="flex-1 lg:flex-none" />
            
            <button className="relative text-slate-300 hover:text-slate-100 p-2 rounded-lg hover:bg-white/5 transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}


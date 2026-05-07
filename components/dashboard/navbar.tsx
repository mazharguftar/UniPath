'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, Sun, Moon, ChevronDown, LogOut, User, Settings } from 'lucide-react'
import { useUnipathTheme } from '@/hooks/use-unipath-theme'
import { MobileSidebar } from './mobile-sidebar'

const notifications = [
  { id: 1, title: 'New scholarship available', desc: 'HEC Need-Based closes in 3 days', time: '2h ago', unread: true },
  { id: 2, title: 'Merit list published', desc: 'NUST merit list 1st round is live', time: '5h ago', unread: true },
  { id: 3, title: 'Mock test reminder', desc: 'Your scheduled MDCAT test starts tomorrow', time: '1d ago', unread: false },
]

export function Navbar() {
  const { theme, toggleTheme, mounted } = useUnipathTheme()
  const [searchFocused, setSearchFocused] = useState(false)
  const [showNotifs, setShowNotifs] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const unreadCount = notifications.filter((n) => n.unread).length

  return (
    <header className="h-[68px] flex items-center justify-between px-6 border-b border-border bg-card/80 backdrop-blur-sm flex-shrink-0 z-20 relative">
      {/* Mobile menu */}
      <div className="md:hidden mr-3">
        <MobileSidebar />
      </div>

      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <input
          type="text"
          placeholder="Search universities, scholarships, tests..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-muted border transition-all duration-200 outline-none placeholder:text-muted-foreground text-foreground
            ${searchFocused ? 'border-[var(--royal)] ring-2 ring-[var(--royal)]/20' : 'border-border'}`}
        />
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 ml-4">
        {/* Theme toggle */}
        {mounted && (
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={theme}
                initial={{ scale: 0.7, opacity: 0, rotate: -30 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.7, opacity: 0, rotate: 30 }}
                transition={{ duration: 0.2 }}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </motion.div>
            </AnimatePresence>
          </button>
        )}

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifs((s) => !s); setShowProfile(false) }}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200 relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--gold)] rounded-full" />
            )}
          </button>

          <AnimatePresence>
            {showNotifs && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-80 bg-card border border-border rounded-2xl shadow-xl z-50 overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground" style={{ fontFamily: 'var(--font-poppins)' }}>Notifications</span>
                  <span className="text-xs text-[var(--gold)] font-medium cursor-pointer hover:underline">Mark all read</span>
                </div>
                <div className="divide-y divide-border">
                  {notifications.map((n) => (
                    <div key={n.id} className={`px-4 py-3 flex gap-3 hover:bg-muted transition-colors cursor-pointer ${n.unread ? '' : 'opacity-60'}`}>
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.unread ? 'bg-[var(--gold)]' : 'bg-muted-foreground'}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-foreground truncate">{n.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">{n.desc}</p>
                        <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => { setShowProfile((s) => !s); setShowNotifs(false) }}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-muted transition-all duration-200"
          >
            <div className="w-7 h-7 rounded-lg bg-[var(--royal)] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              A
            </div>
            <span className="text-sm font-medium text-foreground hidden sm:block">Ahmed</span>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground hidden sm:block" />
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-52 bg-card border border-border rounded-2xl shadow-xl z-50 overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-border">
                  <p className="text-sm font-semibold text-foreground">Ahmed Khan</p>
                  <p className="text-xs text-muted-foreground">ahmed@unipath.pk</p>
                </div>
                <div className="p-1.5">
                  {[
                    { label: 'My Profile', icon: User },
                    { label: 'Settings', icon: Settings },
                  ].map(({ label, icon: Icon }) => (
                    <button key={label} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-foreground hover:bg-muted transition-colors text-left">
                      <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                      {label}
                    </button>
                  ))}
                  <div className="h-px bg-border my-1" />
                  <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors text-left">
                    <LogOut className="w-3.5 h-3.5" />
                    Sign out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Click outside overlay */}
      {(showNotifs || showProfile) && (
        <div className="fixed inset-0 z-40" onClick={() => { setShowNotifs(false); setShowProfile(false) }} />
      )}
    </header>
  )
}

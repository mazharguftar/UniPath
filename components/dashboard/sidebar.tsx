'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Search,
  TrendingUp,
  Award,
  Calculator,
  ClipboardList,
  Bot,
  Bookmark,
  Settings,
  ChevronLeft,
  GraduationCap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Dashboard',          href: '/dashboard',                icon: LayoutDashboard },
  { label: 'University Finder',  href: '/dashboard/universities',   icon: Search },
  { label: 'Admission Predictor',href: '/dashboard/admission',      icon: TrendingUp },
  { label: 'Scholarship Hub',    href: '/dashboard/scholarships',   icon: Award },
  { label: 'Merit Lists',        href: '/dashboard/merit',          icon: Calculator },
  { label: 'Merit Calculator',   href: '/dashboard/tests',          icon: ClipboardList },
  { label: 'Entry Test Prep',    href: '/dashboard/ai',             icon: Bot },
  { label: 'Saved',              href: '/dashboard/saved',          icon: Bookmark },
]

const bottomItems = [
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 240 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="relative hidden md:flex flex-col h-screen bg-[var(--navy)] border-r border-white/10 flex-shrink-0 overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10 min-h-[68px]">
        <div className="w-8 h-8 rounded-lg bg-[var(--gold)] flex items-center justify-center flex-shrink-0">
          <GraduationCap className="w-4 h-4 text-[var(--navy)]" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15 }}
              className="text-white font-bold text-lg tracking-tight whitespace-nowrap"
            >
              UniPath
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 overflow-hidden overflow-y-auto">
        <div className="flex flex-col gap-0.5 px-2">
          {navItems.map(({ label, href, icon: Icon }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group relative',
                  active
                    ? 'bg-[var(--gold)] text-[var(--navy)]'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                )}
              >
                <Icon className="w-[18px] h-[18px] flex-shrink-0" />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.15 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {collapsed && (
                  <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-[var(--navy)] border border-white/10 text-white text-xs rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 shadow-lg">
                    {label}
                  </div>
                )}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Bottom */}
      <div className="py-4 border-t border-white/10 px-2">
        {bottomItems.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-all duration-150 group relative"
          >
            <Icon className="w-[18px] h-[18px] flex-shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.15 }}
                  className="text-sm font-medium whitespace-nowrap"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
            {collapsed && (
              <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-[var(--navy)] border border-white/10 text-white text-xs rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 shadow-lg">
                {label}
              </div>
            )}
          </Link>
        ))}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="absolute -right-3 top-[50px] w-6 h-6 bg-[var(--navy)] border border-white/20 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors z-10 shadow-md"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronLeft className="w-3 h-3" />
        </motion.div>
      </button>
    </motion.aside>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Search, TrendingUp, Award, Calculator,
  ClipboardList, Bot, Bookmark, Settings, Menu, X, GraduationCap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'University Finder', href: '/dashboard/universities', icon: Search },
  { label: 'Admission Chances', href: '/dashboard/admission', icon: TrendingUp },
  { label: 'Scholarship Hub', href: '/dashboard/scholarships', icon: Award },
  { label: 'Merit Calculator', href: '/dashboard/merit', icon: Calculator },
  { label: 'Entry Test Practice', href: '/dashboard/tests', icon: ClipboardList },
  { label: 'AI Assistant', href: '/dashboard/ai', icon: Bot },
  { label: 'Saved Universities', href: '/dashboard/saved', icon: Bookmark },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
]

export function MobileSidebar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-[var(--navy)] z-50 flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between px-4 py-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--gold)] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-[var(--navy)]" />
                  </div>
                  <span className="text-white font-bold text-lg" style={{ fontFamily: 'var(--font-poppins)' }}>UniPath</span>
                </div>
                <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 py-4 px-2 overflow-y-auto">
                <div className="flex flex-col gap-0.5">
                  {navItems.map(({ label, href, icon: Icon }) => {
                    const active = pathname === href
                    return (
                      <Link
                        key={href}
                        href={href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150',
                          active ? 'bg-[var(--gold)] text-[var(--navy)]' : 'text-white/60 hover:text-white hover:bg-white/10'
                        )}
                      >
                        <Icon className="w-[18px] h-[18px] flex-shrink-0" />
                        <span className="text-sm font-medium">{label}</span>
                      </Link>
                    )
                  })}
                </div>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

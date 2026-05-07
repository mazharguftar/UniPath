'use client'

import { motion } from 'framer-motion'
import { Search, TrendingUp, ClipboardList, ArrowRight } from 'lucide-react'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  return 'Good Evening'
}

const quickActions = [
  { label: 'Find Universities', icon: Search, href: '/dashboard/universities', color: 'bg-[var(--royal)] hover:bg-[var(--royal)]/90 text-white' },
  { label: 'Check Admission', icon: TrendingUp, href: '/dashboard/admission', color: 'bg-[var(--gold)] hover:bg-[var(--gold)]/90 text-[var(--navy)]' },
  { label: 'Take Mock Test', icon: ClipboardList, href: '/dashboard/tests', color: 'bg-card border border-border hover:bg-muted text-foreground' },
]

export function WelcomeHero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative rounded-2xl overflow-hidden bg-[var(--navy)] p-6 sm:p-8"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-8 -right-8 w-64 h-64 rounded-full bg-[var(--royal)]" />
        <div className="absolute bottom-0 right-32 w-40 h-40 rounded-full bg-[var(--gold)]" />
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <p className="text-white/60 text-sm font-medium mb-1">{getGreeting()}</p>
          <h1
            className="text-2xl sm:text-3xl font-bold text-white mb-2 text-balance"
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            Ahmed Khan <span className="text-[var(--gold)]"></span>
          </h1>
          <p className="text-white/60 text-sm max-w-md leading-relaxed">
            Your admission chances improved this week. 3 new university matches found based on your profile.
          </p>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-white/60 text-xs">Profile Completion</span>
              <span className="text-[var(--gold)] text-xs font-semibold">72%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full w-48">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '72%' }}
                transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-[var(--gold)] rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="flex flex-col gap-2 sm:min-w-[200px]">
          {quickActions.map(({ label, icon: Icon, href, color }) => (
            <a
              key={label}
              href={href}
              className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${color}`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{label}</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 opacity-70" />
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

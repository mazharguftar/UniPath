'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Bookmark, Award, ClipboardCheck, Star } from 'lucide-react'

const stats = [
  {
    label: 'Admission Chance',
    value: 78,
    suffix: '%',
    icon: TrendingUp,
    color: '#10B981',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    change: '+4% this week',
    positive: true,
  },
  {
    label: 'Saved Universities',
    value: 12,
    suffix: '',
    icon: Bookmark,
    color: '#3B82F6',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    iconColor: 'text-blue-600 dark:text-blue-400',
    change: '3 new matches',
    positive: true,
  },
  {
    label: 'Scholarships Available',
    value: 47,
    suffix: '',
    icon: Award,
    color: '#F59E0B',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    iconColor: 'text-amber-600 dark:text-amber-400',
    change: '5 closing soon',
    positive: false,
  },
  {
    label: 'Mock Tests Done',
    value: 8,
    suffix: '',
    icon: ClipboardCheck,
    color: '#8B5CF6',
    bg: 'bg-violet-50 dark:bg-violet-900/20',
    iconColor: 'text-violet-600 dark:text-violet-400',
    change: 'Avg score 81%',
    positive: true,
  },
  {
    label: 'Merit Score Est.',
    value: 892,
    suffix: '',
    icon: Star,
    color: '#EF4444',
    bg: 'bg-red-50 dark:bg-red-900/20',
    iconColor: 'text-red-600 dark:text-red-400',
    change: 'Top 15% nationally',
    positive: true,
  },
]

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 1200
    const step = 16
    const increment = target / (duration / step)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setValue(target)
        clearInterval(timer)
      } else {
        setValue(Math.floor(start))
      }
    }, step)
    return () => clearInterval(timer)
  }, [target])

  return <span>{value}{suffix}</span>
}

export function StatsCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
            className="bg-card border border-border rounded-2xl p-4 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center justify-between">
              <div className={`w-9 h-9 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <Icon className={`w-4.5 h-4.5 w-[18px] h-[18px] ${stat.iconColor}`} />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-poppins)' }}>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-tight">{stat.label}</p>
            </div>
            <p className={`text-[11px] font-medium ${stat.positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
              {stat.change}
            </p>
          </motion.div>
        )
      })}
    </div>
  )
}

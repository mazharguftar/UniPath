'use client'

import { motion } from 'framer-motion'
import { ClipboardList, Play, TrendingUp, Target } from 'lucide-react'

const recentTests = [
  { name: 'MDCAT Full Mock', date: 'May 4', score: 87, total: 100, color: '#10B981' },
  { name: 'ECAT Physics', date: 'May 2', score: 74, total: 100, color: '#3B82F6' },
  { name: 'GAT General', date: 'Apr 28', score: 81, total: 100, color: '#8B5CF6' },
]

const testTypes = [
  { name: 'MDCAT', icon: '🏥', desc: 'Medical & Dental', color: '#10B981' },
  { name: 'ECAT', icon: '⚙️', desc: 'Engineering', color: '#3B82F6' },
  { name: 'NUST NET', icon: '🔬', desc: 'Sciences', color: '#8B5CF6' },
  { name: 'SAT', icon: '📐', desc: 'International', color: '#F59E0B' },
]

export function EntryTestPanel() {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <ClipboardList className="w-4 h-4 text-[var(--royal)]" />
        <h2 className="text-base font-semibold text-foreground" style={{ fontFamily: 'var(--font-poppins)' }}>
          Entry Test Practice
        </h2>
      </div>

      {/* Test type selector */}
      <div className="grid grid-cols-2 gap-2">
        {testTypes.map((t) => (
          <button
            key={t.name}
            className="flex items-center gap-2 p-2.5 rounded-xl border border-border hover:border-[var(--royal)] hover:bg-muted transition-all duration-150 text-left group"
          >
            <span className="text-base">{t.icon}</span>
            <div>
              <p className="text-xs font-semibold text-foreground">{t.name}</p>
              <p className="text-[10px] text-muted-foreground">{t.desc}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Start test button */}
      <button className="w-full py-2.5 rounded-xl bg-[var(--royal)] text-white text-sm font-semibold hover:bg-[var(--royal)]/90 transition-colors flex items-center justify-center gap-2">
        <Play className="w-4 h-4" />
        Start Mock Test
      </button>

      {/* Recent scores */}
      <div>
        <div className="flex items-center gap-1.5 mb-3">
          <TrendingUp className="w-3.5 h-3.5 text-muted-foreground" />
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Recent Scores</p>
        </div>
        <div className="flex flex-col gap-2">
          {recentTests.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.06, duration: 0.3 }}
              className="flex items-center gap-3"
            >
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-foreground font-medium">{t.name}</span>
                  <span className="text-xs font-bold" style={{ color: t.color }}>{t.score}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${t.score}%` }}
                    transition={{ delay: 0.4 + i * 0.08, duration: 0.6, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: t.color }}
                  />
                </div>
                <p className="text-[10px] text-muted-foreground mt-0.5">{t.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-3 pt-2 border-t border-border">
        <div className="flex-1 text-center">
          <p className="text-lg font-bold text-foreground" style={{ fontFamily: 'var(--font-poppins)' }}>8</p>
          <p className="text-[10px] text-muted-foreground">Tests Done</p>
        </div>
        <div className="w-px h-8 bg-border" />
        <div className="flex-1 text-center">
          <p className="text-lg font-bold text-foreground" style={{ fontFamily: 'var(--font-poppins)' }}>81%</p>
          <p className="text-[10px] text-muted-foreground">Avg Score</p>
        </div>
        <div className="w-px h-8 bg-border" />
        <div className="flex-1 text-center">
          <Target className="w-4 h-4 text-[var(--gold)] mx-auto" />
          <p className="text-[10px] text-muted-foreground mt-0.5">Target 90%</p>
        </div>
      </div>
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Award, Clock, ChevronRight, AlertCircle } from 'lucide-react'

const scholarships = [
  { id: 1, name: 'HEC Need-Based Scholarship', org: 'Higher Education Commission', amount: 'PKR 120,000', deadline: '3 days', eligible: true, urgent: true },
  { id: 2, name: 'LUMS National Outreach Program', org: 'LUMS University', amount: 'Full Tuition', deadline: '12 days', eligible: true, urgent: false },
  { id: 3, name: 'Punjab Education Endowment Fund', org: 'Government of Punjab', amount: 'PKR 80,000', deadline: '21 days', eligible: true, urgent: false },
  { id: 4, name: 'NUST Merit Scholarship', org: 'NUST University', amount: '50% Tuition', deadline: '30 days', eligible: false, urgent: false },
]

export function ScholarshipPanel() {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-[var(--gold)]" />
          <h2 className="text-base font-semibold text-foreground" style={{ fontFamily: 'var(--font-poppins)' }}>
            Scholarship Opportunities
          </h2>
        </div>
        <a href="/dashboard/scholarships" className="text-xs text-[var(--royal)] dark:text-blue-400 hover:underline font-medium">
          View all
        </a>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="divide-y divide-border">
          {scholarships.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.35 }}
              className="flex items-center gap-4 px-4 py-3.5 hover:bg-muted/50 transition-colors cursor-pointer group"
            >
              {/* Icon */}
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${s.urgent ? 'bg-amber-100 dark:bg-amber-900/30' : 'bg-blue-50 dark:bg-blue-900/20'}`}>
                {s.urgent
                  ? <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  : <Award className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                }
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{s.name}</p>
                <p className="text-xs text-muted-foreground truncate">{s.org}</p>
              </div>

              {/* Amount */}
              <div className="text-right flex-shrink-0 hidden sm:block">
                <p className="text-xs font-bold text-[var(--gold)]">{s.amount}</p>
                <div className="flex items-center gap-1 mt-0.5 justify-end">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <p className={`text-[11px] font-medium ${s.urgent ? 'text-red-500' : 'text-muted-foreground'}`}>{s.deadline} left</p>
                </div>
              </div>

              {/* Eligibility */}
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${s.eligible ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-muted text-muted-foreground'}`}>
                {s.eligible ? 'Eligible' : 'Check'}
              </span>

              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

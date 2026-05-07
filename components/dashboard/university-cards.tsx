'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bookmark, MapPin, ExternalLink, Sparkles } from 'lucide-react'

const universities = [
  {
    id: 1,
    name: 'NUST',
    fullName: 'National University of Sciences & Technology',
    location: 'Islamabad',
    chance: 82,
    fee: 'PKR 180,000/yr',
    programs: ['CS', 'EE', 'Mech'],
    color: '#1E3A8A',
    tag: 'Best Match',
    saved: false,
  },
  {
    id: 2,
    name: 'LUMS',
    fullName: 'Lahore University of Management Sciences',
    location: 'Lahore',
    chance: 65,
    fee: 'PKR 580,000/yr',
    programs: ['CS', 'Business', 'Law'],
    color: '#059669',
    tag: 'Scholarship Available',
    saved: true,
  },
  {
    id: 3,
    name: 'FAST',
    fullName: 'FAST National University of Computer & Emerging Sciences',
    location: 'Lahore',
    chance: 88,
    fee: 'PKR 145,000/yr',
    programs: ['CS', 'AI', 'DS'],
    color: '#7C3AED',
    tag: 'High Chance',
    saved: false,
  },
  {
    id: 4,
    name: 'UET',
    fullName: 'University of Engineering & Technology',
    location: 'Lahore',
    chance: 71,
    fee: 'PKR 90,000/yr',
    programs: ['Civil', 'EE', 'Mech'],
    color: '#DC2626',
    tag: 'Affordable',
    saved: false,
  },
]

function ChanceRing({ value }: { value: number }) {
  const r = 18
  const circ = 2 * Math.PI * r
  const dash = (value / 100) * circ
  const color = value >= 75 ? '#10B981' : value >= 50 ? '#F59E0B' : '#EF4444'

  return (
    <div className="relative w-14 h-14 flex-shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r={r} fill="none" stroke="currentColor" className="text-muted" strokeWidth="3" />
        <motion.circle
          cx="22" cy="22" r={r}
          fill="none" stroke={color} strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - dash }}
          transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-foreground">
        {value}%
      </span>
    </div>
  )
}

export function UniversityCards() {
  const [saved, setSaved] = useState<Record<number, boolean>>(
    Object.fromEntries(universities.map((u) => [u.id, u.saved]))
  )

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[var(--gold)]" />
          <h2 className="text-base font-semibold text-foreground" style={{ fontFamily: 'var(--font-poppins)' }}>
            Recommended for You
          </h2>
        </div>
        <a href="/dashboard/universities" className="text-xs text-[var(--royal)] dark:text-blue-400 hover:underline font-medium">
          View all
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {universities.map((uni, i) => (
          <motion.div
            key={uni.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
            className="bg-card border border-border rounded-2xl p-4 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200 group"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                style={{ backgroundColor: uni.color }}
              >
                {uni.name.slice(0, 2)}
              </div>
              <button
                onClick={() => setSaved((s) => ({ ...s, [uni.id]: !s[uni.id] }))}
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-150 ${saved[uni.id] ? 'text-[var(--gold)] bg-amber-50 dark:bg-amber-900/20' : 'text-muted-foreground hover:text-[var(--gold)] hover:bg-amber-50 dark:hover:bg-amber-900/20'}`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={saved[uni.id] ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Info */}
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground leading-tight" style={{ fontFamily: 'var(--font-poppins)' }}>
                {uni.name}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">{uni.fullName}</p>
              <div className="flex items-center gap-1 mt-1.5">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                <span className="text-[11px] text-muted-foreground">{uni.location}</span>
              </div>
            </div>

            {/* Tag */}
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--royal)]/10 text-[var(--royal)] dark:bg-blue-900/30 dark:text-blue-300 self-start">
              {uni.tag}
            </span>

            {/* Bottom */}
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
              <div>
                <p className="text-[10px] text-muted-foreground">Annual Fee</p>
                <p className="text-xs font-semibold text-foreground">{uni.fee}</p>
              </div>
              <ChanceRing value={uni.chance} />
            </div>

            {/* Programs */}
            <div className="flex gap-1 flex-wrap">
              {uni.programs.map((p) => (
                <span key={p} className="text-[10px] px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground">
                  {p}
                </span>
              ))}
            </div>

            {/* Apply button */}
            <button className="w-full py-2 rounded-xl text-xs font-semibold bg-[var(--royal)] hover:bg-[var(--royal)]/90 text-white transition-colors duration-150 flex items-center justify-center gap-1.5">
              Apply Now <ExternalLink className="w-3 h-3" />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

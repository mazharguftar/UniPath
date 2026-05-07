'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calculator } from 'lucide-react'

function calcMerit(matric: number, inter: number, test: number) {
  return Math.round(matric * 0.1 + inter * 0.4 + test * 0.5)
}

function getLabel(score: number) {
  if (score >= 900) return { text: 'Excellent', color: '#10B981' }
  if (score >= 800) return { text: 'Very Good', color: '#3B82F6' }
  if (score >= 700) return { text: 'Good', color: '#F59E0B' }
  return { text: 'Needs Improvement', color: '#EF4444' }
}

export function MeritCalculator() {
  const [matric, setMatric] = useState('')
  const [inter, setInter] = useState('')
  const [test, setTest] = useState('')
  const [result, setResult] = useState<number | null>(null)

  const handleCalculate = () => {
    const m = parseFloat(matric)
    const i = parseFloat(inter)
    const t = parseFloat(test)
    if (m > 0 && i > 0 && t > 0) {
      setResult(calcMerit(m, i, t))
    }
  }

  const label = result !== null ? getLabel(result) : null

  return (
    <div className="bg-card border border-border rounded-2xl p-5 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Calculator className="w-4 h-4 text-[var(--gold)]" />
        <h2 className="text-base font-semibold text-foreground" style={{ fontFamily: 'var(--font-poppins)' }}>
          Merit Calculator
        </h2>
      </div>

      <div className="flex flex-col gap-3">
        {[
          { label: 'Matric Marks (out of 1100)', value: matric, set: setMatric, placeholder: 'e.g. 1020' },
          { label: 'Inter Marks (out of 1100)', value: inter, set: setInter, placeholder: 'e.g. 980' },
          { label: 'Entry Test Score (out of 1100)', value: test, set: setTest, placeholder: 'e.g. 900' },
        ].map(({ label, value, set, placeholder }) => (
          <div key={label}>
            <label className="text-xs text-muted-foreground mb-1 block">{label}</label>
            <input
              type="number"
              value={value}
              onChange={(e) => { set(e.target.value); setResult(null) }}
              placeholder={placeholder}
              className="w-full px-3 py-2 rounded-xl border border-border bg-muted text-foreground text-sm outline-none focus:border-[var(--royal)] focus:ring-2 focus:ring-[var(--royal)]/20 transition-all"
            />
          </div>
        ))}
      </div>

      <button
        onClick={handleCalculate}
        className="w-full py-2.5 rounded-xl bg-[var(--gold)] text-[var(--navy)] text-sm font-bold hover:bg-[var(--gold)]/90 transition-colors"
        style={{ fontFamily: 'var(--font-poppins)' }}
      >
        Calculate Merit
      </button>

      <AnimatePresence>
        {result !== null && label && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="rounded-xl border border-border bg-muted p-4 text-center"
          >
            <p className="text-xs text-muted-foreground mb-1">Estimated Merit Score</p>
            <p className="text-3xl font-bold" style={{ color: label.color, fontFamily: 'var(--font-poppins)' }}>
              {result}
            </p>
            <span
              className="inline-block mt-2 text-xs font-semibold px-3 py-1 rounded-full"
              style={{ backgroundColor: `${label.color}20`, color: label.color }}
            >
              {label.text}
            </span>
            <p className="text-xs text-muted-foreground mt-2">
              Based on 10% Matric + 40% Inter + 50% Entry Test
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, X, Send, Sparkles, RotateCcw } from 'lucide-react'

type Message = { role: 'user' | 'ai'; text: string; id: number }

const suggestions = [
  'Which universities match my profile?',
  'What scholarships am I eligible for?',
  'How do I improve my admission chances?',
  'Explain MDCAT preparation strategy',
]

const autoReplies: Record<string, string> = {
  university: 'Based on your merit score of 892, I recommend FAST (88% chance), NUST (82%), UET (71%), and LUMS (65%). Would you like detailed info on any of these?',
  scholarship: 'You are eligible for HEC Need-Based (closing in 3 days!), LUMS NOP (full tuition), and PEEF scholarships. I\'d suggest applying to HEC first due to the urgency.',
  admission: 'To improve your admission chances: 1) Score above 900 in entry test, 2) Complete your profile, 3) Apply to 5+ universities to maximize options.',
  mdcat: 'For MDCAT, focus on Biology (40% weightage), Chemistry (30%), Physics (20%), and English (10%). Practice 2 full mocks per week and review weak areas daily.',
  default: 'Great question! I\'m analyzing your profile to give you personalized guidance. Could you share more about which field of study you\'re interested in?',
}

function getReply(text: string): string {
  const t = text.toLowerCase()
  if (t.includes('universit')) return autoReplies.university
  if (t.includes('scholarship') || t.includes('fund')) return autoReplies.scholarship
  if (t.includes('admission') || t.includes('chance') || t.includes('improve')) return autoReplies.admission
  if (t.includes('mdcat') || t.includes('test') || t.includes('prepare')) return autoReplies.mdcat
  return autoReplies.default
}

let idCounter = 100

export function AIChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: 'Hello! I\'m your UniPath AI Assistant. I can help with university suggestions, scholarships, merit calculation, and entry test preparation. What would you like to know?', id: 1 },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMessage = (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = { role: 'user', text, id: ++idCounter }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      const reply: Message = { role: 'ai', text: getReply(text), id: ++idCounter }
      setMessages((m) => [...m, reply])
      setTyping(false)
    }, 1200)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input) }
  }

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl bg-[var(--navy)] shadow-xl flex items-center justify-center z-50 border border-white/10"
        aria-label="Open AI Assistant"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={open ? 'x' : 'bot'}
            initial={{ scale: 0.5, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.5, opacity: 0, rotate: 20 }}
            transition={{ duration: 0.2 }}
          >
            {open ? <X className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-[var(--gold)]" />}
          </motion.div>
        </AnimatePresence>
        {!open && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-[var(--gold)] rounded-full border-2 border-[var(--navy)]" />
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-80 sm:w-96 bg-card border border-border rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
            style={{ maxHeight: '520px' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 bg-[var(--navy)] flex-shrink-0">
              <div className="w-8 h-8 rounded-xl bg-[var(--gold)]/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[var(--gold)]" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white" style={{ fontFamily: 'var(--font-poppins)' }}>UniPath AI</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                  <span className="text-[10px] text-white/50">Always available</span>
                </div>
              </div>
              <button
                onClick={() => setMessages([{ role: 'ai', text: 'Chat cleared! How can I help you?', id: ++idCounter }])}
                className="text-white/40 hover:text-white/80 transition-colors"
                aria-label="Reset chat"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'ai' && (
                    <div className="w-6 h-6 rounded-lg bg-[var(--navy)] flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                      <Bot className="w-3.5 h-3.5 text-[var(--gold)]" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[var(--royal)] text-white rounded-br-sm'
                        : 'bg-muted text-foreground rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[var(--navy)] flex items-center justify-center flex-shrink-0">
                    <Bot className="w-3.5 h-3.5 text-[var(--gold)]" />
                  </div>
                  <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-2.5 flex items-center gap-1">
                    {[0, 0.15, 0.3].map((delay, i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 bg-muted-foreground rounded-full"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 0.7, delay }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Suggestions */}
            {messages.length <= 1 && (
              <div className="px-3 pb-2 flex flex-wrap gap-1.5 flex-shrink-0">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="text-[11px] px-2.5 py-1 rounded-full border border-border bg-muted hover:bg-[var(--royal)]/10 hover:border-[var(--royal)] text-muted-foreground hover:text-foreground transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="px-3 pb-3 flex-shrink-0">
              <div className="flex items-center gap-2 bg-muted border border-border rounded-xl px-3 py-2 focus-within:border-[var(--royal)] focus-within:ring-2 focus-within:ring-[var(--royal)]/20 transition-all">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Ask anything about admissions..."
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || typing}
                  className="w-7 h-7 rounded-lg bg-[var(--royal)] flex items-center justify-center text-white disabled:opacity-40 hover:bg-[var(--royal)]/90 transition-all flex-shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

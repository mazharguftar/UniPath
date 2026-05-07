"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { User, Bell, Shield, Palette, Save } from "lucide-react"

export default function SettingsPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [notifications, setNotifications] = useState(true)

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your account preferences</p>
      </div>

      {/* Profile Section */}
      <div className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-4">
        <div className="flex items-center gap-3 mb-2">
          <User className="w-5 h-5 text-[#F59E0B]" />
          <h2 className="font-semibold text-foreground">Profile</h2>
        </div>
        <div className="flex flex-col gap-3">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-[#F59E0B]/30 focus:border-[#F59E0B]"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-muted text-foreground text-sm outline-none focus:ring-2 focus:ring-[#F59E0B]/30 focus:border-[#F59E0B]"
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-4">
        <div className="flex items-center gap-3 mb-2">
          <Bell className="w-5 h-5 text-[#F59E0B]" />
          <h2 className="font-semibold text-foreground">Notifications</h2>
        </div>
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm text-foreground">Admission deadline reminders</span>
          <div
            onClick={() => setNotifications(!notifications)}
            className={`w-11 h-6 rounded-full transition-colors duration-200 flex items-center px-1 cursor-pointer ${notifications ? 'bg-[#F59E0B]' : 'bg-border'}`}
          >
            <motion.div
              animate={{ x: notifications ? 20 : 0 }}
              transition={{ duration: 0.2 }}
              className="w-4 h-4 bg-white rounded-full shadow"
            />
          </div>
        </label>
      </div>

      <motion.button
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F59E0B] text-[#0B1F3A] font-semibold text-sm w-fit hover:bg-[#D97706] transition-colors"
      >
        <Save className="w-4 h-4" />
        Save Changes
      </motion.button>
    </div>
  )
}

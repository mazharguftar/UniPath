"use client"

import { Bookmark, GraduationCap, Award } from "lucide-react"

export default function SavedPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Saved Items</h1>
        <p className="text-muted-foreground text-sm mt-1">Your bookmarked universities and scholarships</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border bg-card p-8 flex flex-col items-center gap-3 text-center">
          <GraduationCap className="w-10 h-10 text-muted-foreground" />
          <p className="font-medium text-foreground">No saved universities</p>
          <p className="text-muted-foreground text-sm">Bookmark universities from the University Finder</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-8 flex flex-col items-center gap-3 text-center">
          <Award className="w-10 h-10 text-muted-foreground" />
          <p className="font-medium text-foreground">No saved scholarships</p>
          <p className="text-muted-foreground text-sm">Bookmark scholarships from the Scholarship Hub</p>
        </div>
      </div>
    </div>
  )
}

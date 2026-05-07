'use client'

interface Props {
  tests?: string[]
  stream?: string
  profile?: Record<string, unknown>
}

export function PrepAiRecommendations({ tests = [], stream = '' }: Props) {
  return (
    <div className="rounded-2xl p-8 text-center" style={{ background: 'rgba(13,30,53,0.6)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <p className="text-white/50 text-sm">
        AiRecommendations — Coming soon!<br/>
        This section will be connected to your backend data.
      </p>
    </div>
  )
}

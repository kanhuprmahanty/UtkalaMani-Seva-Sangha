import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { CAMPAIGNS } from '../data/campaigns'
import { getEffectiveStatus, getProgress } from '../utils/campaign'

/**
 * Frontend-only campaign state.
 * - Starts from the demonstration data in data/campaigns.js
 * - `contribute()` simulates a verified donation IN MEMORY ONLY (demo purposes).
 * - Reaching the target automatically flips the campaign to "completed".
 * Replace the initial state with API data when a backend is added.
 */
const CampaignContext = createContext(null)

export function CampaignProvider({ children }) {
  const [raw, setRaw] = useState(() => CAMPAIGNS.map((c) => ({ ...c })))

  const campaigns = useMemo(
    () => raw.map((c) => ({ ...c, status: getEffectiveStatus(c), progress: getProgress(c.raised, c.target) })),
    [raw],
  )

  const contribute = useCallback((id, amount) => {
    const value = Number(amount)
    if (!id || !value || value <= 0) return
    setRaw((prev) =>
      prev.map((c) =>
        c.id === id && getEffectiveStatus(c) === 'active' ? { ...c, raised: Math.min(c.target, c.raised + value) } : c,
      ),
    )
  }, [])

  const getCampaign = useCallback((id) => campaigns.find((c) => c.id === id), [campaigns])

  const value = useMemo(() => ({ campaigns, contribute, getCampaign }), [campaigns, contribute, getCampaign])
  return <CampaignContext.Provider value={value}>{children}</CampaignContext.Provider>
}

export function useCampaigns() {
  const ctx = useContext(CampaignContext)
  if (!ctx) throw new Error('useCampaigns must be used inside <CampaignProvider>')
  return ctx
}

/** Dynamic percentage, capped at 100. */
export const getProgress = (raised, target) => {
  if (!target || target <= 0) return 0
  return Math.min(100, Math.floor((Number(raised) / Number(target)) * 100))
}

/**
 * Effective status: a campaign that reaches its target is completed
 * automatically in the frontend, which also removes its Donate button.
 */
export const getEffectiveStatus = (campaign) => {
  if (campaign.status === 'upcoming') return 'upcoming'
  if (campaign.status === 'completed' || campaign.raised >= campaign.target) return 'completed'
  return 'active'
}

export const matchesFilter = (campaign, filter) => {
  if (filter === 'all') return true
  if (filter === 'completed') return getEffectiveStatus(campaign) === 'completed'
  return campaign.category === filter
}

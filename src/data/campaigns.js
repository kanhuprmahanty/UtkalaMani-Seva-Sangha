/**
 * CENTRALISED SAMPLE CAMPAIGN DATA  (DEMONSTRATION ONLY)
 * --------------------------------------------------------------------------
 * All amounts below are DEMONSTRATION figures. They are not real donations.
 * Replace this file (or fetch the same shape from a backend later) with
 * verified campaign data.
 *
 * status: 'active' | 'upcoming' | 'completed'
 *   - A campaign whose `raised` reaches `target` is automatically treated as
 *     completed in the frontend (see utils/campaign.js -> getEffectiveStatus).
 *
 * Text (title / description / details) lives in translations: campaigns.<id>
 */
export const CAMPAIGNS = [
  { id: 'student-education', category: 'education', image: 'education', target: 100000, raised: 65000, status: 'active' },
  { id: 'nutritious-meals', category: 'food', image: 'food', target: 150000, raised: 90000, status: 'active' },
  { id: 'medical-treatment', category: 'healthcare', image: 'healthcare', target: 200000, raised: 48000, status: 'active' },
  // Almost at target on purpose: donate ₹500+ in the demo flow to see it auto-complete.
  { id: 'orphaned-children', category: 'child', image: 'child', target: 80000, raised: 79600, status: 'active' },
  { id: 'rural-women-skills', category: 'women', image: 'women', target: 120000, raised: 30000, status: 'active' },
  { id: 'support-elderly', category: 'elderly', image: 'elderly', target: 90000, raised: 0, status: 'upcoming' },
  { id: 'essential-food-supplies', category: 'food', image: 'foodDrive', target: 60000, raised: 60000, status: 'completed' },
  { id: 'educational-materials', category: 'education', image: 'education2', target: 50000, raised: 22500, status: 'active' },
]

export const CAMPAIGN_FILTERS = ['all', 'education', 'food', 'healthcare', 'women', 'child', 'elderly', 'completed']

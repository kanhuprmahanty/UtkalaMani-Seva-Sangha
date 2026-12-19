import { Baby, GraduationCap, HeartHandshake, Sprout, Stethoscope, Users, Utensils, HelpCircle } from 'lucide-react'

const ICONS = { Baby, GraduationCap, HeartHandshake, Sprout, Stethoscope, Users, Utensils }

/** Resolve an icon by its string name (used by data files). */
export default function Icon({ name, ...props }) {
  const Cmp = ICONS[name] || HelpCircle
  return <Cmp aria-hidden="true" {...props} />
}

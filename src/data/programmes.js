/**
 * Programme structure. All visible text lives in the translation files under
 * `programmes.<id>` (title, short, intro, items[], help).
 */
export const PROGRAMMES = [
  { id: 'education', path: '/our-work/education-support', icon: 'GraduationCap', image: 'education', gallery: ['education2', 'education3'], category: 'education', accent: 'navy' },
  { id: 'food', path: '/our-work/food-nutrition', icon: 'Utensils', image: 'food', gallery: ['food2', 'food3'], category: 'food', accent: 'forest' },
  { id: 'women', path: '/our-work/women-empowerment', icon: 'Sprout', image: 'women', gallery: ['women2', 'women3'], category: 'women', accent: 'saffron' },
  { id: 'child', path: '/our-work/child-welfare', icon: 'Baby', image: 'child', gallery: ['child2', 'child3'], category: 'child', accent: 'navy' },
  { id: 'elderly', path: '/our-work/elderly-care', icon: 'HeartHandshake', image: 'elderly', gallery: ['elderly2', 'elderly3'], category: 'elderly', accent: 'forest' },
  { id: 'healthcare', path: '/our-work/healthcare-support', icon: 'Stethoscope', image: 'healthcare', gallery: ['volunteers', 'community'], category: 'healthcare', accent: 'saffron' },
]

export const getProgramme = (id) => PROGRAMMES.find((p) => p.id === id)

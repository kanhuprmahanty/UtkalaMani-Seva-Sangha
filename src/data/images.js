/**
 * CENTRAL IMAGE REGISTRY
 * --------------------------------------------------------------------------
 * Every photograph used on the website is listed here. To replace a stock
 * photo with your own, either:
 *   1. put your file in src/assets/images/ and import it, e.g.
 *        import heroLocal from '../assets/images/hero.jpg'
 *        ...  hero: heroLocal,
 *   2. or simply change the URL below.
 * Alt text for every key lives in the translation files under `alt.<key>`.
 *
 * Initial photographs are royalty-free images from Pexels (https://www.pexels.com).
 * If a remote image cannot be loaded, <SmartImage /> shows a neutral placeholder.
 */

const pexels = (id, w = 1000) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

export const IMAGES = {
  hero: pexels(18012462, 1600),
  heroAlt: pexels(1895114, 1600),

  education: pexels(18012456),
  education2: pexels(18012463),
  education3: pexels(18012459),
  food: pexels(35247605),
  food2: pexels(5909876),
  food3: pexels(10689647),
  women: pexels(3869086),
  women2: pexels(35396160),
  women3: pexels(17890445),
  child: pexels(1895114),
  child2: pexels(39703478),
  child3: pexels(11531686),
  elderly: pexels(18786324),
  elderly2: pexels(9366083),
  elderly3: pexels(7551681),
  healthcare: pexels(5998455),
  volunteers: pexels(6646867),
  volunteers2: pexels(6646868),
  volunteers3: pexels(6646924),
  community: pexels(39037905),
  foodDrive: pexels(6995244),
}

/** Neutral inline placeholder (no network needed) used when a photo fails. */
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4EFF8"/><stop offset="1" stop-color="#F1F7FC"/></linearGradient></defs>
<rect width="800" height="600" fill="url(#g)"/>
<g fill="none" stroke="#174A70" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".35" transform="translate(300 200)">
<path d="M100 40v150M100 40c-30-24-70-24-100 0v140c30-24 70-24 100 0M100 40c30-24 70-24 100 0v140c-30-24-70-24-100 0"/></g>
</svg>`

export const FALLBACK_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`

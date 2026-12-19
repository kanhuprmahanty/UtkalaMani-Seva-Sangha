import en from './en'
import or from './or'

export const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'or', short: 'ଓଡ଼ିଆ', label: 'ଓଡ଼ିଆ' },
]

export const dictionaries = { en, or }
export const DEFAULT_LANGUAGE = 'en'
export const LANGUAGE_STORAGE_KEY = 'umss-lang'

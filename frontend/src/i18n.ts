export type LocaleKey = 'en' | 'fr'

export const dict: Record<LocaleKey, Record<string, string>> = {
  en: {
    home_cta: 'Get a Free Consultation',
    services: 'Services',
    portfolio: 'Portfolio',
    blog: 'Blog',
    about: 'About',
    contact: 'Contact',
    client: 'Client',
    admin: 'Admin',
    login: 'Login',
    logout: 'Logout',
    subscribe: 'Subscribe',
    email: 'Email',
  },
  fr: {
    home_cta: 'Obtenir une consultation gratuite',
    services: 'Services',
    portfolio: 'Portfolio',
    blog: 'Blog',
    about: 'À propos',
    contact: 'Contact',
    client: 'Client',
    admin: 'Admin',
    login: 'Connexion',
    logout: 'Déconnexion',
    subscribe: 'S’abonner',
    email: 'Email',
  },
}

export function getLocale(): LocaleKey {
  const saved = localStorage.getItem('locale') as LocaleKey | null
  return saved || 'en'
}

export function setLocale(loc: LocaleKey) {
  localStorage.setItem('locale', loc)
}

export function t(key: string, loc: LocaleKey = getLocale()) {
  return dict[loc][key] || key
}


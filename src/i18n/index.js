import fr from './fr.json'
import en from './en.json'
import tn from './tn.json'
import ar from './ar.json'

export const i18n = { fr, en, tn, ar, };

export const defaultLang = { name: 'Français', code: 'fr', direction: 'left' };

export const availableLangs = {
    fr: defaultLang,
    en: { name: 'English',  code: 'en', direction: 'left' },
    tn: { name: 'Tounsi',   code: 'tn', direction: 'left' },
    ar: { name: 'عربى',     code: 'ar', direction: 'right' },
};

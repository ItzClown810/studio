import { enUS } from './i18n/locales/en-US';
import { ptPT } from './i18n/locales/pt-PT';
import { ptBR } from './i18n/locales/pt-BR';
import { fr } from './i18n/locales/fr';
import { de } from './i18n/locales/de';

export type Locale = 'en-US' | 'pt-PT' | 'pt-BR' | 'fr' | 'de';

export type Translation = typeof enUS;

export const translations: Record<Locale, Translation> = {
  'en-US': enUS,
  'pt-PT': ptPT,
  'pt-BR': ptBR,
  'fr': fr,
  'de': de,
};

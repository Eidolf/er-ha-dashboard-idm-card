import * as de from './languages/de.json';
import * as en from './languages/en.json';

const languages: Record<string, any> = {
  de,
  en,
};

export function localize(string: string, search = '', replace = '', lang?: string): string {
  const defaultLang = 'de';
  const language = lang || localStorage.getItem('selectedLanguage') || defaultLang;

  let translated: string | undefined;

  try {
    translated = string.split('.').reduce((o, i) => o[i], languages[language]);
  } catch (e) {
    translated = undefined;
  }

  if (translated === undefined) {
    try {
      translated = string.split('.').reduce((o, i) => o[i], languages[defaultLang]);
    } catch (e) {
      translated = undefined;
    }
  }

  if (translated === undefined) {
    try {
      translated = string.split('.').reduce((o, i) => o[i], languages['en']);
    } catch (e) {
      translated = undefined;
    }
  }

  if (translated === undefined) return string;

  if (search !== '' && replace !== '') {
    translated = translated.replace(search, replace);
  }
  return translated;
}

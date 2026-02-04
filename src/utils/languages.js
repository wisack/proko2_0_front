import { getTranslation } from '../services/translation'

const translationStore = {
    en: {language: 'en'},
    fi: {language: 'fi'}
}

let translationPromise = null;

export const translator = (lang) => {
  return translationStore[lang];
};

export const translator2 = async (lang) => {
  if (!translationPromise) {
    translationPromise = getTranslation().then(returned => {
      if (returned) {
        for (const doc of returned) {
          translationStore[doc.language] = doc.translations;
        }
      }
      return translationStore;
    });
  }
  
  await translationPromise;
  return translator(lang);
};



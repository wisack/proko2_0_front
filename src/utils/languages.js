/*
Tätä tiedostoa käytetään PROKO-järjestelmän kielitiedostona.
Muutokset näkyvät heti järjestelmässä kunhan kehitystila on päällä (npm run dev). Kehitys -ja tuotantoympäristön käytön selitykset löytyvät dokumentaatiosta.
Kielitiedostossa on käännökset suomeksi ja englanniksi.
Käännökset ovat muokattavissa ilman sitä käyttävän koodin muokkaamista.
Käännöksillä on selittävät nimet mutta niiden käyttö järjestelmässä vaatii tarkkuutta sillä on vaikea tietää missä kaikkialla käännöksiä käytetään.
Huomioitavaa käytöstä:
    Kokonaan uusien käännösten lisääminen ei onnistu ilman käännöstä käyttävän koodin muokkaamista.
    Käännöksiä tulee aina olla 2kpl, suomeksi sekä englanniksi. 
    Käännöksiä ei ole suositeltavaa poistaa, sillä ne voivat olla käytössä jossain koodissa.
Suositeltavaa onkin tehdä vain pieniä muutoksia käännöksiin niin ohjelman logiikka säilyy ennallaan. Esimerkiksi yliopisto käännökseen voi tehdä muutoksen eri yliopiston nimeen.  
*************************************************************************************************************************************

*************************************************************************************************************************************
*/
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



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

export const translator = (lang) => {
  return translationStore[lang];
};

export const translator2 = async (lang) => {
  const returned = await getTranslation();
  for (const doc of returned) {
    if (doc.language === 'en') {
    translationStore['en'] = doc.translations
  } else {
    translationStore['fi'] = doc.translations;
  }
}
  return translator(lang);
};



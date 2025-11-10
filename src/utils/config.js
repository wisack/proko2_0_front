import storage from '../utils/storage'

/* 
------------------------------------------------------------------------------------------------------------------------------------------------------------------------
///Konfiguraatiotiedoston alku. Älä muokkaa ennen tulevia rivejä.
*   Tätä tiedostoa käytetään PROKO-järjestelmän konfigurointiin admin-paneelin lisäksi.
*   

*   Jokainen konfiguraatiomahdollisuus kommentoidaan erikseen ymmärrettävyyden vuoksi.
*   Esimerkiksi mainitsemalla mitä totuusarvo tosi tai epätosi (true,false) tekevät kyseisessä konfiguraatiossa.
*   Ideana tässä on se, että järjestelmää voitaisiin käyttää helposti ilman suoraa koodin muokkaamista. 
*   Selkeyden vuoksi konfiguraation kommenttikentässä mainitaan missä kooditiedostossa kyseinen konfiguraatio on käytössä.
***********************************************************************************************************************************************************************
*/

//Login ruudun ongelman ilmoitus.
//Arvo: teksti, joka näytetään login ruudussa virhetilanteiden varalta
//Sijainti: src/components/Login.jsx
//Huomioitavaa Login.jsx tiedostosta. Tiedosto käyttää /src/ juuressa olevaa logo.png tiedostoa yliopiston logon näyttämiseen. Tarvittaessa korvaa logo omalla logollasi. 
export const troubleshootingMessage =  `If you are having trouble while loggin in, please contact the person controlling the PROKO - application. (ASETA@oulu.fi).`;

//Ohjauskorttien palautekomponentin uudelleenohjausosoite.
//Arvo: osoite tuotannossa olevaan PROKO versioon.
//Sijainti: src/components/Palaute.jsx, PalauteEN.jsx
//Ohje: korvaa uudelleenohjaus osoite tarvittaessa omalla PROKO - järjestelmän osoitteella..
export const feedBackRedirect = `https://oulu.fi/fi`;

//Palautekomponentin epäasiallinen käytös.pdf näyttämiselle optio. Dokumentti kuuluu oulun yliopistolle.
//Arvo: true tai false. true näyttää linkin, false ei näytä linkkiä.
//Sijainti: src/components/Palaute.jsx
export const epaAsiallinenKaytos = true;

//Ohjauskortin tekstuaalinen palaute näkyvillä tuutoreille. 
//Arvo: true tai false. true näyttää tekstuaalisen palautteen, false ei näytä tekstuaalista palautetta. Hymynaamat ja palautteen määrä näytetään joka tapauksessa.
//sekä supertuutorit näkevät tekstuaalisen palautteen aina.
export const tekstuaalinenPalaute = true;




///Konfiguraatiotiedoston loppu. Älä muokkaa tämän jälkeen tulevia rivejä.
//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const auth = () => {
    const user = storage.loadUser()
    if (user && user.token) {
        return {
            headers: { Authorization: `bearer ${user.token}`, }
        }
    }
    return {
        headers: { Authorization: `bearer feikkipro` }
    }
}

export default {
    auth
}
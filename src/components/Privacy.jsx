import { Container, Table } from 'react-bootstrap'
import {translator} from '../utils/languages'
const trans = translator('fi')
const PrivacyPolicy = () => {

    return (
        <Container className="rootdiv supergroups-container">
            <h2>PROKO PIENRYHMÄOHJAUS-SOVELLUKSEN TIETOSUOJAKÄYTÄNTÖ</h2>
            Päivitetty 7.7.2021
            <Table style={{ backgroundColor: "rgba(242,242,242, 0.2)" }}>
                <tbody>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            Tässä tietosuojakäytännössä kerrotaan, miksi {trans['yliopisto']} käsittelee henkilötietojasi verkkoselaimen
                            kautta käytettävää PROKO – ohjaussovellusta tarjottaessa. Lue tämä tietosuojakäytäntö huolellisesti ennen
                            kuin aloitat sovelluksen käytön.
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            Tämän tietosuojakäytännön keskeisiä osa-alueita ovat muun muassa seuraavat:
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            <ul>
                                <li>Keräämämme henkilötiedot ja syyt henkilötietojen keräämiseen</li>
                                <li>Keräämiemme tietojen käyttö</li>
                                <li>Tietojen jakaminen</li>
                                <li>Tietojen säilytysaika</li>
                                <li>Omat oikeutesi sinua koskeviin tietoihin</li>
                            </ul>
                        </td>
                    </tr>
                    <tr>
                        <th colSpan="2" className="lisäaihe-td">1.  Rekisterinpitäjä</th>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            PROKO on Oulun yliopiston tieto- ja sähkötekniikan tiedekunnan käyttöön kehitetty sovellus, jonka
                            ideana on yhtenäistää ja suoraviivaistaa tiedekunnan pienryhmäohjausta digitalisoimalla ohjauksessa
                            käytettävät ohjauskortit ja raportointityökalut. Sovelluksen avulla käyttäjät voivat suorittaa
                            ohjauskertoja ja palauttaa niissä käytettyjä ohjauskortteja digitaalisessa muodossa. Tämän lisäksi
                            käyttäjät voivat seurata opiskelijoiden edistymistä pienryhmäohjauksessa.<br></br>
                            <br></br>
                            Sovelluksen hallinnan ja tarjoamisen edellyttämien henkilötietojen rekisterinpitäjä on Oulun yliopisto.
                            <br></br><br></br>
                            Rekisterinpitäjän yhteystiedot:
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td" style={{ paddingLeft: 60 }}>
                            Oulun yliopisto
                            <br></br><br></br>
                            Osoite: Pentti Kaiteran katu 1
                            <br></br><br></br>
                            90570 OULU
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            Oulun yliopiston tietosuojavastaavan yhteystiedot: dpo(at)oulu.fi
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            Oulun yliopiston tieto- ja sähkötekniikan tiedekunta (jäljempänä "me", "meitä" tai "meidän") käytännössä hallinnoi
                            ja käsittelee kaikki sovelluksessa käsitellyt henkilötiedot.
                        </td>
                    </tr>
                    <tr>
                        <th colSpan="2" className="lisäaihe-td">
                            2.  Henkilötietojen käsittely
                        </th>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            Tiedekunta kerää pienryhmäohjaajaksi suostuneiden opiskelijoiden henkilötiedot tiedekunnan
                            rekisteristä. Yleensä käsittelemämme henkilötiedot kerätään pienryhmäohjauksen rekrytoinnin
                            yhteydessä. Keräämämme henkilötietoja ovat seuraavat sovelluksen käyttöön liittyvät tiedot, jotka
                            saatetaan yhdistää sinuun.
                            <br></br><br></br>
                            -Nimi
                            <br></br><br></br>
                            -Tutkinto-ohjelma
                            <br></br><br></br>
                            -Käyttäjätunnus
                        </td>
                    </tr>
                    <tr>
                        <th colSpan="2" className="lisäaihe-td">
                            3.  Henkilötietojen käsittelyn tarkoitus ja oikeudelliset perusteet.
                        </th>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            Käsittelemme henkilötietoja seuraavissa tarkoituksissa:
                        </td>
                    </tr>
                    <tr>
                        <td className="lisäaihe-td">
                            1.
                        </td>
                        <td className="lisäaihe-td">
                            Sovelluksen tarjoaminen ja hallinta
                            <br></br><br></br>
                            Käsittelemme henkilötietoja pääasiassa siksi, että pystymme tarjoamaan ja hallitsemaan
                            sovellusta. Tietojenkäsittelyn oikeudellisena perusteena on se, että Oulun yliopisto
                            käsittelee henkilötietoja yliopistolaissa säädettyjen tehtäviensä toteuttamiseksi. Ohessa
                            lisää informaatiota: <a href="https://www.oulu.fi/yliopisto/tietosuojailmoitus">https://www.oulu.fi/yliopisto/tietosuojailmoitus</a>.
                            Käsittelemme vain tavoitteemme täyttämiseen tarvittavan määrän henkilötietoja.
                            Käsittelemämme henkilötiedot on luettu tämän käytännön luvussa 2.
                        </td>
                    </tr>
                    <tr>
                        <td className="lisäaihe-td">
                            2.
                        </td>
                        <td className="lisäaihe-td">
                            Varmistamme, että sovelluksen tietosuoja täyttää EU:n yleisen tietosuoja-asetuksen
                            (679/2016) (jäljempänä ”GDPR”) 32 artiklan vaatimukset. Kaikki tietokantaan
                            talletettavat tiedot säilyvät EU/ETA maissa.
                        </td>
                    </tr>
                    <tr>
                        <th colSpan="2">
                            4.  Henkilötietojen säilyttäminen
                        </th>
                    </tr>
                    <tr>
                        <td colSpan="2">
                            Sovellus käyttää tietokantana MongoDB Atlas pilvipalvelua tietojen turvalliseen säilömiseen.
                            <br></br><br></br>
                            Henkilötietojasi säilytetään vain niin kauan kuin luvussa 3 määriteltyjen tarkoitusten täyttäminen edellyttää. Pääperiaatteena on se, että
                            tietoja käsitellään niin kauan kuin pienryhmäohjausjakso ajallisesti vaatii.
                            <br></br><br></br>
                            Kun pienryhmäohjausjakso on saatu kaikkien ohjaajien osalta suoritettua, poistetaan kaikki
                            henkilötiedot tietokannasta.
                        </td>
                    </tr>
                    <tr>
                        <th colSpan="2" className="lisäaihe-td">
                            5.  Oikeutesi
                        </th>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td">
                            Sinulla on oikeus saada pääsy niihin sinua koskeviin henkilötietoihin, joita me käsittelemme. Voit
                            koska tahansa nähdä henkilötietosi ja muokata salasanaasi sovelluksen "Asetukset" sivulla. Tietyt tiedot ovat välttämättömiä
                            luvussa 3 määritettyjen tarkoitusten täyttämistä varten. Et voi muokata tai poistaa tällaisia
                            henkilötietoja. Voit pyytää oikaisua tietoihisi tutkinto-ohjelmasi pienryhmäohjauksen vastuuhenkilöltä, mikäli niissä ilmenee
                            virheitä tai tapahtuu muutoksia. Voit myös pyytää järjestelmässä käytettyjen henkilötietojesi käsittelyn rajoittamista.
                            <br></br><br></br>
                            Kohdassa 1. mainittu rekisterinpitäjä on velvollinen ilmoittamaan kaikista rekisteröityjen pyytämistä tietojen oikaisemisista ja
                            käsittelyn rajoittamisesta niille osapuolille, joille henkilötietoja on luovutettu.
                            <br></br><br></br>
                            Sinulla on oikeus tehdä henkilötietojesi käsittelystä valitus Tietosuojavaltuutetun toimistolle,
                            mikäli katsot että käsittelyssä on rikottu voimassa olevaa tietosuojalainsäädäntöä.
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2" className="lisäaihe-td" style={{ paddingLeft: 60 }}>
                            Tietosuojavaltuutetun toimisto<br></br>
                            Käyntiosoite: Ratapihantie 9, 6. krs, 00520 Helsinki <br></br>
                            Postiosoite: PL 800, 00521 Helsinki <br></br>
                            Vaihde: 029 56 66700<br></br>
                            Faksi: 029 56 66735 <br></br>
                            Sähköposti: tietosuoja@om.fi
                        </td>
                    </tr>
                </tbody>
            </Table>
        </Container>
    )
}

export default PrivacyPolicy
import { useState, useEffect } from 'react'
import { Nav, Navbar, NavItem, Button } from 'react-bootstrap'
import KonfigFunctionality from './KonfigFunctionality'
import KonfigTranslations from './KonfigTranslations'
import KonfigDegreeProgramme from './KonfigDegreeProgramme'
import KonfigKoulutukset from './KonfigKoulutukset'
import KonfigCards from './KonfigCards'
import KonfigLoginInfo from './KonfigLoginInfo'

const Konfiguraatio = ({user, trans, textFieldSizes }) => {
    const [functionalityPage, setFunctionalityPage] = useState(true);
    const [translationEditorPage, setTranslationEditorPage] = useState(false);
    const [tutkintoPage, setTutkintoPage] = useState(false);
    const [koulutuksetPage, setKoulutuksetPage] = useState(false);
    const [cardsPage, setCardsPage] = useState(false);
    const [loginInfoPage, setLoginInfoPage] = useState(false);

    const selectedPage = (page) => {
        setFunctionalityPage(page === 'functionalityPage');
        setTranslationEditorPage(page === 'translationEditorPage');
        setTutkintoPage(page === 'tutkintoPage');
        setKoulutuksetPage(page === 'koulutuksetPage');
        setCardsPage(page === 'cardsPage');
        setLoginInfoPage(page === 'loginInfoPage');
    }

    const renderPage = () => {
        if (functionalityPage) {
            return <KonfigFunctionality/>;
        } else if (translationEditorPage) {
            return <KonfigTranslations user={user} trans={trans}/>;
        } else if (tutkintoPage) {
            return <KonfigDegreeProgramme/>; 
        } else if (koulutuksetPage) {
            return <KonfigKoulutukset/>;
        } else if (cardsPage) {
            return <KonfigCards trans={trans} textFieldSizes={textFieldSizes}/>;
        } else if (loginInfoPage) {
            return <KonfigLoginInfo/>;
        }
    }
    return (
        <div className="collisionContainer">
        <h1>Konfiguraatio</h1>
        <p>Tällä sivulla muokataan järjestelmän toimintaa sisällyttämällä tai poistamalla toiminnallisuuksia. Esimerkiksi voidaan valita sisällytetäänkö laskutustiedot kokonaisuudessaan, vai pelkästään tuutoriohjauksen osalta. Tuutoroinnin koulutusten ja suunnitelmien sivu ja siten koulutus ja suunnitelma -palkkioiden laskutus voidaan jättää pois. Tutkinto-ohjelmia lisätään tutkinto-ohjelmat välilehdellä. Käännöslistan sisältöä ja kirjautumisikkunan tietoja voidaan myös muokata tarpeisiin sopivaksi.</p>
        <Navbar expand="lg" className="flex-column align-items-stretch mt-3">
            <Nav className="flex-column w-100">
            <NavItem className="mb-2">
                <Button
                size="lg"
                className="w-100"
                variant={functionalityPage ? 'success' : 'primary'}
                onClick={() => selectedPage('functionalityPage')}
                >
                Toiminnallisuudet
                </Button>
            </NavItem>
            <NavItem className="mb-2">
                <Button
                size="lg"
                className="w-100"
                variant={translationEditorPage ? 'success' : 'primary'}
                onClick={() => selectedPage('translationEditorPage')}
                >
                Käännösten muokkaus
                </Button>
            </NavItem>
            <NavItem className="mb-2">
                <Button
                size="lg"
                className="w-100"
                variant={tutkintoPage ? 'success' : 'primary'}
                onClick={() => selectedPage('tutkintoPage')}
                >
                Tutkinto-ohjelmat
                </Button>
            </NavItem>
            <NavItem className="mb-2">
                <Button
                size="lg"
                className="w-100"
                variant={koulutuksetPage ? 'success' : 'primary'}
                onClick={() => selectedPage('koulutuksetPage')}
                >
                Koulutukset ja suunnitelmat
                </Button>
            </NavItem>
            <NavItem className="mb-2">
                <Button
                size="lg"
                className="w-100"
                variant={cardsPage ? 'success' : 'primary'}
                onClick={() => selectedPage('cardsPage')}
                >
                Oletusohjauskortit
                </Button>
            </NavItem>
            <NavItem className="mb-2">
                <Button
                size="lg"
                className="w-100"
                variant={loginInfoPage ? 'success' : 'primary'}
                onClick={() => selectedPage('loginInfoPage')}
                >
                Kirjautumisikkunan tiedot
                </Button>
            </NavItem>
            </Nav>
      </Navbar>
        {renderPage()}
        </div>
        
    )
}

export default Konfiguraatio

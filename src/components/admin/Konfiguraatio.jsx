import { useState, useEffect } from 'react'
import { Nav, Navbar, NavItem, Button } from 'react-bootstrap'
import KonfigFunctionality from './KonfigFunctionality'
import KonfigTranslations from './KonfigTranslations'
import KonfigDegreeProgramme from './KonfigDegreeProgramme'
import KonfigKoulutukset from './KonfigKoulutukset'
import { set } from 'date-fns'

const Konfiguraatio = ({user, trans }) => {
    const [functionalityPage, setFunctionalityPage] = useState(true);
    const [translationEditorPage, setTranslationEditorPage] = useState(false);
    const [tutkintoPage, setTutkintoPage] = useState(false);
    const [koulutuksetPage, setKoulutuksetPage] = useState(false);

    const selectedPage = (page) => {
        if (page === 'functionalityPage') {
            setFunctionalityPage(true);
            setTranslationEditorPage(false);
            setTutkintoPage(false);
            setKoulutuksetPage(false);
        } else if (page === 'translationEditorPage') {
            setFunctionalityPage(false);
            setTranslationEditorPage(true);
            setTutkintoPage(false);
            setKoulutuksetPage(false);
        } else if (page === 'tutkintoPage') {
            setFunctionalityPage(false);
            setTranslationEditorPage(false);
            setTutkintoPage(true);
            setKoulutuksetPage(false);
        }
        else if (page === 'koulutuksetPage') {
            setFunctionalityPage(false);
            setTranslationEditorPage(false);
            setTutkintoPage(false);
            setKoulutuksetPage(true);
        }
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
        }
    }
       return (
        <div className="collisionContainer">
        <h1>Konfiguraatio</h1>
        <p>Tällä sivulla muokataan järjestelmän toimintaa sisällyttämällä tai poistamalla toiminnallisuuksia. Esimerkiksi voidaan valita sisällytetäänkö laskutustiedot kokonaisuudessaan, vai pelkästään tuutoriohjauksen osalta. Tuutoroinnin koulutusten ja suunnitelmien sivu ja siten koulutus ja suunnitelma -palkkioiden laskutus voidaan jättää pois. Tutkinto-ohjelmia lisätään tutkinto-ohjelmat välilehdellä.  Käännöslistan sisältöä voidaan myös muokata tarpeisiin sopivaksi.</p>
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
            </Nav>
      </Navbar>
        {renderPage()}
        </div>
        
       )
}

export default Konfiguraatio

/*
            
          
            <div className="configOptions">
            <h2>Koulutukset ja suunnitelmat</h2>

            <select className="form-select" value={planOption} onChange={(e) => setPlanOption(e.target.value)}>
                <option value="">Poista koulutukset ja suunnitelmat käytöstä</option>
                <option value="sisällytys">Käytä vain koulutustietoa</option>
                <option value="laskutus">Käytä vain suunnitelmatietoa (poista koulutukset)</option>
            </select>
        </div>
        
        */
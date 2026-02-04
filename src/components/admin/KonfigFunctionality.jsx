import {useState, useEffect} from 'react';
import { Button, ButtonGroup } from 'react-bootstrap';
import {setSuunnitelmatToggle, getSuunnitelmatToggle} from '../../services/plans';

const KonfigFunctionality = ({}) => {
    const [billingOption, setBillingOption] = useState('');
    const [planOption, setPlanOption] = useState('');
    const [langSelection, setLangSelection] = useState("fi");
    const languageTarget = langSelection === "fi" ? "pro" : "kummi";

    useEffect(() => {
    const fetchToggle = async () => {
        try {
        const toggle = await getSuunnitelmatToggle(languageTarget);
        setPlanOption(toggle ? "ok" : "ei");
        } catch (error) {
        console.error("Error fetching toggle:", error);
        }
    };

    fetchToggle();
    }, [langSelection, languageTarget]);

    const handleSave = async () => {
        
        let toggled;
        if (planOption === 'ok') {
            toggled = true;
        } else {
            toggled = false;
        }
            
        try {
            await setSuunnitelmatToggle(toggled, languageTarget);
            alert('Tallennettu onnistuneesti');
        } catch (error) {
            alert("Virhe tallennettaessa: " + error.message);
        }
    };

    return (
        <div className="collisionContainer">
            <div className="d-flex justify-content-center mt-3">
              <ButtonGroup>
                <Button
                  variant={langSelection === "en" ? "primary" : "outline-primary"}
                  onClick={() => setLangSelection("en")}
                >
                  English
                </Button>
                <Button
                  variant={langSelection === "fi" ? "primary" : "outline-primary"}
                  onClick={() => setLangSelection("fi")}
                >
                  Suomi
                </Button>
              </ButtonGroup>
            </div> 

            <div className="configOptions">
              
                <h2>Koulutukset ja suunnitelmat</h2>
                <div className="configRow">
                    <select
                        className="form-select"
                        value={planOption}
                        onChange={(e) => setPlanOption(e.target.value)}
                    >
                        <option value="ok">Käytä koulutukset ja suunnitelmat -sivua</option>
                        <option value="ei">Poista koulutukset ja suunnitelmat -sivu käytöstä</option>
                    </select>
                    <div className="imageSection">
                        <img
                            src="/koulutussivu.png"
                            alt="Koulutukset-sivu"
                            className="config-Image"
                        />
                        <p className="config-text">
                            <b> Tämän sivun käytöstä poistaminen tarkoittaa, ettei tuutoreille näytetä sivua missä merkataan käydyt tuutorointikoulutukset sekä suunnitelmapäiväkirja. Eli Koulutukset ja suunnitelmat -välilehdellä merkattuja koulutuksia ei käytetä, eikä myöskään kyseiselle sivulle kirjoitettua ohjetekstiä näytetä.
                                Lisäksi tämän sivun käytöstä poistaminen poistaa näiden tietojen näyttämisen Yhteenveto-sivulla ja PDF-raportissa.</b>
                        </p>
                    </div>
                </div>
                <Button onClick={handleSave}>Tallenna valinnat</Button>
            </div>
            
        </div>
        
    );
};

export default KonfigFunctionality;

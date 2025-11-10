import {useState} from 'react';
import { Button, ButtonGroup } from 'react-bootstrap';
import {setSuunnitelmatToggle} from '../../services/plans';
const KonfigFunctionality = ({}) => {
    const [billingOption, setBillingOption] = useState('');
    const [planOption, setPlanOption] = useState('ok');
    const [langSelection, setLangSelection] = useState("pro");

    const handleToggleChange = async () => {
        let toggled;
        if (planOption === 'ok') {
            toggled = true;
        } else {
            toggled = false;
        }
        try {
            await setSuunnitelmatToggle(toggled, langSelection);
        } catch (error) {
            console.error("Error updating toggle:", error);
        }
    };

    return (
        <div className="collisionContainer">

            <div className="d-flex justify-content-center mt-3">
            <ButtonGroup>
            <Button
                variant={langSelection === "en" ? "primary" : "outline-primary"}
                onClick={() => setLangSelection("kummi")}
            >
                English
            </Button>
            <Button
                variant={langSelection === "fi" ? "primary" : "outline-primary"}
                onClick={() => setLangSelection("pro")}
            >
                Suomi
            </Button>
            </ButtonGroup>
        </div> 
            <div className="configOptions">
                <h2>Laskutus/Sisällytys</h2>
                <div className="configRow">
                    <select
                        className="form-select"
                        value={billingOption}
                        onChange={(e) => setBillingOption(e.target.value)}
                    >
                        <option value="ei">Poista laskutustiedot käytöstä</option>
                        <option value="sisallytys">Käytä laskutusta ja sisällytystä</option>
                        <option value="laskutus">Käytä vain laskutustietoa (poista sisällytys)</option>
                    </select>
                    <div></div>
                    
                    <div className="imageSection">
                        <img
                            src="/billing_inclusion_en.png"
                            alt="Laskutus ja sisällytys"
                            className="config-Image"
                        />
                        <p className="config-text">
                            <b>Bold</b>. Simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...
                        </p>
                    </div>
                </div>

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
                            src="/billing_inclusion_en.png"
                            alt="Laskutus ja sisällytys"
                            className="config-Image"
                        />
                        <p className="config-text">
                            <b>Bold</b>. Simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...
                        </p>
                    </div>
                </div>
                <Button onClick={handleToggleChange}>Tallenna valinnat</Button>
            </div>
            
        </div>
        
    );
};

export default KonfigFunctionality;

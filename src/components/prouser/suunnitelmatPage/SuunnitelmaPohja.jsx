import React, {useState, useEffect, useRef } from 'react'
import { Table, Row, Col, Button, Popover, OverlayTrigger } from 'react-bootstrap'
import { IoMdInformationCircleOutline } from "react-icons/io"
import KoulutusKerta from './KoulutusKerta'
import SuunnitelmaKerta from './SuunnitelmaKerta'
import { v4 as uuidv4 } from 'uuid'
import {refresh} from '../../../services/user'
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.bubble.css';
import Quill from 'quill';
import { getFullText, getKoulutukset, getTuntiRajat } from '../../../services/plans';
const Delta = Quill.import('delta');

const SuunnitelmaPohja = ({ trans, user }) => {
    const [renderUser, setRenderUser] = useState(null)
    const [renderTutkinto, setRenderTutkinto] = useState(null)
    const [infoText, setInfoText] = useState('');
    const [koulutukset, setKoulutukset] = useState([])
    const [trainingDuration, setTrainingDuration] = useState('')
    const [diary, setDiary] = useState('');
    const [diaryDuration, setDiaryDuration] = useState('');
    const [tunnit, setTunnit] = useState([])
    const [maxSuunnitelmaHours, setMaxSuunnitelmaHours] = useState(0);
    const [maxKoulutusHours, setMaxKoulutusHours] = useState(0);
    const punaviher = localStorage.getItem('colorscheme') === 'punaviher' ? true : false
    const quillRef = useRef(null);

    const refreshData = async () => {
        try {
            const tulos = await refresh()
            const totalLaskutus = (tulos.koulutukset || []).reduce((sum, item) => sum + (item.actualizedBilling || 0), 0);
            const hours = Number((totalLaskutus / 60).toFixed(2));
            setTrainingDuration(hours)
            setTunnit(tulos.koulutukset || [])
            setDiary(tulos.suunnitelma || '')
            setDiaryDuration(tulos.planning || 0)
        } catch (error) {
            console.error("Error refreshing user data:", error)
        }
    }

    useEffect (() => {
        refreshData() 
    }, [])

    useEffect(() => {
                const fetchSavedText = async () => {
              try {
                const data = await getFullText(user.language);
                if (data) {
                  setInfoText(data);
                } else {
                    const placeholder = new Delta().insert('Tekstiä ei ole laitettu hallintapaneelista...\n');
                    setInfoText(placeholder);
                }
            } catch (error) {
                console.error('Failed to load saved text:', error);
            }
            try {
                let selectLanguage;
                if (user.science === "International students" || user.intScience) {
                    selectLanguage = 'en';
                } else {
                    selectLanguage = 'fi';
                }
                const koulutuksetData = await getKoulutukset(selectLanguage);
                if (koulutuksetData) {
                    setKoulutukset(koulutuksetData);
                }
            } catch (error) {
                console.error('Failed to load koulutukset:', error);
            }
        };
        fetchSavedText();
    }, [user]);

    useEffect(() => {
        const editor = quillRef.current?.getEditor();
        if (!editor) return;
        editor.root.style.fontFamily = '"Open Sans", sans-serif';
        editor.root.style.fontSize = '16px';
        editor.root.style.lineHeight = '1.6';
    }, []);
    
    useEffect(() => {
        if (user) {
            setRenderUser(user.name)
            setRenderTutkinto(user.science!=="International students" ? user.science : user.intScience)            
        }
    }, []);

    useEffect(() => {
        const getHoursLimits = async () => {
            try {
                let selectLanguage;
                if (user.science === "International students" || user.intScience) {
                    selectLanguage = 'en';
                } else {
                    selectLanguage = 'fi';
                }
                const limits = await getTuntiRajat(selectLanguage);
                setMaxKoulutusHours(limits.koulutusRaja);
                setMaxSuunnitelmaHours(limits.suunnitelmaRaja);
            } catch (error) {
                console.error('Error fetching hour limits:', error);
            }
        };
        getHoursLimits();
    }, []);

    const popover = (
        <Popover id="popover-basic">
            <Popover.Content>
                {trans['SuunnitelmaPohjaInfo']}
            </Popover.Content>
        </Popover>
    );

    return (
        <div>
            <div className="studentsBackground" style={{ border: "1px solid rgb(220,220,220)" }}>
                <Row>
                    <Col className="displayinline" style={{ marginTop: "23px", marginLeft: "23px" }}>
                        <h2 className="kirjauspohja-h2">{trans['SuunnitelmatOtsikko']} {new Date().getFullYear()}
                            <OverlayTrigger trigger="click" placement="bottom" overlay={popover} rootClose>
                                <Button className="btn-circle" style={{ marginLeft: 10 }} variant="info">< IoMdInformationCircleOutline /></Button>
                            </OverlayTrigger>
                        </h2>
                    </Col>
                </Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col>{trans['Tiedekunta']}: {trans['tiedekuntaTietoSahko']}</Col>
                    <Col>{trans['tutkintoOhjelma']}: {renderTutkinto}</Col>
                </Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col>{trans['ohjaajannimi']}: {renderUser}</Col>
                    <Col><u>{trans['KestoKoulutus']} {maxKoulutusHours} {" "} h</u></Col>
                </Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col>
                    </Col>
                    <Col><u>{trans['KestoSuunnittelu']} {" "} {maxSuunnitelmaHours}{" "} h</u></Col>
                </Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col></Col>
                    <Col> {trans['ToteutuneetKoulutukset']} {trainingDuration} {" "} h</Col>
                </Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col></Col>
                    <Col> {trans['ToteutuneetSuunnitelmat']} {(diaryDuration / 60).toFixed(2)} {" "}h</Col>
                </Row> 
                <Row>ㅤ</Row>
                    <div style={{ marginLeft: "25px", marginRight: "10px" }}>
                        <ReactQuill
                        ref={quillRef}
                        value={infoText}
                        readOnly={true}
                        theme="bubble"
                        modules={{ toolbar: false }}
                    />
                    </div>
                <Table responsive borderless className="studentsBackground">
                    <tbody>
                        {koulutukset.map((koulutus,index) => (
                            <tr key={`koulutus~${index}`}>
                                <td style={{ padding: "0 12px" }}>
                                    <KoulutusKerta 
                                        user={user} 
                                        indeksi={index} 
                                        tunnit={tunnit} 
                                        key={koulutus._id || `koulutus~${index}`} 
                                        kerta={koulutus} 
                                        trans={trans} 
                                        refreshData={refreshData}
                                    />
                                </td>
                            </tr>
                        )
                        )}
                    </tbody>
                </Table>
                <Row>{" "}</Row>
                <b style={{marginLeft: "13px"}}>{trans['SuunnitelmaPaivakirja']}</b>
                    <SuunnitelmaKerta diary={diary} setDiary={setDiary} diaryDuration={diaryDuration} setDiaryDuration={setDiaryDuration}  key={uuidv4} trans={trans}/>

            </div>
        </div>
    )
}
export default SuunnitelmaPohja

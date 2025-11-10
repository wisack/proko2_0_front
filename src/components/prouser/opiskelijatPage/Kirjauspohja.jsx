import React, {useState, useEffect } from 'react'
import { Table, Row, Col, Button, Popover, OverlayTrigger } from 'react-bootstrap'
import { IoMdInformationCircleOutline } from "react-icons/io"
import KirjauspohjaKerta from './KirjauspohjaKerta'
import { pdf } from "@react-pdf/renderer";
import { parseISO, set } from 'date-fns'
import { laskeKertyma, translateWord, laskeSisallytysKertyma} from '../../../utils/functions'
import DatesnTimesPdf from './DatesnTimesPdf'
import { saveAs } from 'file-saver'
import { v4 as uuidv4 } from 'uuid'
import {refresh} from '../../../services/user'
import KirjauspohjaSuunnitelmat from './KirjauspohjaSuunnitelmat';
import KirjauspohjaKoulutukset from './KirjauspohjaKoulutukset';
import { getSuunnitelmatToggle, getKoulutukset, getTuntiRajat } from '../../../services/plans';
const Kirjauspohja = ({ occasions, trans, students, user }) => {
    const [renderUser, setRenderUser] = useState(null)
    const [renderTutkinto, setRenderTutkinto] = useState(null)
    const [suunnitelmaDuration, setSuunnitelmaDuration] = useState("")
    const [koulutusDuration, setKoulutusDuration] = useState("")
    const [suunnitelma, setSuunnitelma] = useState("");
    const punaviher = localStorage.getItem('colorscheme') === 'punaviher' ? true : false
    const [koulutukset, setKoulutukset] = useState([]);

    //const [toteutuneetKoulutukset, setToteutuneetKoulutukset] = useState([])
    const [mainPage, setMainPage] = useState(true);
    const [suunnitelmatPage, setSuunnitelmatPage] = useState(false);
    const [koulutuksetPage, setKoulutuksetPage] = useState(false);
    const [koulutuksetToggle, setKoulutuksetToggle] = useState(false)

    const [maxKoulutusHours, setMaxKoulutusHours] = useState(0);
    const [maxSuunnitelmaHours, setMaxSuunnitelmaHours] = useState(0); 
    const [maxTuutorointiHours, setMaxTuutorointiHours] = useState(0);

    useEffect(() => {
        const fetchToggle = async () => {
            try {
                const toggle = await getSuunnitelmatToggle(user.role)
                setKoulutuksetToggle(toggle.suunnitelmatToggle)
            } catch (error) {
                console.error('Error fetching suunnitelmat toggle:', error)
            }
        }
        fetchToggle()
    }, [])


    useEffect(() => {
            const fetchSavedText = async () => {
            try {
                let selectLanguage;
                if (user.science === "International students" || user.intScience) {
                    selectLanguage = 'en';
                } else {
                    selectLanguage = 'fi';
                }
            } catch (error) {
                console.error('Failed to load koulutukset:', error);
            }
        };
        fetchSavedText();
    }, [user]);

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
                setMaxTuutorointiHours(limits.tuutorointiRaja);
            } catch (error) {
                console.error('Error fetching hour limits:', error);
            }
        };
        getHoursLimits();
    }, []);

    useEffect(() => {
        const getInfo = async () => {
            const tulos = await refresh() 
            if (tulos.role === 'superpro') {
                const totalLaskutus = user.koulutukset.reduce((sum, item) => sum + (item.actualizedBilling), 0);
                const hours = Number((totalLaskutus / 60).toFixed(2));
                setKoulutusDuration(hours)
                setKoulutukset(user.koulutukset)
                setSuunnitelma(user.suunnitelma)
                setSuunnitelmaDuration(user.planning)
            } else {
                setSuunnitelmaDuration(tulos.planning)
                setSuunnitelma(tulos.suunnitelma)
                setKoulutukset(tulos.koulutukset)
                const totalLaskutus = tulos.koulutukset.reduce((sum, item) => sum + (item.actualizedBilling), 0);
                const hours = Number((totalLaskutus / 60).toFixed(2));
                setKoulutusDuration(hours)
                }
         }
        //if (user) {
            setRenderUser(user.name)
            setRenderTutkinto(user.role==="kummi" ? user.intScience : user.science)
            //if (user.role === 'pro') 
            getInfo()
        //}
    },[user, trans])//kayttaja.name, kayttaja.science, kayttaja.special, trans])

    const popover = (
        <Popover id="popover-basic">
            <Popover.Content>
                {trans['kirjauspohjaInfo']}
            </Popover.Content>
        </Popover>
    );

    const generatePDF = async () => {
        const aiheet = occasions.sort(function (o1, o2) { return (parseISO(o1.date) - parseISO(o2.date)) }).filter(e => e.suoritettu)
        const blob = await pdf((
            <DatesnTimesPdf
            occasions={aiheet} trans={trans} user={renderUser} students={students} tutkinto={renderTutkinto} koulutusDuration={koulutusDuration}
            suunnitelmaDuration={suunnitelmaDuration} suunnitelma={suunnitelma} role={user.role} toteutuneetKoulutukset={koulutukset} maxKoulutusHours={maxKoulutusHours}
            maxSuunnitelmaHours={maxSuunnitelmaHours} maxTuutorointiHours={maxTuutorointiHours} koulutuksetToggle={koulutuksetToggle}
            />
        )).toBlob();
        saveAs(blob, `Report ${renderUser}.pdf`);     
    }

    const suunnitelmatButton = () => {
        setSuunnitelmatPage(true)
        setMainPage(false)
        setKoulutuksetPage(false)
    }

    const koulutuksetButton = () => {
        setKoulutuksetPage(true)
        setMainPage(false)
        setSuunnitelmatPage(false)
    }

    const ohjausKerratPageButton = () => {
        setMainPage(true)
        setSuunnitelmatPage(false)
        setKoulutuksetPage(false)
    }

    return (
        <div>
            <div className="studentsBackground" style={{ border: "1px solid rgb(220,220,220)" }}>
                <Row>
                    <Col className="displayinline" style={{ marginTop: "23px", marginLeft: "23px" }}>
                        <h2 className="kirjauspohja-h2">{trans['kirjauspohjaOtsikko']} {new Date().getFullYear()}
                            <OverlayTrigger trigger="click" placement="bottom" overlay={popover} rootClose>
                                <Button className="btn-circle" style={{ marginLeft: 10 }} variant="info">< IoMdInformationCircleOutline /></Button>
                            </OverlayTrigger>
                            <Button type="button" variant={punaviher ? "primary" : "success"} onClick={generatePDF}>{trans['PDF']}</Button>
                        </h2>
                    </Col>
                </Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col>{trans['Tiedekunta']}: {trans['tiedekuntaTietoSahko']}</Col>
                    <Col>{trans['tutkintoOhjelma']}: {renderTutkinto}</Col>
                </Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col>{trans['ohjaajannimi']}: {renderUser}</Col>
                    <Col>{trans['Tuutoroinnit']}: {laskeKertyma(occasions)}{" "} h</Col>
                    

                </Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col>
                        
                    </Col>
                    <Col>{trans['kestoSisallytysOhjauskerrat']}: {laskeSisallytysKertyma(occasions)}{" "}h</Col>
                </Row>

                {koulutuksetToggle === true  && (
                    <>
                    <Row style={{ marginLeft: "10px" }}>
                    <Col></Col>
                    <Col>{trans['ToteutuneetKoulutukset']} {koulutusDuration ? koulutusDuration : 0} {" "}h</Col>
                </Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col></Col>
                    <Col>{trans['ToteutuneetSuunnitelmat']} {(suunnitelmaDuration / 60).toFixed(2)} {" "}h</Col>
                </Row>
                </>
                )}
                {koulutuksetToggle === true  && (
                <>
                <Row>ㅤ</Row><Row>ㅤ</Row><Row>ㅤ</Row>
                <Col className="displayinline" style={{ marginTop: "23px"}}>
                    {mainPage ? '' : <Button type="button" variant={punaviher ? "primary" : "success"} onClick={ohjausKerratPageButton} >{trans['Ohjauskerrat']}</Button> }
                    {koulutukset && koulutuksetPage ? '' : <Button type="button" variant={punaviher ? "primary" : "info"} style={{marginLeft: "10px"}} onClick={koulutuksetButton}>{trans['Koulutukset']}</Button> }
                    {suunnitelmatPage ? '' : <Button type="button" variant={punaviher ? "primary" : "dark"} style={{marginLeft: "10px"}} onClick={suunnitelmatButton}>{trans['Suunnitelmat']}</Button> }
                </Col>
                </>
                )}
                {mainPage && (
                    <>
                <Row>ㅤ</Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col><b>{trans['korttiTiedot']}:</b></Col>
                    
                </Row>
                <Table responsive borderless className="studentsBackground">
                    <tbody>
                        {occasions?.sort(function (o1, o2) { return (parseISO(o1.date) - parseISO(o2.date)) }).filter(e => e.suoritettu).map((twoOccasions, index) => (
                            <tr key={`kirjauspohja~${index}`}>
                                <td style={{ padding: "0 12px" }}>
                                    <KirjauspohjaKerta key={uuidv4()} kerta={twoOccasions} trans={trans} students={students} />
                                </td>
                            </tr>
                        )
                        )}
                    </tbody>
                </Table>
                </>
                )}
                {suunnitelmatPage && (
                    <>
                <Row>ㅤ</Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col><b>{trans['Suunnitelmat']}:</b></Col>
                </Row>
                <Table responsive borderless className="studentsBackground">
                    <tbody>
                        <tr>
                            <td style={{ padding: "0 12px" }}>
                            <KirjauspohjaSuunnitelmat suunnitelma={suunnitelma}/>
                            </td>
                        </tr>
                    </tbody>
                </Table>
                </>
                )}
                {koulutuksetPage && (
                    <>
                <Row>ㅤ</Row>
                <Row style={{ marginLeft: "10px" }}>
                    <Col><b>{trans['Koulutukset']}:</b></Col>
                </Row>
                <Table responsive borderless className="studentsBackground">
                    <tbody>
                        {koulutukset?.map((koulutus, index) => (
                            <tr key={`kirjauspohjaKoulutus~${index}`}>
                                <td style={{ padding: "0 12px" }}>
                                    <KirjauspohjaKoulutukset key={uuidv4()} koulutus={koulutus}/>
                                </td>
                            </tr>
                        )
                        )}
                    </tbody>
                </Table>
                </>
                )}
            </div>
        </div>
    )
}
export default Kirjauspohja

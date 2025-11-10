import { useEffect, useState } from 'react'
import { Table, Container, Button } from 'react-bootstrap'
import { registerLocale } from 'react-datepicker'
import { useHistory } from 'react-router-dom'
import fi from 'date-fns/locale/fi'
import parseISO from 'date-fns/parseISO'
import { v4 as uuidv4 } from 'uuid'
import OccasionsTable from './OccasionsTable'
import OccasionExtras from './OccasionExtras'
import OccasionHeader from './OccasionHeader'
import { clearOccasionPersist, getPersistedOccasion, handleColors, navbarPop } from '../../utils/functions'
import ShareFeedbackLink from './ShareFeedbackLink'
import OccasionFeedBacks from './OccasionFeedBacks'
import { useRef } from 'react'

registerLocale('fi', fi)

const maybeUpdateOccasionStartDate = (occasion, isWatch) => {
    if(!occasion.suoritettu && !isWatch){
        //@NOTE 
        //Set current date if occasion hasn't been returned yet.
        //People might not update it otherwise. This would show up in the statistics window as if people would have completed every occasion at the same time
        occasion.date = new Date().toISOString();
    }
    
    return parseISO(occasion.date);
}
const Occasion = ({ occasion, group, updateCard, user, trans, watch, textFieldSizes }) => {
    const history = useHistory()
    const [toiveet, setToiveet] = useState(occasion?.toiveet)
    const [kotiTehtava, setKotiTehtava] = useState(occasion?.kotitehtava)
    const [lisaAiheet, setLisaAiheet] = useState(occasion?.lisäAiheet || [])
    const [aiheet, setAiheet] = useState(occasion?.aiheet || [])
    const [startDate, setStartDate] = useState(maybeUpdateOccasionStartDate(occasion, watch));
    const [ohjaustapa, setOhjaustapa] = useState(occasion?.ohjaustapa || 'Opiskellen')
    const [ohjauspaikka, setOhjauspaikka] = useState(occasion?.ohjauspaikka)
    const [kesto, setKesto] = useState(occasion?.kesto)
    const [sisallytysKesto, setSisallytysKesto] = useState(occasion?.sisallytysKesto)
    const [paikalla, setPaikalla] = useState(occasion?.paikalla || [])
    const [thisOccasion, setThisOccasion] = useState(occasion)
    const throttlingON = useRef(false)
    useEffect(() => {
        navbarPop()
        if (!watch) {
            const persistedOccasion = getPersistedOccasion(occasion)
            if (persistedOccasion) {
                setThisOccasion(persistedOccasion)
                setOhjaustapa(persistedOccasion.ohjaustapa)
                setOhjauspaikka(persistedOccasion.ohjauspaikka)
                setAiheet(persistedOccasion.aiheet)
                setPaikalla(persistedOccasion.paikalla)
                setToiveet(persistedOccasion.toiveet)
                setKotiTehtava(persistedOccasion.kotitehtava)
                setStartDate(parseISO(persistedOccasion.date))
                setKesto(persistedOccasion.kesto)
                setSisallytysKesto(persistedOccasion.sisallytysKesto)
            }
            sessionStorage.setItem('lastOcc', occasion.id) //for autosave
        }
    }, [occasion, watch])

    const getKortti = (suoritettu) => {
        const palautettavaKortti = {
            ...thisOccasion,
            muokattu: thisOccasion.muokkaus.length > 0 ? true : false,
            date: startDate,
            paikalla: paikalla,
            toiveet: toiveet,
            kesto: kesto,
            sisallytysKesto: sisallytysKesto,
            aiheet: aiheet,
            kotitehtava: kotiTehtava,
            suoritettu: suoritettu,
            ohjauspaikka: ohjauspaikka,
            ohjaustapa: ohjaustapa,
            lisäAiheet: lisaAiheet.length === 1 && lisaAiheet[0] === '' ? [] : lisaAiheet,
            vanhaKesto: occasion.kesto,
            user: thisOccasion.user.id
        }
        return palautettavaKortti
    }


    const palautaKortti = () => {
        if (watch) {
            return null
        }
        
        const palautettavaKortti = getKortti(true)
        updateCard(palautettavaKortti)
        clearOccasionPersist(occasion)
        history.push("/ohjauskerrat")
    }

    const checkHandler = (opiskelija) => {
        if (watch) {
            return null
        }
        const onPaikalla = paikalla.some(o => o.id === opiskelija.id)
        if (onPaikalla) {
            setPaikalla(paikalla.filter(op => op.id !== opiskelija.id))
            // persisting
            sessionStorage.setItem('osallistujat' + thisOccasion.otsikko + thisOccasion.id, JSON.stringify(paikalla.filter(op => op.id !== opiskelija.id)))
        } else {
            setPaikalla(paikalla.concat(opiskelija))
            // persisting
            sessionStorage.setItem('osallistujat' + thisOccasion.otsikko + thisOccasion.id, JSON.stringify(paikalla.concat(opiskelija)))
        }
    }

    const ReturnButton = ({ group }) => {

        if (watch || !group?.students) {
            return null
        }
        const ohje1 = trans['occOhje1']
        const ohje2 = trans['occOhje2']
        if (group.students.length > 0 && (kesto >= 0 || sisallytysKesto >= 0) && ohjauspaikka && startDate) {
            return (
                <div style={{ textAlign: "center" }}>
                    <Button className="return-button" onClick={() => palautaKortti()} variant="primary" size="lg">{trans['Palauta']}</Button>
                    <p></p>
                </div>
            )
        } else return (
            <div style={{ textAlign: "center" }}>
                <Button className="return-button" variant="primary" size="lg" disabled>{trans['Palauta']}</Button>
                <p><small style={{ color: "red" }}>{group.students.length === 0 ? ohje2 : ohje1}</small></p>
            </div>
        )
    }

    if (!occasion) {
        return null
    }

    // throttle save, disable button
    const talletaKortti = (e) => {
        e.preventDefault()
        if (watch) {
            // superuser can only watch
            return null
        }
        if (throttlingON.current) {
            return
        } else {
            throttlingON.current = true
            const saveCardButton = document.getElementById('saveCardButton')
            if (saveCardButton) {
                saveCardButton.disabled = true
            }
            const talletettavaKortti = getKortti(false)
            updateCard(talletettavaKortti, true)
            clearOccasionPersist(occasion)
            setTimeout(() => {
                throttlingON.current = false
                if (saveCardButton) {
                    saveCardButton.disabled = false
                }
            }, 5000);
        }
    }


    const getStyle = (suoritettu) => {
        if (watch) {
            return {
                visibility: 'hidden'
            }

        }
        const style = {
            visibility: suoritettu ? 'hidden' : 'visible'
        }
        return style
    }

    return (
        <div className="rootDiv">
            <form>
                <Container className="supergroups-container">
                    <Button id="saveCardButton" style={getStyle(occasion.suoritettu)} className="savebutton" onClick={(e) => talletaKortti(e)} type="button" variant="primary">{trans['Tallenna']}</Button>
                    <br></br>
                    <OccasionHeader ohjauspaikka={ohjauspaikka} ohjaustapa={ohjaustapa} occasion={thisOccasion} setOhjauspaikka={setOhjauspaikka} setOhjaustapa={setOhjaustapa} startDate={startDate} setStartDate={setStartDate} trans={trans} watch={watch} user={user}></OccasionHeader>
                    <Table bordered style={{ backgroundColor: "rgb(242,242,242)", marginTop: 10 }}>
                        <tbody>
                            {group?.students?.map(opiskelija =>
                                <tr key={uuidv4()}>
                                    <td className={handleColors(paikalla.some(o => o.id === opiskelija.id))} style={{ width: "10%" }} onClick={() => checkHandler(opiskelija)} disabled={watch}>{paikalla.some(o => o.id === opiskelija.id) ? trans['Paikalla'] : trans['Poissa']}</td>
                                    <td>{opiskelija.name}</td>
                                </tr>
                            )}
                        </tbody>
                    </Table>

                    <OccasionsTable setThisOccasion={setThisOccasion} occasion={thisOccasion} role={user.role} suoritettu={thisOccasion.suoritettu} lisaAiheet={lisaAiheet} setLisaAiheet={setLisaAiheet} trans={trans} watch={watch} textFieldSizes={textFieldSizes} aiheet={aiheet} setAiheet={setAiheet}></OccasionsTable>
                    <OccasionExtras occasion={thisOccasion} kotiTehtava={kotiTehtava} setKotiTehtava={setKotiTehtava} toiveet={toiveet} setToiveet={setToiveet} trans={trans} watch={watch} textFieldSizes={textFieldSizes}></OccasionExtras>
                    {!watch && <ShareFeedbackLink occasion={occasion} trans={trans} user={user}></ShareFeedbackLink>}
                    <OccasionFeedBacks watch={watch} palaute={occasion.palaute} trans={trans}></OccasionFeedBacks>

                    <Table>
                        <tbody>
                            <tr>
                                <td className="textarea-td" style={{ display: 'flex', justifyContent: 'center', width: '100%', alignItems: 'center' }}><b>{trans['Kesto']} {trans['minuuteissa']}:</b></td>
                            </tr>
                            <tr>
                                <td className="textarea-td" style={{ display: 'flex', justifyContent: 'center', width: '100%', alignItems: 'center' }}>
                            <input
                            disabled={watch}
                            style={{ backgroundColor: "#fff" }}
                            className="text-center"
                            type="text"
                            id="kesto"
                            value={kesto}
                            onChange={(e) => {
                                let val = e.target.value;
                                val = val.replace(/[^0-9]/g, '');
                                if (val.length > 1 && val.startsWith('0')) {
                                val = val.replace(/^0+/, '');
                                }
                                setKesto(val === '' ? '' : val);
                                sessionStorage.setItem(
                                'kesto' + thisOccasion.otsikko + thisOccasion.id,
                                val === '' ? 0 : parseInt(val, 10)
                                );
                            }}
                            />
                                </td>
                            </tr>
                        </tbody>
                        <tbody>
                            <span className="billingInfo-td" style={{ display: 'flex', justifyContent: 'center', width: '100%', alignItems: 'center' }} >{trans['laskutusInfo']}</span>
                            <tr>
                                <td className="textarea-td" style={{ display: 'flex', justifyContent: 'center', width: '100%', alignItems: 'center' }}><b>{trans['KestoSisallytys']} {trans['minuuteissa']}:</b></td>
                            </tr>
                            <tr>
                                <td className="textarea-td" style={{ display: 'flex', justifyContent: 'center', width: '100%', alignItems: 'center' }}>
                            <input
                            disabled={watch}
                            style={{ backgroundColor: "#fff" }}
                            className="text-center"
                            type="text"
                            id="sisallytysKesto"
                            value={sisallytysKesto}
                            onChange={(e) => {
                                let val = e.target.value;
                                val = val.replace(/[^0-9]/g, '');
                                if (val.length > 1 && val.startsWith('0')) {
                                val = val.replace(/^0+/, '');
                                }

                                setSisallytysKesto(val === '' ? '' : val);
                                sessionStorage.setItem(
                                'sisallytysKesto' + thisOccasion.otsikko + thisOccasion.id,
                                val === '' ? 0 : parseInt(val, 10)
                                );
                            }}
                            />
                                </td>
                            </tr>
                        </tbody>

                    </Table>

                    <div disabled={watch} style={{ display: 'flex', justifyContent: 'center', width: '100%', alignItems: 'center', border: "0" }}>
                        <ReturnButton group={group} />
                    </div>
                </Container>
            </form>
        </div>
    )
}

export default Occasion

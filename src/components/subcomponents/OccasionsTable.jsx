import { Fragment, useEffect } from 'react'
import { alaAiheColor, aiheColor, getProRoles, rowStyleclassName2, rowStyleclassName } from '../../utils/functions'
import { Table, Button } from 'react-bootstrap'
import { v4 as uuidv4 } from 'uuid'
import TextareaAutosize from 'react-textarea-autosize'


const OccasionsTable = ({ occasion, lisaAiheet, setLisaAiheet, trans, role, watch, setThisOccasion, textFieldSizes, aiheet, setAiheet }) => {
    const lAiheet = lisaAiheet ? lisaAiheet : occasion?.lisäAiheet ? occasion?.lisäAiheet : []
    const punaviher = localStorage.getItem('colorscheme') === 'punaviher' ? true : false

    useEffect(() => {
        const lisaAiheItem = sessionStorage.getItem('lisaAiheet' + occasion.otsikko + occasion.id)
        const aiheItem = sessionStorage.getItem('aiheet' + occasion.otsikko + occasion.id)
        try {
            if (lisaAiheItem) {
                setLisaAiheet(JSON.parse(lisaAiheItem))
            }
            if (aiheItem) {
                setAiheet(JSON.parse(aiheItem))
            } else {
                sessionStorage.setItem('aiheet' + occasion.otsikko + occasion.id, JSON.stringify(occasion.aiheet))
                setAiheet(occasion.aiheet)
            }

        } catch (error) {
            setAiheet([])
            console.log(error, 'OccasionsTable component useEffect')
        }

    }, [setLisaAiheet, occasion, setAiheet])


    const fake = () => {
        return null
    }
    const setlAiheet = setLisaAiheet ? setLisaAiheet : fake
    const proroles = getProRoles()
    const roleColor = 'pro'
    const suoritettu = occasion?.suoritettu ? true : false
    const lisaaAihe = () => {
        if (proroles.includes(role)) {
            const values = [...lAiheet]
            if (values.length < textFieldSizes.maxTopicCount) {
                values.push("")
                sessionStorage.setItem('lisaAiheet' + occasion.otsikko + occasion.id, JSON.stringify(values))
                setlAiheet(values)
            }
        }
    }

    const poistaAihe = () => {
        if (proroles.includes(role)) {
            const values = [...lAiheet]
            values.pop()
            sessionStorage.setItem('lisaAiheet' + occasion.otsikko + occasion.id, JSON.stringify(values))
            setlAiheet(values)
        }
    }

    const done = (aihe, suoritettu) => {
        if (watch) {
            // superuser should only be able to watch
            return null
        }
        aihe.lapikayty = !aihe.lapikayty
        sessionStorage.setItem('aiheet' + occasion.otsikko + occasion.id, JSON.stringify(aiheet))
        setAiheet(aiheet)
        setThisOccasion({ ...occasion })
    }

    const Buttons = () => {
        if (!proroles.includes(role)) {
            return null
        }
        return (
            <>
                <Button className="edit-btn-circle" style={{ marginRight: 5 }} variant={punaviher ? "primary" : "success"} size="sm" onClick={() => lisaaAihe()}>+</Button>
                <Button className="edit-btn-circle" style={{ marginLeft: 5 }} variant={punaviher ? "warning" : "danger"} size="sm" onClick={() => poistaAihe()}>-</Button>
            </>
        )
    }

    const handleColor = (paikalla, punaviher) => {
        if (punaviher) {
            return rowStyleclassName2(paikalla)
        } else {
            return rowStyleclassName(paikalla)
        }
    }

    const handleInput = (index, event) => {
        event.preventDefault()
        if (proroles.includes(role)) {
            const values = [...lAiheet]
            values[index] = event.target.value
            sessionStorage.setItem('lisaAiheet' + occasion.otsikko + occasion.id, JSON.stringify(values))
            setlAiheet(values)

        }
    }

const makeLinksClickable = (text) => {
    const urlRegex = /(https?:\/\/[^\s,]+)(,?)/g;

    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = urlRegex.exec(text)) !== null) {
        const [fullMatch, url, trailingComma] = match;
        const start = match.index;

        if (start > lastIndex) {
            parts.push(text.slice(lastIndex, start));
        }

        parts.push(
            <a
                key={start}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
            >
                {url}
            </a>
        );

        if (trailingComma) {
            parts.push(trailingComma);
        }

        lastIndex = start + fullMatch.length;
    }

    if (lastIndex < text.length) {
        parts.push(text.slice(lastIndex));
    }

    return parts;
};

    return (
        <div>
            <Table bordered className="occasionTable">
                <thead>
                    <tr style={{ backgroundColor: aiheColor(roleColor), color: "rgb(255,255,255)" }}>
                        <th style={{ textAlign: "center", verticalAlign: "middle" }}>{trans['Aihe']}</th>
                        <th style={{ textAlign: "center", verticalAlign: "middle" }}>{trans['toteutusehdotus']} / {trans['omatmuistiinpanot']}</th>
                    </tr>
                </thead>
                <tbody>
                    {aiheet.map((aihe, index) =>
                        <Fragment key={uuidv4()}>
                            <tr style={{ backgroundColor: alaAiheColor(roleColor), textAlign: "center" }}>
                                <td colSpan="2"><b>{aihe.alaotsikko}</b></td>
                            </tr>
                            {aihe.aiheet.map((aihe, j) =>
                                <tr className={handleColor(aihe.lapikayty, punaviher)} key={uuidv4()} id={`${aihe._id?.toString()}`} onClick={() => done(aihe, suoritettu)}>
                                    {aihe.ohje !== "" ?
                                        <>
                                            <td className="occasionAihe" style={{ paddingRight: 0 }}>{aihe.aihe}</td>
                                            <td className="occasionOhje" onClick={(e) => e.stopPropagation()}>{makeLinksClickable(aihe.ohje)}</td>
                                        </> :
                                        <>
                                            <td colSpan="2" className="occasionAihe" style={{ paddingRight: 0 }}>{aihe.aihe}</td>
                                        </>
                                    }
                                </tr>
                            )}
                        </Fragment>
                    )}
                    <tr style={{ backgroundColor: alaAiheColor(roleColor), textAlign: "center" }}>
                        <td colSpan="2"><b>{trans['lisaksikaydyt']}:</b></td>
                    </tr>
                </tbody>
                {lAiheet && lAiheet.map((lisaAihe, index) =>
                    <tbody key={index}>
                        <tr>
                            <td colSpan="2" className="lisäaihe-td">
                                <div className="textAreaCounter">{lisaAihe.length} / {textFieldSizes.smallTextfield}</div>
                                <TextareaAutosize
                                    maxLength={textFieldSizes.smallTextfield}
                                    disabled={watch}
                                    type='text'
                                    // id="aihe"
                                    name="aihe"
                                    style={{ width: "100%" }}
                                    value={lisaAihe}
                                    onChange={event => handleInput(index, event)}
                                ></TextareaAutosize>
                            </td>
                        </tr>
                    </tbody>
                )}
                {<tbody>
                    <tr className="lisäaihe-td">
                        <td colSpan="2" className="lisäaihe-td" style={{ textAlign: "center" }}>
                            <Buttons />
                        </td>
                    </tr>
                </tbody>}
            </Table>
        </div>)
}

export default OccasionsTable

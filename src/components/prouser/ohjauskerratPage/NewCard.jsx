import React, { useState, Fragment } from 'react'
import { useHistory } from 'react-router-dom'
import { Table, Container, Button, Row, Col } from 'react-bootstrap'
import DatePicker, { registerLocale } from 'react-datepicker'
import fi from 'date-fns/locale/fi'
import { IoMdAdd, IoMdRemove } from "react-icons/io"
import { aiheColor, alaAiheColor, getTavat } from '../../../utils/functions'

registerLocale('fi', fi)


const NewCard = ({ createCard, role, trans, textFieldSizes }) => {
    const history = useHistory()
    const [otsikko, setOtsikko] = useState('')
    const [inputFields, setInputFields] = useState([
        {
            alaotsikko: '', aiheet: [
                {
                    aihe: '',
                    ohje: ''
                }
            ]
        }
    ])
    const [ohjauspaikka, setOhjauspaikka] = useState('')
    const [startDate, setStartDate] = useState(new Date())
    const [ohjaustapa, setOhjaustapa] = useState("Opiskellen")
    const tavat = getTavat()

    const createNewCard = event => {
        event.preventDefault()

        inputFields.forEach(inputField => {
            inputField.aiheet.forEach(aihe => {
                if (aihe.aihe === "") {
                    aihe.aihe = trans["Aihe"]
                }
            })
        })

        const newCard = {
            otsikko: otsikko === "" ? trans["OHJAUSKERTA"] : otsikko,
            aiheet: inputFields,
            ohjaustapa: ohjaustapa.tapa,
            ohjauspaikka: ohjauspaikka,
            muokattu: true,
            date: startDate
        }

        createCard(newCard)
        history.push("/ohjauskerrat")
    }

    const addAiheet = () => {
        const values = [...inputFields]
        if (values.length < textFieldSizes.maxTopicCount) {
            values.push({
                alaotsikko: '', aiheet: [
                    {
                        aihe: '',
                        ohje: ''
                    }
                ]
            })
            setInputFields(values)
        }
    }

    const poistaAiheet = (index) => {
        const values = [...inputFields]
        values.splice(index, 1)
        setInputFields(values)
    }

    const AiheButtons = (props) => {
        if (props.array.length === 1) {
            return (
                <td colSpan="2" className="text-center">
                    <Button className="btn-circle" onClick={() => addAiheet()}><IoMdAdd /></Button>
                </td>
            )
        }
        else if (props.index === props.array.length - 1) {
            return (
                <td colSpan="2" className="text-center">
                    <Button className="btn-circle" onClick={() => addAiheet()}><IoMdAdd /></Button>
                    <Button className="btn-circle" variant="danger" onClick={() => poistaAiheet(props.index)}><IoMdRemove /></Button>
                </td>
            )
        } else return null
    }

    const poistaAihe = (index, j) => {
        const values = [...inputFields]
        values[index].aiheet.splice(j, 1)
        setInputFields(values)
    }

    const handleInputChange = (index, event, j) => {
        const values = [...inputFields]
        if (event.target.name === "alaotsikko") {
            values[index].alaotsikko = event.target.value
        } else if (event.target.name === "aihe") {
            values[index].aiheet[j].aihe = event.target.value
        } else {
            values[index].aiheet[j].ohje = event.target.value
        }
        setInputFields(values)
    }

    const addAihe = (index) => {
        const values = [...inputFields]
        if (values[index].aiheet.length < textFieldSizes.maxTopicCount) {
            values[index].aiheet.push({
                aihe: '',
                ohje: ''
            })
            setInputFields(values)
        }
    }


    const Buttons = (props) => {
        if (props.array.length === 1) {
            return (
                <td colSpan="2">
                    <Button className="edit-btn-circle" variant="success" size="sm" onClick={() => addAihe(props.index)}><IoMdAdd /></Button>
                </td>
            )
        }
        else if (props.j === props.array.length - 1) {
            return (
                <td colSpan="2">
                    <Button className="edit-btn-circle" variant="success" size="sm" onClick={() => addAihe(props.index)}><IoMdAdd /></Button>
                    <Button className="edit-btn-circle" variant="danger" size="sm" onClick={() => poistaAihe(props.index, props.j)}><IoMdRemove /></Button>
                </td>
            )
        }
        else return null
    }

    return (
        <div className="rootDiv">
            <form>
                <Container className="supergroups-container">
                    <Row xs={1} md={2} style={{ backgroundColor: "rgb(242, 242, 242)", margin: 0 }}>
                        <Col className="occasionCol text-center">
                            <input
                                className="text-center"
                                style={{ marginLeft: "3px", width: "100%" }}
                                id="otsikko"
                                value={otsikko}
                                placeholder={trans["AIHE"]}
                                onChange={({ target }) => setOtsikko(target.value)} />
                        </Col>
                        <Col className="occasionCol text-center">
                            <DatePicker
                                selected={startDate}
                                onChange={date => setStartDate(date)}
                                locale={fi}
                                showTimeSelect
                                minDate={new Date()}
                                timeFormat="p"
                                timeIntervals={15}
                                dateFormat="Pp"
                                popperModifiers={{
                                    preventOverFlow: {
                                        enabled: true,
                                    }
                                }}
                            />
                        </Col>
                    </Row>
                    <Row xs={1} md={2} style={{ backgroundColor: "rgb(242, 242, 242)", margin: 0 }}>
                        <Col className="occasionCol" id="upperTd">{trans['Ohjauspaikka'] + ': '}
                            <input
                                className="text-center"
                                style={{ "margin": "0px 3px", width: "50%" }}
                                id="ohjauspaikka"
                                value={ohjauspaikka}
                                placeholder={trans['Paikka']}
                                onChange={({ target }) => setOhjauspaikka(target.value)}
                            /> {trans['jaTapa']}:
                        </Col>
                        <Col className="occasionCol" id="lowerTd">
                            {tavat.map((tapa, index) => (
                                <Fragment key={index}>
                                    {trans[tapa]} <input style={{ marginRight: "3px" }} type="radio" name="filter" checked={ohjaustapa === tapa || ohjaustapa.tapa === tapa}
                                        onChange={() => setOhjaustapa({ tapa })} />
                                </Fragment>
                            )
                            )}
                        </Col>
                    </Row>
                    <Table bordered className="occasionTable" style={{ marginTop: 10 }}>
                        <thead>
                            <tr style={{ backgroundColor: aiheColor(role), color: "rgb(255,255,255)" }}>
                                <th className="text-center" style={{ verticalAlign: "middle" }}>{trans['Aihe']}</th>
                                <th className="text-center" style={{ verticalAlign: "middle" }}>{trans['toteutusehdotus']} / {trans['omatmuistiinpanot']}</th>
                            </tr>
                        </thead>

                        {inputFields.map((inputField, index) => (
                            <Fragment key={`${inputField}-${index}`}>
                                <tbody>
                                    <tr className="text-center">
                                        <th style={{ backgroundColor: alaAiheColor(role) }} colSpan="2">
                                            <input
                                                type="text"
                                                className="form-control"
                                                id={`alaotsikko-${index}`}
                                                name="alaotsikko"
                                                placeholder={trans['ALAOTSIKKO']}
                                                value={inputField.alaotsikko}
                                                onChange={event => handleInputChange(index, event)}
                                            />
                                        </th>
                                    </tr>
                                    {inputField.aiheet.map((aihe, j) => (
                                        <Fragment key={`${j}`}>
                                            <tr>
                                                <td>
                                                    <div className="textAreaCounter">{aihe?.aihe.length} / {textFieldSizes.smallTextfield}</div>
                                                    <input
                                                        type="text"
                                                        maxLength={textFieldSizes.smallTextfield}
                                                        className="form-control"
                                                        id={`a-${j}`}
                                                        placeholder={trans['Aihe']}
                                                        name="aihe"
                                                        value={inputField.aiheet.aihe}
                                                        onChange={event => handleInputChange(index, event, j)}
                                                    />
                                                </td>
                                                <td>
                                                    <div className="textAreaCounter">{aihe?.ohje.length} / {textFieldSizes.mediumTextfield}</div>
                                                    <input
                                                        type="text"
                                                        maxLength={textFieldSizes.mediumTextfield}
                                                        className="form-control"
                                                        id={`o-${j}`}
                                                        name="ohje"
                                                        placeholder={trans['Ohje']}
                                                        value={inputField.aiheet.ohje}
                                                        onChange={event => handleInputChange(index, event, j)}
                                                    />
                                                </td>
                                            </tr>
                                            <tr>
                                                <Buttons index={index} j={j} array={inputFields[index].aiheet} />
                                            </tr>
                                        </Fragment>
                                    )
                                    )}
                                    <tr>
                                        <AiheButtons index={index} array={inputFields} />
                                    </tr>
                                </tbody>
                            </Fragment>
                        )
                        )}
                    </Table>
                    <div className="text-center">
                        <Button onClick={event => createNewCard(event)}>{trans['Tallenna']}</Button>
                        <div className="cancel-button">
                            <Button variant="danger" onClick={() => history.push('/')}>{trans['Peruuta']}</Button>
                        </div>
                    </div>
                </Container>
            </form>
        </div>
    )
}

export default NewCard

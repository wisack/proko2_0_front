
import { Table, Button } from 'react-bootstrap'
import TextareaAutosize from 'react-textarea-autosize'
import { registerLocale } from 'react-datepicker'
import fi from 'date-fns/locale/fi'
import { IoMdAdd, IoMdRemove } from "react-icons/io"
import { confirmAlert } from 'react-confirm-alert';


registerLocale('fi', fi)


const OccasionEditor = ({ inputFields, setInputFields, trans, textFieldSizes, occasion }) => {
    const punaviher = localStorage.getItem('colorscheme') === 'punaviher' ? true : false

    const AiheButtons = (props) => {
        const confirm = async () => {
            confirmAlert({
                title: trans['Poista'] + "?",
                message: trans['haluatkovarmastipoistaa'] + '?',
                buttons: [{
                    label: trans['Kylla'],
                    onClick: () => removeTopic()
                }, {
                    label: trans['Ei'],
                }]
            })
        }

        const addTopic = () => {
            if (inputFields.length < textFieldSizes.maxTopicCount) {
                const values = [...inputFields]
                values.push({
                    alaotsikko: '', aiheet: [
                        {
                            aihe: '',
                            ohje: '',
                            temp_id: `${new Date()}` //inputfields need a unique id, previously it index was used which obviously caused problems after a topic was removed. Maybe we should use an actual uuid but this seems to work as a quick fix.
                        }
                    ]
                })
                sessionStorage.setItem('aiheet' + occasion.otsikko + occasion.id, JSON.stringify(values))
                setInputFields(values)
            }
        }
        const removeTopic = () => {
            if (inputFields.length > 0) {
                const values = [...inputFields]
                values.pop()
                sessionStorage.setItem('aiheet' + occasion.otsikko + occasion.id, JSON.stringify(values))
                setInputFields(values)
            }

        }

        if (inputFields.length === 0) {
            return (
                <div colSpan="2" className="text-center">
                    <Button className="btn-circle" onClick={() => addTopic()}><IoMdAdd /></Button>
                </div>
            )
        }
        else if (inputFields.length > 0) {
            return (
                <div colSpan="2" className="text-center">
                    <Button className="btn-circle" variant={punaviher ? "warning" : "danger"} onClick={() => confirm()}><IoMdRemove /></Button>
                    <Button className="btn-circle" onClick={() => addTopic()}><IoMdAdd /></Button>
                </div>
            )
        } else return null
    }


    const AddButton = ({ j, array, index }) => {
        if (j === array?.length - 1) {
            return (
                <Button className="edit-btn-circle" style={{ border: "0px" }} variant={punaviher ? "primary" : "success"} size="sm" onClick={() => lisaaAihe(index)}><IoMdAdd /></Button>
            )
        } else return null
    }
    const lisaaAihe = (index) => {
        const values = [...inputFields]
        if (values[index].aiheet.length < textFieldSizes.maxTopicCount) {
            values[index].aiheet.push({ aihe: '',
                                        ohje: '',
                                        temp_id: `${new Date()}`}) //inputfields need a unique id, same as task
            setInputFields(values)
        }
    }

    const poistaAihe = (index, j) => {
        const values = [...inputFields]
        
        values[index].aiheet.splice(j, 1)
        if (values[index].aiheet.length === 0) {
            values.splice(index, 1)
        }
        sessionStorage.setItem('aiheet' + occasion.otsikko + occasion.id, JSON.stringify(values))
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
        // adds the entire occasion.aiheet to sessionstorage
        sessionStorage.setItem('aiheet' + occasion.otsikko + occasion.id, JSON.stringify(values))
        setInputFields(values)
    }

    return (
        <div>
            <Table bordered className="occasionTable" style={{ marginTop: 10 }} >
                <thead>
                    <tr style={{ backgroundColor: "rgb(79,129,189)", color: "rgb(255,255,255)" }}>
                        <th style={{ textAlign: "center", verticalAlign: "middle" }}>{trans['Aihe']}</th>
                        <th style={{ textAlign: "center", verticalAlign: "middle" }}>{trans['toteutusehdotus']} / {trans['omatmuistiinpanot']}</th>
                    </tr>
                </thead>
                {inputFields.map((aihe, index) =>
                    <tbody key={`${aihe.id ? aihe.id : aihe.temp_id}-${index}`}>
                        <tr className="text">
                            <td colSpan="2">
                                <input
                                    className="darkPlaceholder"
                                    maxLength={textFieldSizes.headers}
                                    type="text"
                                    id={`alaotsikko${index}`}
                                    name="alaotsikko"
                                    style={{ width: aihe.alaotsikko.length * 8 + 10, textAlign: "center", minWidth: 200, maxWidth: "95%" }}
                                    value={aihe.alaotsikko}
                                    onChange={event => handleInputChange(index, event)}
                                />
                            </td>
                        </tr>
                        {aihe?.aiheet.map((aihe, j) =>
                            <tr key={`${aihe.id ? aihe.id : aihe.temp_id}-${j}`}>
                                <td>
                                    <div className="textAreaCounter">{aihe.aihe.length} / {textFieldSizes.smallTextfield}</div>
                                    <TextareaAutosize
                                        minRows={3}
                                        maxLength={textFieldSizes.smallTextfield}
                                        style={{ width: "100%" }}
                                        type="text"
                                        id={`aihe${index}${j}`}
                                        name="aihe"
                                        defaultValue={aihe.aihe}
                                        onChange={event => handleInputChange(index, event, j)}
                                    />
                                </td>
                                <td>
                                    <div className="textAreaCounter">{aihe.ohje.length} / {textFieldSizes.mediumTextfield}</div>
                                    <TextareaAutosize
                                        minRows={3}
                                        maxLength={textFieldSizes.mediumTextfield}
                                        style={{ width: "100%" }}
                                        type="text"
                                        id={`ohje${index}${j}`}
                                        name="ohje"
                                        defaultValue={aihe.ohje}
                                        onChange={event => handleInputChange(index, event, j)}
                                    />
                                    <Button className="edit-btn-circle" variant={punaviher ? "warning" : "danger"} size="sm" onClick={() => poistaAihe(index, j)}><IoMdRemove /></Button>
                                    <AddButton array={inputFields[index]?.aiheet} index={index} j={j} />
                                </td>
                            </tr>
                        )}
                    </tbody>
                )}
            </Table>
            <AiheButtons></AiheButtons>
        </div>)
}

export default OccasionEditor

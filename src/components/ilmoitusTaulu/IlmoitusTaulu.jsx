import React, { useState } from 'react';
import { Button, ButtonGroup, Table, ToggleButton } from 'react-bootstrap';
import TextareaAutosize from 'react-textarea-autosize'
import { useDispatch } from 'react-redux'
import { connect } from 'react-redux'
import { removeAnnouncementRedux, sendAnnouncementRedux } from '../../reducers/messageReducer';
import Ilmoitus from './Ilmoitus'
import { useAlert } from 'react-alert'
import { confirmAlert } from 'react-confirm-alert';

const IlmoitusTaulu = ({ user, trans, messages }) => {
    
    const [newMessage, setNewMessage] = useState("")
    const [radioValue, setRadioValue] = useState('all');
    const [sciences, setSciences] = useState([user.science])
    const maxAnnoucementLength = 500
    const TIMEOUT = 2000
    const dispatch = useDispatch()
    const alert = useAlert()
    const toggleFaculty = (science) => {
        const found = sciences.some(s => s === science)
        if (found) {
            setSciences(sciences.filter(s => s !== science))
        } else {
            setSciences(sciences.concat(science))
        }
    }

    const roleRadios = [
        { name: 'All', value: 'all' },
        { name: 'SuperPro', value: 'superpro' },
    ];
    const baseSciences = [
        'Tietotekniikka', 'Sähkötekniikka', 'Tietojenkäsittelytiede', 'International students', 'Lääketieteen tekniikka'
    ];
    const handleAnnouncements = async () => {
        const body = {
            message: newMessage,
            receiverRole: radioValue,
            sciences: sciences
        }
        confirmAlert({
            title: `${trans['Julkaise']}?`,
            buttons: [
                {
                    label: trans['Kylla'],
                    onClick: async () => {
                        dispatch(sendAnnouncementRedux(body)).then(ans => {
                            alert.show("Published", { type: "success", timeout: TIMEOUT })
                        }).catch(e => {
                            alert.show(e?.response?.data, { type: "error", timeout: TIMEOUT })
                        })
                        setNewMessage("")
                        setRadioValue("all")
                    }
                },
                {
                    label: trans['Ei'],
                    onClick: () => { }
                }
            ]
        })
    }
    return (
        <div className="ilmoitusTauluContainer">
            <Table className="ilmoitusTable">
                <thead className="ilmoitusHeader">
                    <tr >
                        <th className="ilmoitusText" colSpan="2">{trans['Lahettaja']}</th>
                        <th className="ilmoitusText" colSpan="5">{trans['Viesti']}</th>
                    </tr>
                </thead>
                {messages?.map((m, i) =>
                    (<Ilmoitus key={i} message={m} user={user} trans={trans} />)
                )}
            </Table>
            <b className="ilmoitusText">{trans['LisaaIlmoitus']}</b><br />
            <div className="textAreaCounter">{newMessage.length} / {maxAnnoucementLength}</div>
            <TextareaAutosize
                minRows={3}
                maxLength={maxAnnoucementLength}
                style={{ width: "100%" }}
                type="text"
                placeholder={trans['ilmoitusPlaceholder']}
                value={newMessage}
                onChange={({ target }) => setNewMessage(target.value)}
            />
            {user.role === "superpro" && <div>
                <b>{trans['IlmoitusNakyvyysOhje']}</b><br />
                <ButtonGroup className="mb-2">
                    {roleRadios.map((radio, idx) => (
                        <ToggleButton
                            key={idx}
                            id={`radio-${idx}`}
                            type="checkbox"
                            variant="outline-secondary"
                            name="radio"
                            value={radio.value}
                            checked={radioValue === radio.value}
                            onChange={(e) => setRadioValue(e.currentTarget.value)}
                        >
                            {radio.name}
                        </ToggleButton>
                    ))}
                </ButtonGroup><br />
                {user?.special === "dekaani" && <div>
                    {baseSciences.map((baseScience, idx) => (
                        <ToggleButton className="inlineBlock"
                            key={idx}
                            id={`radio-${idx}`}
                            type="checkbox"
                            variant="outline-secondary"
                            name="checkbox"
                            value={baseScience}
                            checked={sciences?.some(science => science === baseScience)}
                            onChange={(e) => toggleFaculty(e.currentTarget.value)}
                        >
                            {trans[baseScience] ? trans[baseScience] : baseScience}
                        </ToggleButton>
                    ))}
                </div>}
            </div>}
            <br />
            <Button disabled={newMessage.length < 2} onClick={() => handleAnnouncements()}>{trans['Julkaise']}</Button>
        </div>)
}
const mapDispatchToProps = {
    removeAnnouncementRedux,
    sendAnnouncementRedux
}
const mapStateToProps = (state) => {
    return {
        messages: state.messages,
    }
}
const connectedIlmoitusTaulu = connect(mapStateToProps, mapDispatchToProps)(IlmoitusTaulu)
export default connectedIlmoitusTaulu

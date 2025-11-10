import React from 'react';
import { Button } from 'react-bootstrap';
import parseISO from 'date-fns/parseISO'
import { wordArrTranslate } from '../../utils/functions';
import { HiStar } from "react-icons/hi"
import { useDispatch } from 'react-redux'
import { removeAnnouncementRedux } from '../../reducers/messageReducer';
import { connect } from 'react-redux'
import { useAlert } from 'react-alert'
import { confirmAlert } from 'react-confirm-alert';

const Rautaa = (message) => {
    const size = 25
    if (message?.message?.sender?.special === "dekaani") {
        return (<div>
                    <HiStar size={size}></HiStar>
                    <HiStar size={size}></HiStar>
                    <HiStar size={size}></HiStar>
                </div>)
    } else if (message?.message?.sender?.role === "superpro") {
        return (<div>
                    <HiStar size={size}></HiStar>
                </div>)
    }
    return (null)
}

const Ilmoitus = ({ message, user, trans }) => {
    
    const alert = useAlert()
    const TIMEOUT = 2000
    const important = message?.sender?.special === "dekaani" ? "ilmoitusText suoritettu-row" : "ilmoitusText"
    //if translation exists
    const senderScience = trans[message?.sender?.science] ? trans[message?.sender?.science] : message?.sender?.science
    const dispatch = useDispatch()
    const getDate = (date) => {
        try {
            if (date) {
                return parseISO(date).toLocaleString()
            }
        } catch (error) {
            return ""
        }
    }

    const showRole = () => {
        if (message?.sender?.role === "superpro" && message?.sender?.special !== 'dekaani') {
            return trans['superpro']
        } else if (message?.sender?.special === 'dekaani') {
            return trans['dekaani']
        } else {
            return trans['pro']
        }
    }

    const handleRemove = async (message) => {
        confirmAlert({
            title: `${trans['Poista']}?`,
            buttons: [
                {
                    label: trans['Kylla'],
                    onClick: async () => {
                        dispatch(removeAnnouncementRedux(message)).then(ans => {
                            alert.show(trans['poistettu'], { type: "success", timeout: TIMEOUT })
                        }).catch(e => {
                            alert.show(e?.response?.data, { type: "error", timeout: TIMEOUT })
                        })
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
        <tbody >
            <tr className="ilmoitusSpacer">
                <td className={important} colSpan="2">{message?.sender ? message.sender.name : trans['kayttajaaEiLoydy']}<Rautaa message={message} /><br />
                    {<div>{showRole()}</div>}
                    
                    {user.special === "special" && <div>{senderScience}</div>}
                    <div>{getDate(message?.date)}</div></td>
                <td className={important} colSpan="5">{message.message}</td>
            </tr>
            {message?.sender?.id === user.id && <tr >
                <td className={important} colSpan="2"><Button onClick={() => handleRemove(message)} variant="secondary">{trans['Poista']}</Button></td>
                <td className={important} colSpan="5">{`${trans['Nakyvyys']}: ${message.receiverRole},  ${wordArrTranslate(trans, message.sciences)}`}</td>
            </tr>}
        </tbody>
    )
}
const mapDispatchToProps = {
    removeAnnouncementRedux,
}
const mapStateToProps = (state) => {
    return state
}
const connectedIlmoitus = connect(mapStateToProps, mapDispatchToProps)(Ilmoitus)
export default connectedIlmoitus

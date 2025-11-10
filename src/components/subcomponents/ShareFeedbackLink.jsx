import React, { useRef, useState } from 'react';
import {
    TelegramIcon,
    TelegramShareButton,
    WhatsappShareButton,
    WhatsappIcon
} from "react-share";
import ClipboardJS from 'clipboard';
import { getFeedBackLink } from '../../services/occasion'
import { getTokenExpTime } from '../../utils/functions';


const ShareFeedbackLink = ({ occasion, trans, user }) => {
    const [palauteToken, setPalauteToken] = useState("")
    const time = useRef()
    new ClipboardJS(".palauteButton")
    const baseUrl = process.env.NODE_ENV === "development" ? "http://localhost:5173/#/palaute/" : "https://proko.oulu.fi/#/palaute/"
    

    const getLinkHandler = async (e) => {
        e.preventDefault()
        try {
            const feedbackToken = await getFeedBackLink(occasion.palaute.id)
            const item = document.getElementById('palauteInput')
            if (item) {
                item.value = baseUrl + feedbackToken
            }
            time.current = getTokenExpTime(feedbackToken)
            setPalauteToken(feedbackToken)
        } catch (error) {
            console.log(error);
        }
    }
// <b>{palauteToken === "" ? trans["Voitpyytaa"] : '' + `: ${Math.round(time.current / 60)} min`}</b><br></br>
    return (
        <div className="shareFeedbackContainer">
            <b>{palauteToken === "" ? trans["Voitpyytaa"] : '' + ``}</b><br></br>
            <input id="palauteInput" readOnly></input>
            {!palauteToken && <button onClick={(e) => getLinkHandler(e)} className="palauteButton">Get link</button>}
            {palauteToken && <button onClick={(e) => e.preventDefault()} data-clipboard-target="#palauteInput" className="palauteButton" >Copy link</button>}
            <br></br>
            <TelegramShareButton disabled={palauteToken === "" ? true : false} className="shareButtons" title="Feedback link" url={baseUrl + palauteToken} ><TelegramIcon size={50} round={true} /></TelegramShareButton>
            <WhatsappShareButton disabled={palauteToken === "" ? true : false} className="shareButtons" title="Feedback link" url={baseUrl + palauteToken}><WhatsappIcon size={50} round={true} /></WhatsappShareButton>
        </div>)
}

export default ShareFeedbackLink

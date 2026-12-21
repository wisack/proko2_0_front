import { useEffect, useState } from 'react';
import TextareaAutosize from 'react-textarea-autosize'
import { giveFeedBack } from '../services/feedBack'
import { useAlert } from 'react-alert'
import {feedBackRedirect, epaAsiallinenKaytos} from '../utils/config'
import { getPalauteId, getCookie, setCookie, FEEDBACK_COOKIE_MAX_AGE } from '../utils/cookieUtils'



const Emoji = ({ arvio, emojicode, text }) => {
    const mainstyle = arvio === text ? "emojihommaChecked" : "emojihomma"
    const textStyle = arvio === text ? "emojitext suoritettu-row" : "emojitext"
    return (<div className="emojitext">
        <div className={mainstyle} role="img" >{String.fromCodePoint(emojicode)}</div>
        <div className={textStyle}>{text}</div>

    </div>)

}

const Palaute = ({ match }) => {
    const [palaute, setPalaute] = useState("")
    const text1 = "Tilaa parantaa"
    const text2 = "Ok"
    const text3 = "Hyvä"
    const [arvio, setArvio] = useState(text2)
    const [show, setShow] = useState(true)
    const [given, setGiven] = useState(false)
    const alert = useAlert()
    const maxFeedBackLength = 1000
    const token = match?.params?.id
    const palauteId = getPalauteId(token)
    const cookieName = `feed_${palauteId}`

    useEffect(() => {
        // Clean legacy localStorage item if present
        try { localStorage.removeItem('feed') } catch (e) {}

        const isCookiePresent = Boolean(getCookie(cookieName))
        if (isCookiePresent) {
            setGiven(true)
            setShow(false)
        } else {
            setGiven(false)
            setShow(true)
        }

        // Check every 5s if cookie expired via native browser TTL while the page remains open
        const interval = setInterval(() => {
            const stillPresent = Boolean(getCookie(cookieName))
            if (!stillPresent) {
                setGiven(false)
                setShow(true)
            }
        }, 5000)

        return () => clearInterval(interval)
    }, [cookieName])


    const clearText = () => {
        const item = document.getElementById('palauteTextHomma')
        if (item) {
            item.value = ""
        }
        setPalaute("")
    }

    
    const handleSubmit = async () => {
        const TIMEOUT = 2000    
        if (given || getCookie(cookieName)) {
            setTimeout(() => {
                alert.show("Olet jo antanut palautetta", { type: "error", timeout: TIMEOUT })
            }, 1000)
            setShow(false)
            return
        }

        const body = {
            needsimproving: arvio === text1 ? true : false,
            ok: arvio === text2 ? true : false,
            good: arvio === text3 ? true : false,
            text: palaute
        }
        try {
            const config = {
                headers: { feedbackauth: `feedbackauth ${token}` }
            }
            await giveFeedBack(body, config)
            setCookie(cookieName, 'submitted', FEEDBACK_COOKIE_MAX_AGE)
            setGiven(true)
            setShow(false)
            clearText()
            alert.show("Palautettu", { type: "success", timeout: TIMEOUT })
        } catch (exception) {
            setShow(false)
            clearText()
            alert.show("Linkki on vanhentunut tai olet jo antanut palautteesi", { type: "error", timeout: TIMEOUT })
        }
        
    }
    

    return (
        <div className="palauteContainer">
            <p>Anna palautetta tuutorointiohjauksesta. Oliko jotain erityisen hyvää? Oliko jotain, mitä et pitänyt? Miten voisimme tehdä siitä paremman?</p> 
            <p>Palautteesi on tärkeä ja auttaa meitä kehittämään toimintaamme.</p>
            <div>
            {epaAsiallinenKaytos && (<a href="/epaasiallinen.pdf" download="epaasiallinen.pdf">
                Ohjeita tuutorin epäasialliseen käytökseen puuttumiseen. 
            </a>)}
    </div>
            <p></p>
            <label><Emoji emojicode="0x1F615" text={text1} arvio={arvio}></Emoji>
                <input disabled={!show} className="palauteRadios" onChange={() => setArvio(text1)} type="radio" checked={arvio === text1}></input>
            </label>
            <label>
                <Emoji emojicode="0x1F642" text={text2} arvio={arvio}></Emoji>
                <input disabled={!show} className="palauteRadios" onChange={() => setArvio(text2)} type="radio" checked={arvio === text2}></input>
            </label>
            <label>
                <Emoji emojicode="0x1F603" text={text3} arvio={arvio}></Emoji>
                <input disabled={!show} className="palauteRadios" onChange={() => setArvio(text3)} type="radio" checked={arvio === text3}></input>
            </label>
            <br></br>
            <br></br>

            <b>Anna palautetta:</b>
            <div className="textAreaCounter">{palaute.length} / {maxFeedBackLength}</div>
            <TextareaAutosize disabled={!show} id="palauteTextHomma" className="palauteTextArea"
                maxLength={maxFeedBackLength}
                placeholder="Mikä oli hyvää sessiossa? Oliko jotain parannettavaa? Saitko tarpeeksi tietoa ajankohtaisista aiheista?"
                type='text'
                onChange={({ target }) => setPalaute(target.value)}
            ></TextareaAutosize>
            <button disabled={!show} className="palauteButton" onClick={() => handleSubmit()}>Submit</button>
        </div>)
}

export default Palaute


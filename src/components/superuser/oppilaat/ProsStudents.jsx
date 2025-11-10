import { useState } from 'react';
import { countParticipation, countReturnedOccasions, lasnaOloLista, calcFeedBack, laskeKertyma, laskeSisallytysKertyma } from '../../../utils/functions';
import { v4 as uuidv4 } from 'uuid'
import { Link } from 'react-router-dom'
import { Table } from 'react-bootstrap'
//import StudentsSuperPro from '../../prouser/opiskelijatPage/StudentsSuperPro';




const Student = ({ student, group, trans, punaviher }) => {
    const [show, setShow] = useState(false)

    const eisuoritettuClass = punaviher ? "secondaryeisuoritettu-row infoText" : "eisuoritettu-row infoText"
    const suoritettuClass = punaviher ? "secondarysuoritettu-row infoText" : "suoritettu-row infoText"
    const participatedOccasion = (student, occasion) => {
        if (!occasion.suoritettu) {
            return (<div>-</div>)
        }
        let present = false
        const wasThere = occasion.paikalla.find(s => s.id === student.id)
        if (wasThere) {
            present = true
        }
        return (present ? <div className={suoritettuClass}>{trans['Paikalla']}</div> : <div className={eisuoritettuClass}>{trans['Poissa']}</div>)
    }
    const occasionReturned = (occasion) => {
        return (
            occasion.suoritettu ? <div className={suoritettuClass}>{trans['Palautettu']}</div> : <div className={eisuoritettuClass}>{trans['eipalautettu']}</div>
        )
    }

    const retrurnedOcc = countReturnedOccasions(group.occasions)
    const amount = countParticipation(student)
    const infoText = `${trans['Osallistunut']}: ${amount}/${retrurnedOcc}`
    return (
        <div className="studentContainer">
            <div className="studentInfoContainer hoverthis lightgray" onClick={() => setShow(!show)}>
                <div className="studentInfo">{student.name}</div>
                <div className="studentInfo">{infoText}</div>
            </div>
            {show &&
                <div className="studentInfoContainer">
                    <div className="studentInfo headers">{trans['Aihe2']}</div>
                    <div className="studentInfo headers">{trans['Tila']}</div>
                    <div className="studentInfo headers">{trans['Lasnaolo']}</div>
                </div>

            }
            {show &&
                group.occasions.map(o => (
                    <div key={uuidv4()} className="studentInfoContainer">
                        <div className="studentInfo extras"><Link to={`ohjauskerrat/${o.id}`} replace>{o.otsikko}</Link></div>
                        <div className="studentInfo extras">{occasionReturned(o)}</div>
                        <div className="studentInfo extras">{participatedOccasion(student, o)}</div>

                    </div>
                ))}
        </div>

    )
}

const ProsStudents = ({ group, showStudents, trans }) => {
    const [show, setShow] = useState(showStudents ? showStudents : false)
    const lasnaLista = lasnaOloLista(group.students, group.occasions)
    const infoText = `${trans['Palautukset']}: ${countReturnedOccasions(group.occasions)}`
    const feedBack = calcFeedBack(group.occasions)
    const punaviher = localStorage.getItem('colorscheme') === 'punaviher' ? true : false    
    return (
        <div >
            <div className="projuttu gray" onClick={(event) => setShow(!show)}>
                <div className="superproInfo">{group.name}</div>
                <div className="superproInfo">{trans[group.user.role.toUpperCase()]}</div>
                <div className="superproInfo">{infoText}</div>
                <div className="superproInfo">{trans['kestoOhjauskerrat']}: {laskeKertyma(group.occasions)} h</div>
                <div className="superproInfo">{trans['kestoSisallytysOhjauskerrat']}: {laskeSisallytysKertyma(group.occasions)} h</div>
                <div className="superproInfo">{trans['Kortteja']} {trans['Yht']} {group.occasions.length}</div>
                <Link to={`pdf/${group.id}`}><button className="btn btn-primary downloadPDF" onClick={(event) => {
                    event.stopPropagation(); // Stop event propagation to parent div
                    }}>{trans['Yhteenveto']}
                </button> </Link>
            </div>
            {show &&
                <Table bordered className="palauteTable">
                    <tbody>
                        <tr className="palauteHeader">
                            <td className="occasionAihe"><b>{trans['Vaatiikehittamista']}</b></td>
                            <td className="occasionAihe"><b>Ok</b></td>
                            <td className="occasionAihe"><b>{trans['Hyva']}</b></td>
                            <td className="occasionAihe"><b>{trans['Kaikkipalautteet']}</b></td>
                        </tr>
                        <tr className="palauteSubHeaders">
                            <td className="palauteNumbers">{feedBack.total === 0 ? 0 : ((feedBack.needsimproving / feedBack.total) * 100).toFixed(2)} %,</td>
                            <td className="palauteNumbers">{feedBack.total === 0 ? 0 : ((feedBack.ok / feedBack.total) * 100).toFixed(2)} %,</td>
                            <td className="palauteNumbers">{feedBack.total === 0 ? 0 : ((feedBack.good / feedBack.total) * 100).toFixed(2)} %,</td>
                            <td className="palauteNumbers">{feedBack.total}</td>
                        </tr>
                    </tbody>
                </Table>
            }

            {show && lasnaLista.map(student => (<Student key={uuidv4()} student={student} group={group} trans={trans} punaviher={punaviher}>
            </Student>))}
        </div>)
}

export default ProsStudents

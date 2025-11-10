import {React, useEffect, useState} from 'react'
import { Table } from 'react-bootstrap'
import { format, addMinutes, parseISO } from 'date-fns'
import { v4 as uuidv4 } from 'uuid'


const KirjauspohjaKerta = ({ kerta, trans, students }) => {
    const date = parseISO(kerta.date)
    const pvm = format(date, 'dd/MM')
    const alku = format(date, 'HH:mm')
    const laskutetaanSisallytetaan = kerta.kesto+kerta.sisallytysKesto
    const loppu = format(addMinutes(date, laskutetaanSisallytetaan), 'HH:mm')
    const [aiheet, setAiheet] = useState([])

    useEffect(() => {
        for (let i=0;i<kerta?.aiheet.length;i++) {
            for (let x=0;x<kerta?.aiheet[i].aiheet.length;x++) {
                if (kerta?.aiheet[i].aiheet[x].lapikayty)
                    setAiheet(aiheet => [...aiheet, kerta.aiheet[i].aiheet[x].aihe])
            }
        }
    }, [kerta?.aiheet])

   const conditionalHoursRender = () => {
    if (kerta.kesto === 0 && kerta.sisallytysKesto === 0) { // both were set to 0 due to being sick and someone else did your group, show only "laskutetaan 0 h"..
        return (<>{trans['hoursKesto']} <u>0</u>{" "}h <br />
        {trans['hoursSisallytysKesto']} <u>0</u> {" "}h</>);
    } else if (kerta.kesto !== 0 && kerta.sisallytysKesto !== 0) {
        return (
            <p>
                {trans['hoursKesto']} <u>{(kerta.kesto / 60).toFixed(2)}</u> {" "}h<br />
                {trans['hoursSisallytysKesto']} <u>{(kerta.sisallytysKesto / 60).toFixed(2)}</u> {" "}h
            </p>
        );
    } else if (kerta.kesto !== 0) {
        return (<>{trans['hoursKesto']} <u>{(kerta.kesto / 60).toFixed(2)}</u>{" "}h</>);
    } else {
        return (<p>{trans['hoursSisallytysKesto']} <u>{(kerta.sisallytysKesto / 60).toFixed(2)}</u> {" "}h</p>)
    }
};

    if (kerta.suoritettu) {
        return (
            <div>
                <i style={{ width: "100%" }}>{kerta.otsikko}</i>
                <Table bordered style={{ width: "100%", backgroundColor: "rgb(240,240,240)", paddingTop: 0, paddingBottom: 0 }}>
                    <tbody>
                        <tr>
                            <td className="kirjauspohjatd" style={{ padding: 0 }}>{trans['pvmppkk']}</td>
                            <td className="kirjauspohjatd" style={{ padding: 0 }}>{trans['klo']}</td>
                            <td className="kirjauspohjatd" style={{ padding: 0 }}>{trans['tunnit']}</td>
                            <td className="kirjauspohjatd" style={{ padding: 0 }}>{trans['Lasnaolo']}</td>
                        </tr>
                        <tr>
                            <td className="kirjauspohjatd"><b>{pvm}</b></td>
                            <td className="kirjauspohjatd"><b>{alku} - {loppu}</b></td>
                            <td className="kirjauspohjatd">{conditionalHoursRender()}</td>
                            <td className="kirjauspohjatd">{kerta.paikalla.length} / {students}</td>
                        </tr>
                        <tr>
                            <td className="kirjauspohjatd" style={{ padding: 0 }}></td>
                            <td className="kirjauspohjatd" colSpan="1" style={{ padding: 0 }}><u>{trans['AIHE']}</u></td>
                        </tr>
                        <tr>
                            <td colSpan="4" style={{ width: "100%" }}>
                            {aiheet.map(a => <p style={{ width: "100%" }} key={uuidv4()}>-{a}</p>)}
                            </td>
                        </tr>
                    </tbody>
                    
                </Table>
                <p></p>
            </div>
        )
    } 
}

export default KirjauspohjaKerta

import { Table } from 'react-bootstrap';

const KirjauspohjaKoulutukset = ({ trans, koulutus }) => {
    const koulutusKertaAika = (koulutus.actualizedBilling / 60).toFixed(2)
    const koulutusKerta = koulutus.tapahtuma
    const maxAika = koulutus.laskutus

    return (
        <div>
            <i style={{ width: "100%" }}>{koulutusKerta}</i>
            <Table bordered style={{ width: "100%", backgroundColor: "rgb(240,240,240)", paddingTop: 0, paddingBottom: 0 }}>
                <tbody>
                    <tr>
                        
                        <td className="kirjauspohjatd" style={{ padding: 0 }}>{trans['ToteutunutKesto']}</td>
                        <td className="kirjauspohjatd" style={{ padding: 0 }}>{trans['MaksimiKesto']}</td>
                    </tr>
                    <tr>
                        
                        <td className="kirjauspohjatd"><b>{koulutusKertaAika}</b>{" "}h</td>
                        <td className="kirjauspohjatd"><b>{maxAika}</b>{" "}h</td>
                    </tr>
                </tbody>
                
            </Table>
            <p></p>
        </div>
    )
}

export default KirjauspohjaKoulutukset;


import { Table } from 'react-bootstrap'
import {tekstuaalinenPalaute} from '../../utils/config'
const OccasionFeedBacks = ({ watch, palaute, trans }) => {
    //tuutori näkee omat tekstuaaliset palautteensa kun on kommentoitu yli. 
    //if (!watch) {
    //    return null
   // }
    if (!tekstuaalinenPalaute) {
        return null
    }
    const needsImp = palaute.needsimproving || 0
    const ok = palaute.ok || 0
    const good = palaute.good || 0
    const total = needsImp + ok + good

    return (
        <div>
            <Table bordered className="palauteTable">
                <tbody>
                    <tr>
                        <th className="palauteHeader" colSpan="4">{trans['Palautteet']} {trans['lukuina']}</th>
                    </tr>
                    <tr className="palauteSubHeader">
                        <td className="occasionAihe" ><b>{trans['Vaatiikehittamista']}</b></td>
                        <td className="occasionAihe"><b>Ok</b></td>
                        <td className="occasionAihe"><b>{trans['Hyva']}</b></td>
                        <td className="occasionAihe"><b>{trans['Yhteensa']} {trans['Palautteita']}</b></td>
                    </tr>
                    <tr >
                        <td className="palauteNumbers" >{needsImp === 0 ? 0 : (needsImp / total * 100).toFixed(2)} %</td>
                        <td className="palauteNumbers">{ok === 0 ? 0 : (ok / total * 100).toFixed(2)} %</td>
                        <td className="palauteNumbers">{good === 0 ? 0 : (good / total * 100).toFixed(2)} %</td>
                        <td className="palauteNumbers">{total}</td>
                    </tr>

                    <tr>
                        <th className="palauteHeader" colSpan="4">{trans['Tekstipalautteet']}</th>
                    </tr>
                    {palaute.feedbacktexts?.map((t, index) => <tr key={index}>
                        <td colSpan="4">{t}</td>
                    </tr>)}
                </tbody>
            </Table>
        </div>)
}

export default OccasionFeedBacks
import {Table } from 'react-bootstrap';

const KirjauspohjaSuunnitelmat = ({suunnitelma}) => {

return (
    <div>
        <Table bordered style={{ width: "100%", backgroundColor: "rgb(240,240,240)", paddingTop: 0, paddingBottom: 0 }}>
            <tbody>
                <tr>
                    <td className="kirjauspohjatd" style={{ padding: 0, paddingLeft: 10, textAlign: 'left', whiteSpace: "pre-wrap" }}>{suunnitelma}</td>
                </tr>
            </tbody>
            
        </Table>
        <p></p>
    </div>
)
}

export default KirjauspohjaSuunnitelmat;
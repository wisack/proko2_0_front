import React, { useState } from 'react';
import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Ohjauskerta = ({ occasion }) => {
    const [visible, setVisible] = useState(false)
    const label = visible ? 'Piilota' : 'Näytä'
    const variant = visible ? "danger" : "primary"

    return (
        <>
            <tr>
                <td>{occasion.otsikko}</td>
                <td>{occasion.muokkaus.length}</td>
                <td><Button variant={variant} onClick={() => setVisible(!visible)}>{label}</Button></td>
            </tr>
            {visible && (
                <>
                    {occasion.muokkaus.map((muokkaus, index) => (
                        <tr key={index}>
                            <td colSpan="2" style={{ backgroundColor: "rgb(242,242,242)", borderTop: 0 }}>{muokkaus.teksti}</td>
                            <td style={{ backgroundColor: "rgb(242,242,242)", borderTop: 0 }}><Link to={`/muokatutkortit/${muokkaus.id}`}><Button variant="info">Katso kortti</Button></Link></td>
                        </tr>
                    ))}
                </>
            )}
        </>
    )
}

export default Ohjauskerta
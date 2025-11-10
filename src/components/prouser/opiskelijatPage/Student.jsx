import React, { useEffect, useState } from 'react'
import { Table, Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import Present from './Present'
import { lasnaOloLista, clearOccasionModifications } from '../../../utils/functions'


const Student = ({ students, occasions, trans }) => {
    const [lista, setLista] = useState([])
    useEffect(() => {
        const paikallaLista = lasnaOloLista(students, occasions)
        setLista(paikallaLista)
    }, [students, occasions])

    //Clear card modifications if card is not modified already, same thing as ohjauskerta.js
    const OnOccasionClick = (occasion) => {
        if(!occasion.muokattu){
            clearOccasionModifications(occasion); //remove modification done to the card in the modify card view
        }
    }
    
    return (
        <div>
            <Container fluid="md">
                <Table bordered responsive className="studentsBackground">
                    <tbody>
                        <tr className="justify-content-md-center"><td style={{ border: 0 }}><h2>{trans['Opiskelijat']}</h2></td></tr>
                        <tr>
                            <td id="studentName">
                                {trans['Nimi']}
                            </td>
                            {occasions.map((occasion, index) => (
                                <td key={index} className="opinnotTdAihe" onClick={it => OnOccasionClick(occasion)}><Link to={`ohjauskerrat/${occasion.id}`} replace>{occasion.otsikko}</Link></td>
                            )
                            )}
                        </tr>
                        {lista.map(student => (
                            <tr key={uuidv4()}>
                                <td >{student.name}</td>
                                {student.ohjauskerrat.map((kerta, index) => (
                                    <Present kerta={kerta} key={index} />
                                )
                                )}
                            </tr>
                        )
                        )}
                    </tbody>
                </Table>
            </Container>
        </div>
    )
}
export default Student

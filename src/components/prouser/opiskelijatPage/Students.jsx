import React, { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import Kirjauspohja from './Kirjauspohja'
import Student from './Student' // Bugged component, not used currently
import Loading from '../../subcomponents/Loading'
import { connect } from 'react-redux'

const Students = ({ trans, ...props }) => {
    const [students, setStudents] = useState(null)
    const [occasions, setOccasions] = useState(null)
    const [loading, setLoading] = useState(true)

 

    useEffect(() => {
        const group = props.students
        
        if (group.students) {
            
            setStudents(group.students)
        }
        if (group.occasions) {
            
            setOccasions(group.occasions)
        }
        
        setLoading(false)
    }, [props.students])

    return (
        <div>
            {loading ? <Loading loading={loading} /> : <Container className="rootDiv students-container"> <Kirjauspohja occasions={occasions} trans={trans} students={props.studentCount} user={props.students.user} /></Container>}
        </div>
    )
}

export default Students
/*
const mapDispatchToProps = {

}
const mapStateToProps = (state) => {
    return {
        group: state.group
    }
}
const connectedStudents = connect(mapStateToProps, mapDispatchToProps)(Students)

export default connectedStudents
*/


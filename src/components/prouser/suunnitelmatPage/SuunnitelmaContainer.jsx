import React, { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import SuunnitelmaPohja from './SuunnitelmaPohja'
//import Koulutukset from './Koulutukset'
import Loading from '../../subcomponents/Loading'
import { connect } from 'react-redux'

const Students = ({ trans, ...props }) => {
    const [students, setStudents] = useState(null)
    const [occasions, setOccasions] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const group = props.group
        if (group.students) {
            setStudents(group.students)
        }
        if (group.occasions) {
            setOccasions(group.occasions)
        }
        setLoading(false)
    }, [props.group])

    return (
        <div>
            {loading ? <Loading loading={loading} /> : <Container className="rootDiv students-container"><SuunnitelmaPohja occasions={occasions} trans={trans} students={props.studentCount} user={props.user} /> </Container>}
        </div>
    )
}
const mapDispatchToProps = {

}
const mapStateToProps = (state) => {
    return {
        group: state.group
    }
}
const connectedStudents = connect(mapStateToProps, mapDispatchToProps)(Students)
export default connectedStudents
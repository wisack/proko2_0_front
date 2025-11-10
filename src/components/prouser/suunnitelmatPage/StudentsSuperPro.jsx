import React, { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import Kirjauspohja from './Kirjauspohja'
import Student from './Student'
import Loading from '../../subcomponents/Loading'


const StudentsSuperPro = ({ group, trans }) => {
    const [students, setStudents] = useState(null)
    const [occasions, setOccasions] = useState(null)
    const [studentCount, setStudentCount] = useState(0)
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)

    useEffect(() => {
        
        if (group) {
            setStudents(group.students)
            setStudentCount(group['students'].length)
            setOccasions(group.occasions)
            setUser(group.user)
        }
        setLoading(false)
    }, [group])



    return (
        <div>
            {loading ? <Loading loading={loading} /> : <Container className="rootDiv students-container"><Student students={students} occasions={occasions} trans={trans} /> <Kirjauspohja occasions={occasions} trans={trans} students={studentCount} user={user} /></Container>}
        </div>
    )
}

export default StudentsSuperPro
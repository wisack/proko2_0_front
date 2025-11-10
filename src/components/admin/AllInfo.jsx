import React, { useState, useEffect } from 'react'
import adminService from '../../services/admin.js'
import { Table, Container, Row, Col, Button, Form } from 'react-bootstrap'
import InlineLoading from "../subcomponents/NicerLoading.jsx"


const AllInfo = ({ allUsers, setAllUsers, isLoading }) => {
    const [users, setUsers] = useState(allUsers)
    const [filter, setFilter] = useState("")
    const [tieteenAla, setTieteenAla] = useState("Kaikki")

    useEffect(() => {
        setUsers(allUsers)
    }, [allUsers])

    const handleFilterChange = (event) => {
        setFilter(event.target.value)
    }
    const handleSpeciality = async (user) => {
        let isSpecial
        if (user.special === "dekaani") {
            isSpecial = ""
        } else if (user.special === "") {
            isSpecial = "dekaani"
        }
        const specialUser = { ...user, special: isSpecial }
        const savedUser = await adminService.speciality(specialUser)
        setUsers(users.map(u => u.username === savedUser.username ? savedUser : u))
    }

    const removeUser = (deleteUser) => {
        const ok = window.confirm(`Tahdotko poistaa käyttäjän ${deleteUser.name}`)

        if (ok) {
            adminService.removeUser(deleteUser).then(
                setAllUsers(users.filter(user => user.id !== deleteUser.id))
            )
        }
    }

    const resetPassword = (resetUser) => {
        const ok = window.confirm(`Tahdotko nollata käyttäjän ${resetUser.name} salasanan?`)
        if (ok) {
            adminService.resetPassword(resetUser).then(
                window.alert(`${resetUser.name} salasana nollattu onnistuneesti!`)
            )
        }
    }

    const resetDatabase = () => {
        const ok = window.confirm("Tahdotko alustaa tietokannan? Alustaessa kaikki pienryhmät ja käyttäjät häviävät.")
        if (ok) {
            adminService.removeAll().then(
                setUsers([])
            )
        }
    }
    
    /*
    //@Used to convert database models to new models
    //@This should have no use case after 2022 since we will remove old model scema after
    //@REMOVE THIS
    const convertDatabase = () => {
        const ok = window.confirm("Muuta vanha tietokanta mallin data uuteen")
        if(ok){
            adminService.convertOldModelDataAndRemove();
        }
    }
    */
    
    //@Used to archive current groups and cards
    const archiveDatabase = () => {
        const ok = window.confirm("Haluatko päivittää tietokannan arkiston?");
        if(ok){
            adminService.archiveCurrentGroups().then(
                window.alert("Tietokanta arkistoitu")
            );
        }
    }

    const scienceStyle = (user) => {
        if (user.science === "International students") {
            if (user.role === "superpro") {
                return { backgroundColor: "rgba(180, 80, 220, 0.5)" }
            }
            return { backgroundColor: "rgba(180, 80, 220, 0.3)" }
        } else if (user.science === "Tietotekniikka") {
            if (user.role === "superpro") {
                return { backgroundColor: "rgba(51, 51, 204, 0.5)" }
            }
            return { backgroundColor: "rgba(51, 51, 204, 0.3)" }
        } else if (user.science === "Sähkötekniikka") {
            if (user.role === "superpro") {
                return { backgroundColor: "rgba(51, 153, 51, 0.5)" }
            }
            return { backgroundColor: "rgba(51, 153, 51, 0.3)" }
        } else {
            if (user.role === "superpro") {
                return { backgroundColor: "rgba(255, 153, 102, 0.5)" }
            }
            return { backgroundColor: "rgba(255, 153, 102, 0.3)" }
        }
    }

    const usersByScience = tieteenAla === "Kaikki" ?
        users :
        users.filter(u => u.science === tieteenAla)

    const usersToShow = filter.length === 0 ?
        usersByScience :
        usersByScience.filter(u => u.name.toLowerCase().indexOf(filter.toLowerCase()) >= 0)


    
    return (
        <div>
            <Container>
                <Row style={{ alignItems: "center" }}>
                    <Col>
                        nimen perusteella:
                    </Col>
                    <Col>
                        Yhteensä <b>{users.length}</b> käyttäjää
                    </Col>
                    <Col>

                    </Col>
                </Row>
                <Row style={{ alignItems: "center", verticalAling: "middle", marginBottom: 5 }}>
                    <Col>
                        <input
                            type='text'
                            value={filter}
                            onChange={handleFilterChange}
                            placeholder="Matti Meikäläinen"
                            style={{ width: 250 }}
                        />
                    </Col>
                    <Col>
                        <Form.Group label="Tieteenala" style={{ width: 200, marginBottom: 0 }}>
                            <Form.Control as="select" onChange={event => setTieteenAla(event.target.value)}>
                                <option value="Kaikki">Kaikki</option>
                                <option value="Tietotekniikka">Tietotekniikka</option>
                                <option value="Sähkötekniikka">Sähkötekniikka</option>
                                <option value="Tietojenkäsittelytiede">Tietojenkäsittelytiede</option>
                                <option value="International students">International students</option>
                            </Form.Control>
                        </Form.Group>
                    </Col>
                    <Col>
                        <Button variant="danger" onClick={() => { resetDatabase() }}>Alusta tietokanta</Button>
                    </Col>
                    <Col>
                        <Button variant="danger" onClick={() => { archiveDatabase() }}>Arkistoi tietokanta</Button>
                    </Col>
                </Row>
                <InlineLoading isLoading={isLoading} title={"haetaan käyttäjiä"}/>
                {!isLoading && 
                 <Table className="adminTable">
                     <thead>
                         <tr>
                             <th>#</th>
                             <th>Nimi</th>
                             <th>Käyttäjätunnus</th>
                             <th>Tieteenala</th>
                             <th>Rooli</th>
                         </tr>
                     </thead>
                     <tbody>
                         {usersToShow.sort((a, b) => a.science?.localeCompare(b.science)).map((user, index) => (
                             <tr key={index} style={scienceStyle(user)}>
                                 <td>{index + 1}</td>
                                 <td>{user.name}</td>
                                 <td>{user.username}</td>
                                 <td>{user.science !== "International students" ? user.science : user.intScience}</td>
                                 <td>{(user.role)?.toUpperCase()}</td>
                                 <td>
                                     <Button variant="danger" onClick={() => removeUser(user)}>Poista</Button>
                                     <Button variant="info" style={{ marginLeft: 10 }} onClick={() => resetPassword(user)}>Nollaa salasana</Button>
                                     {user.role === "superpro" && <Button variant="secondary" style={{ marginLeft: 10 }} onClick={() => handleSpeciality(user)}>{user?.special ? "special" : "basic"}</Button>}
                                 </td>
                             </tr>
                         )
                                                                                             )}
                         <tr><td></td></tr>
                     </tbody>
                 </Table>
                }
            </Container>
        </div>
    )
}

export default AllInfo

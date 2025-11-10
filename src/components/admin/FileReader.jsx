import React, { useState, useEffect } from 'react'
import CSVReader from 'react-csv-reader'
import { Table, Container, Row, Col, Button, Form } from 'react-bootstrap'
import { create } from '../../services/groups'
import userService from '../../services/user'
import { v4 as uuidv4 } from 'uuid'
import adminService from '../../services/admin'
import { getDegrees } from "../../services/degree";
import {ModalLoading} from "../subcomponents/NicerLoading.jsx"


const FileReader = ({ setAllUsers }) => {
    const [pienryhmat, setPienryhmat] = useState([])
    const [tieteenAla, setTieteenAla] = useState("Tietotekniikka")
    const [loading, setLoading] = useState(false)
    const [lang, setLang] = useState("fi")
    const [intSpecial, setIntSpecial] = useState("")
    const [users_toCreate, setUsers_toCreate] = useState(0)
    const [users_created, setUsers_created] = useState(0)
    const [groups_toCreate, setGroups_toCreate] = useState(0)
    const [groups_created, setGroups_created] = useState(0)
    const [rows, setRows] = useState([]);       // Candidate programs
    const [intRows, setIntRows] = useState([]); // International programs

    useEffect(() => {
        const fetchNames = async () => {
        try {
        const data = await getDegrees();
        setRows(data.filter((d) => !d.intScience));  
        setIntRows(data.filter((d) => d.intScience));  
        } catch (error) {
        console.error("Error fetching names:", error);
        }
    };
    fetchNames();
    }, []);

    useEffect(() => {
        setIntSpecial((intSpecial) => {
            if (tieteenAla==="International students") {
              return intSpecial;
            } else {
              return "";
            }
          });
        setLang((lang) => {
            if (tieteenAla==="International students") {
                return "en";
            } else {
                return lang;
            }
        })
    }, [tieteenAla])

    const getLoadingTitle = () => {
        if(users_toCreate === users_created)
            return `Luodaan pienryhmiä ${groups_created} / ${groups_toCreate}`;

        return `Luodaan käyttäjiä ${users_created} / ${users_toCreate}`;
    }
    // updates the allusers data
    const getNewData = async () => {
        const newUsers = await adminService.getAll()
        setAllUsers(newUsers)
    }

    const readData = (data, fileInfo) => {
        data.forEach(pienryhma => {
            if (pienryhma.opiskelijat) {
                pienryhma.opiskelijat = pienryhma.opiskelijat.split("/")
            } else {
                // pienryhma.opiskelijat = ["SUPERPRO"] 
                pienryhma.opiskelijat = []

            }
        })
        setPienryhmat(data)
    }

    const papaparseOptions = {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        transformHeader: header => header.toLowerCase().replace(/\W/g, "_")
    };

    const eraseGroups = (event) => {
        event.preventDefault()
        setPienryhmat([])
    }

    const createGroups = async (groups, event) => {
        setLoading(true)
        
        const date = new Date()
        event.preventDefault()

        const formUserName = (proname) => {
            //  funktio hoitaa käyttäjänimen muodostamisen ja estää sivun kaatumisen siinä 
            // erikoisessa tapauksessa että nimi on yksiosainen eikä tyyppiä Etunimi Sukunimi
            let name
            const nameArr = proname.split(" ")
            if (nameArr.length <= 1) {
                name = `${nameArr[0].charAt(0).toLowerCase()}${nameArr[0].substring(1, 12).replace("-", "").replace(/ä/g, "a").replace(/ö/g, "o")}${date.getFullYear() % 100}`
                return name.toLowerCase()
            }
            name = `${nameArr[0].charAt(0).toLowerCase()}${(nameArr[1]).toLowerCase().replace("-", "").replace(/ä/g, "a").replace(/ö/g, "o").substring(0, 12)}${date.getFullYear() % 100}`
            return name.toLowerCase()
        }

        let createdUsers = []
        let createdGroups = []
        let groupsToCreate = []; 
        
        setUsers_toCreate(groups.length);
        setGroups_created(0);
        
        for(let group of groups) {
            const userName = formUserName(group.ohjaaja)
            let user = {
                science: tieteenAla,
                username: userName,
                name: group.ohjaaja,
                role: group.rooli,
                intScience: intSpecial,
                language: lang
            }
            
            const newUser = await userService.register(user)
            createdUsers.push({user: newUser, group: group})

            setUsers_created(createdUsers.length);
            
            if (newUser.role === 'superpro' || newUser.role === 'admin') { continue; }
            groupsToCreate.push({user: newUser, group: group})
        }
        
        setUsers_created(groups.length)
        setGroups_toCreate(groupsToCreate.length)
        
        for(let createdUser of groupsToCreate){
            const newUser = createdUser.user
            
            const group = createdUser.group
            
            let newGroup = {
                students: group.opiskelijat,
                user: newUser
            }
            createdGroups.push(create(newGroup))
        }
        let createdCount = 0;
        for(let it of createdGroups){
            await it
            createdCount ++;
            
            setGroups_created(createdCount);
        }
        //}
        //----------------------------------------
        //----------------------------------------
        getNewData()
        setLoading(false)
    }

    const intStudents = () => {
        return (
            <Form.Group label="Tieteenala">
                        <Form.Control as="select" className="scienceForm mx-auto" onChange={event => setIntSpecial(event.target.value)}>
                            <option value="">Ei valintaa</option>
                            {intRows.map((row) => (
                            <option key={row.id} value={row.science}> {row.science} </option>
                            ))}
                        </Form.Control>
            </Form.Group>   
        )
    }

    return (
        <Container className="textCenter">
            <CSVReader
                accept=".csv"
                cssClass="react-csv-input"
                label="Valitse CSV tiedosto sisältäen tieteenalan pienryhmäohjaajat ja SUPERPRO"
                onFileLoaded={readData}
                parserOptions={papaparseOptions}
            />
            <ModalLoading isLoading={loading} title={getLoadingTitle()}/>
            <div style={{ textAlign: "center" }}>
                <form className="groupForm">
                    <Form.Group label="Tieteenala">
                        <Form.Control as="select" className="scienceForm mx-auto" onChange={event => setTieteenAla(event.target.value)}>
                            <option value="None">Ei valintaa</option>
                            {rows.map((row) => (
                            <option key={row.id} value={row.science}> {row.science} </option>
                            ))}
                            <option key="International students" value="International students"> International students </option>
                            
                        </Form.Control>
                    </Form.Group>
                    {tieteenAla==="International students" ? intStudents() : null}
                    <Row xs={6}>
                        {pienryhmat.map(pienryhma => (
                            <Col key={uuidv4()}>
                                <Table bordered hover style={{ backgroundColor: "rgba(242,242,242, 0.4)" }}>
                                    <tbody>
                                        <tr><td style={{ backgroundColor: "rgb(242,242,242)" }}><b>{pienryhma.ohjaaja}</b></td></tr>
                                        {pienryhma.opiskelijat.map(opiskelija => (
                                            <tr key={uuidv4()}>
                                                <td>{opiskelija}</td>
                                            </tr>
                                        )
                                        )}
                                    </tbody>
                                </Table>
                            </Col>
                        ))}
                    </Row>
                    {pienryhmat.length > 0 &&
                        <>
                            <Button className="twoButtons" variant="success" onClick={(event) => createGroups(pienryhmat, event)}>Luo pienryhmät</Button>
                            <Button className="twoButtons" variant="danger" onClick={(event) => eraseGroups(event)}>Peruuta</Button>
                        </>}
                </form>
            </div>
        </Container>
    );
}

export default FileReader

import React, { useState, Fragment, useEffect } from 'react'
import { Table, Container, Button } from 'react-bootstrap'
import { useAlert } from 'react-alert'
import { IoMdTrash } from "react-icons/io"
import { lasnaOloLista } from '../../utils/functions'
import { v4 as uuidv4 } from 'uuid'

const GroupEdit = ({ group, updateGroup, trans }) => {
    const [students, setStudents] = useState(group?.students || [])
    const [visible, setVisible] = useState(false)
    const [newStudents, setNewStudents] = useState([])
    const [removedStudents, setremovedStudents] = useState([])
    const punaviher = localStorage.getItem('colorscheme') === 'punaviher' ? true : false


    useEffect(() => {
        setStudents(group?.students || [])
    }, [group])

    const alert = useAlert()
    const lasnaLista = lasnaOloLista(group.students, group.occasions)

    const addStudent = (event) => {
        event.preventDefault()
        setNewStudents(newStudents.concat({ name: '' }))
    }

    const handleInput = (event, index) => {
        const values = [...newStudents]
        values[index].name = event.target.value
        setNewStudents(values)
    }

    const deleteStudent = (student, index, string) => {
        if (string === "students") {
            if (!removedStudents.includes(student)) {
                setremovedStudents(removedStudents.concat(student))
                setStudents(students.filter(s => s.id !== student.id))
            }
        } else {
            const values = [...newStudents]
            values.splice(index, 1)
            setNewStudents(values)
        }
    }

    const submitGroup = (event) => {
        event.preventDefault()
        for (let i = 0; i < newStudents.length; i++) {
            if (newStudents[i].name === "") {
                return alert.show(`${trans['Opiskelijallaoltavanimi']}!`, { type: "error", timeout: 2000 })
            }
        }
        const body = {
            students: students,
            addStudents: newStudents,
            removeStudents: removedStudents,
        }
        updateGroup(body)
        setNewStudents([])
        setremovedStudents([])
        alert.show(`${trans['Pienryhma']} ${trans['paivitetty']}!`, { type: "success", timeout: 2000 })
    }

    const paikalla = (array) => {
        let maara = 0
        array.forEach(ohjauskerta => {
            if (ohjauskerta.paikalla) {
                maara += 1
            }
        })
        return `${maara}/${array.length}`
    }

    if (visible) {
        return (
            <form onSubmit={(event) => { submitGroup(event); setVisible(!visible) }}>
                <Container className="supergroups-container">
                    <Table className="mx-auto" style={{ width: 325, backgroundColor: "rgba(242,242,242, 0.4)" }} bordered>
                        <tbody>
                            <tr>
                                <td><b>{trans['ryhmassasiOn']} {students.length + newStudents.length} {trans['opiskelijaa']}</b></td>
                                <td>{trans['Poista']} {trans['opiskelija']}</td>
                            </tr>
                            {students.map((student, i) => (
                                <tr key={uuidv4()}>
                                    <td>{student.name}</td>
                                    <td className="text-center"><Button type="button" className="edit-btn-circle" variant={punaviher ? "secondary" : "danger"} onClick={() => deleteStudent(student, i, "students")}><IoMdTrash /></Button></td>
                                </tr>
                            )
                            )}
                            {newStudents.map((newStudent, index) => (
                                <Fragment key={index}>
                                    <tr>
                                        <td>
                                            <input
                                                value={newStudent.name}
                                                type="text"
                                                name="name"
                                                id="name"
                                                placeholder={trans['etunimisukunimi']}
                                                onChange={event => handleInput(event, index)}
                                            />
                                        </td>
                                        <td className="text-center">
                                            <Button className="edit-btn-circle"
                                                type="button" variant={punaviher ? "secondary" : "danger"} onClick={() => deleteStudent(newStudent, index, "addstudents")}> <IoMdTrash /> </Button>
                                        </td>
                                    </tr>
                                </Fragment>
                            )
                            )}
                            <tr>
                                <td style={{ border: 0 }}>
                                    <Button type="button" variant={punaviher ? "primary" : "success"} onClick={(event) => addStudent(event)}>{trans['Lisaa']} {trans['opiskelija']}</Button>
                                </td>
                            </tr>
                        </tbody>
                    </Table>
                    <div style={{ textAlign: "center" }}>
                        <Button type="button" style={{ marginRight: 5 }} onClick={() => { setStudents(group.students); setNewStudents([]); setVisible(!visible); setremovedStudents([]); window.scrollTo(0, 0) }}>{trans['Peruuta']}</Button>
                        <Button type="submit" variant={punaviher ? "primary" : "success"}>{trans['Tallenna']}</Button>
                    </div>
                </Container>
            </form>
        )
    }
    return (
        <div>
            <Container className="supergroups-container">
                <Table className="mx-auto" style={{ width: 325, backgroundColor: "rgba(242,242,242, 0.4)", borderRadius: 5 }} bordered>
                    <tbody>
                        <tr>
                            <td><b>{trans['ryhmassasiOn']} {group.students.length} {trans['opiskelijaa']}</b></td>
                            <td>{trans['Ohjauskerrat']}</td>
                        </tr>
                        {lasnaLista.map(student => (
                            <tr key={uuidv4()}>
                                <td>{student.name}</td>
                                <td className="text-center">{paikalla(student.ohjauskerrat)}</td>
                            </tr>
                        )
                        )}
                    </tbody>
                </Table>
                <div style={{ textAlign: "center" }}>
                    <Button onClick={() => setVisible(!visible)}>{trans['Muokkaa']}</Button>
                </div>
            </Container>
        </div>
    )

}

export default GroupEdit
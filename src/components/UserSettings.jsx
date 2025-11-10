import { useState } from 'react'
import { Table, Container, Button, Row, Col, Form } from 'react-bootstrap'
import 'react-circular-progressbar/dist/styles.css'
import userService from '../services/user'
import { useAlert } from 'react-alert'
import { IoMdPeople } from 'react-icons/io'

import CircularProgressBar from './subcomponents/CircularProgressBar'
import { getProRoles, getAccesibleStyle} from '../utils/functions'
import { useEffect } from 'react'


const UserSettings = ({ user, occasions, groups, trans, textFieldSizes }) => {
    const [password, setPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [newPasswordAgain, setNewPasswordAgain] = useState('')
    const [color, setColor] = useState('normal')
    const alert = useAlert()
    const proRoles = getProRoles()
    const userGroups = groups ? groups : []
    const punaviher = localStorage.getItem('colorscheme') === 'punaviher' ? true : false

    const text_accepted = getAccesibleStyle("text_accepted", punaviher)
    const text_error = getAccesibleStyle("text_error", punaviher)

    useEffect(() => {
        const color = localStorage.getItem('colorscheme')
        if (color === 'punaviher') {
            setColor('adjusted')
        } else {
            setColor('normal')
        }
    }, [])

    const changePassword = async () => {
        const newUser = {
            ...user,
            oldPassword: password,
            newPassword: newPassword
        }
        try {
            await userService.update(newUser)
            setPassword('')
            setNewPassword('')
            setNewPasswordAgain('')
            alert.show(trans['salasananvaihtoviesti'], { type: "success", timeout: 2000 })
        } catch (exception) {
            alert.show(exception.response.data.error, { type: "error" })
        }
    }

    const PasswordButton = () => {
        if (newPassword.length >= 6 && password.length > 0 && newPassword === newPasswordAgain) {
            return (
                <Button onClick={() => changePassword()}>{trans['vaihdasalasana']}</Button>
            )
        } else {
            return (
                <Button disabled>{trans['vaihdasalasana']}</Button>
            )
        }
    }
    const toggleColorscheme = () => {
        const colors = localStorage.getItem('colorscheme')
        if (colors === 'punaviher') {
            setColor('normal')
            localStorage.setItem('colorscheme', 'normal')
        } else {
            setColor('adjusted')
            localStorage.setItem('colorscheme', 'punaviher')
        }
    }

    return (
        <Container className="rootDiv">
            {proRoles?.includes(user?.role) && <CircularProgressBar occasions={occasions} styleInfo={'bigicons'} trans={trans} user={user} ></CircularProgressBar>}
            {user.role === "superpro" && (
                <div className="text-center">
                    <IoMdPeople style={{ width: 100, height: 100, marginTop: -5 }} /> <p style={{ fontSize: 24 }}>{trans['Yhteensa']} {userGroups.length} {trans['pienryhmaa']}</p>
                </div>
            )}

            <Row style={{ marginTop: 20 }}>
                <Col xs={12} md={6}>
                    <Table className="userTable">
                        <tbody>
                            <tr>
                                <td>{user.username}</td>
                            </tr>
                            <tr>
                                <td>{user.name}</td>
                            </tr>
                            <tr>
                                <td>{trans[user.science] ? trans[user.science] : user.science}</td>
                            </tr>
                            <tr>
                                <td>{user.special === 'dekaani' ? trans['dekaani'] : trans[user.role]}</td>
                            </tr>
                            <tr>
                                <td>{trans['yliopisto']}</td>
                            </tr>
                        </tbody>
                    </Table>
                </Col>
                <Col>
                    <Form>
                        <Table className="userTable">
                            <tbody>
                                <tr>
                                    <td><h2>{trans['vaihdasalasana']}</h2></td>
                                </tr>
                                <tr>
                                    <td style={{ paddingBottom: 0 }}>
                                        <input
                                            type="password"
                                            autoComplete="off"
                                            value={password}
                                            maxLength={textFieldSizes.headers}
                                            onChange={({ target }) => setPassword(target.value)}
                                            placeholder={"  " + trans['vanhasalasana']}
                                        />
                                        <p style={{ marginBottom: 0 }}>
                                            <small>{trans['vanhasalasana']} {trans['tahan']}</small>
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ paddingBottom: 0, paddingTop: 0 }}>
                                        <input
                                            type="password"
                                            autoComplete="off"
                                            value={newPassword}
                                            maxLength={textFieldSizes.headers}
                                            onChange={({ target }) => setNewPassword(target.value)}
                                            placeholder={"  " + trans['uusisalasana']}
                                        />
                                        <p style={{ marginBottom: 0 }}>{
                                            (newPassword.length >= 6 ?
                                             <small className={text_accepted}>{trans['salasanaOhje']}</small> :
                                             <small className={text_error}>{trans['salasanaOhje']}</small>
                                            )}
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ paddingBottom: 0, paddingTop: 0 }}>
                                        <input
                                            type="password"
                                            autoComplete="off"
                                            value={newPasswordAgain}
                                            maxLength={textFieldSizes.headers}
                                            onChange={({ target }) => setNewPasswordAgain(target.value)}
                                            placeholder={"  " + trans['uusisalasana']}
                                        />
                                        <p style={{ marginBottom: 0 }}>
                                            {(newPassword.length > 0 && newPassword === newPasswordAgain) ?
                                             <small className={text_accepted}>{trans['salasanaTasmays']}</small> :
                                             <small className={text_error}>{trans['salasanaTasmays']}</small>}
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ paddingTop: 0 }}><PasswordButton /></td>
                                </tr>
                            </tbody>
                        </Table>
                    </Form>
                </Col>
                <Table className="colorTable">
                    <thead>
                        <tr>
                            <td colSpan='5'><h4>{trans['Varit']}</h4></td>
                        </tr>
                        <tr>
                            <td colSpan='5'>{trans['variInfo']}</td>
                        </tr>
                        <tr></tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td >
                                <button className="colorButton" onClick={() => toggleColorscheme()}>{color}</button>
                            </td>
                            <td className={getAccesibleStyle("bg_accepted", punaviher)}></td>
                            <td className={getAccesibleStyle("bg_error", punaviher)}></td>
                            <td className={getAccesibleStyle("suoritettu_row", punaviher)}></td>
                            <td className={getAccesibleStyle("ei_suoritettu_row", punaviher)}></td>
                        </tr>
                        <tr><td></td></tr>


                    </tbody>
                </Table>
            </Row>
        </Container>
    )
}

export default UserSettings

import { Nav, Navbar, NavItem, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { IoMdArrowBack } from "react-icons/io"
import NavbarLogo from '../Navbar.png'
import NavBarDropDown from './subcomponents/NavBarDropDown'
import TokenTimeCounter from './subcomponents/TokenTimeCounter'
import { useState, useEffect } from 'react'
import {getSuunnitelmatToggle} from '../services/plans'

const NavBar = ({ user, handleLogout, handleRefresh, tokenTime, langHandler, trans }) => {
    const basicUsers = ['pro', 'fmpro', 'kummi']
    const basicUser = basicUsers.includes(user?.role)
    const superUsers = ['admin', 'superpro']
    const superUser = superUsers.includes(user?.role)
    const [koulutuksetToggle, setKoulutuksetToggle] = useState(false)

    useEffect(() => {
        const fetchToggle = async () => {
            try {
                const toggle = await getSuunnitelmatToggle(user.role)
                setKoulutuksetToggle(toggle.suunnitelmatToggle)
            } catch (error) {
                console.error('Error fetching suunnitelmat toggle:', error)
            }
        }
        fetchToggle()
    }, [])

    return (
        <Navbar id="baseNavBar" collapseOnSelect expand="md" bg="light" variant="light" fixed="top">
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <img src={NavbarLogo} onClick={() => window.scroll(0, 0)} alt="webisite logo" />
            <div className="counterMobileview">
                <TokenTimeCounter user={user} handleLogout={handleLogout} handleRefresh={handleRefresh} tokenTime={tokenTime} trans={trans}></TokenTimeCounter>
            </div>

            <Button variant="light" className="backbutton" onClick={() => window.history.back()}>< IoMdArrowBack /></Button>
            <Navbar.Collapse id="responsive-navbar-nav">
                <Nav className="mr-auto" defaultActiveKey="1">
                    <NavItem>
                        {user?.role === 'admin' && <Nav.Link className="link" as={Link} to="/" replace>Ohjaajat</Nav.Link>}
                    </NavItem>
                    <NavItem>
                        {user?.role === 'admin' && <Nav.Link className="link" as={Link} to="/luopienryhmat" replace>Luo pienryhmiä</Nav.Link>}
                    </NavItem>
                    <NavItem>
                        {user?.role === 'admin' && <Nav.Link className="link" as={Link} to="/collisions" replace>Collisions</Nav.Link>}
                    </NavItem>
                    <NavItem>
                        {user?.role === 'admin' && <Nav.Link className="link" as={Link} to="/konfiguraatio" replace>Konfiguraatio</Nav.Link>}
                    </NavItem>
                    <NavItem>
                        {user?.role === 'superpro' && <Nav.Link eventKey="1" as={Link} className="link" to="/pienryhmat" replace>{trans['Pienryhmat']}</Nav.Link>}
                    </NavItem>
                    <NavItem>
                        {user?.role === 'superpro' && <Nav.Link eventKey="2" as={Link} className="link" to="/oppilaat" replace>{trans['Opiskelijat']}</Nav.Link>}
                    </NavItem>
                    <NavItem>
                        {basicUser && <Nav.Link eventKey="1" as={Link} className="link" to="/ohjauskerrat" replace>{trans['Ohjauskerrat']}</Nav.Link>}
                    </NavItem>
                    <NavItem>
                        {basicUser && <Nav.Link eventKey="2" as={Link} className="link" to="/opiskelijat" replace>{trans['Yhteenveto']}</Nav.Link>}
                    </NavItem>
                    <NavItem>
                        {superUser && <Nav.Link eventKey="3" className="link" as={Link} to="/muokatutkortit" replace>{trans['Muokkaukset']}</Nav.Link>}
                    </NavItem>
                    <NavItem>
                        {superUser && <Nav.Link eventKey="4" className="link" as={Link} to="/yhteenveto" replace>{trans["Yhteenveto"]}</Nav.Link>}
                    </NavItem>
                    <NavItem>
                        {user?.role === 'superpro' && user.special === "dekaani" && <Nav.Link eventKey="6" as={Link} className="link" to="/special" replace>Special</Nav.Link>}
                    </NavItem>
                    <NavItem>
                        <Nav.Link eventKey="7" as={Link} className="link" to="/ilmoitukset" replace>{trans['Ilmoitukset']}</Nav.Link>
                    </NavItem>
                    <NavItem>
                        {koulutuksetToggle === true && <Nav.Link eventKey="8" as={Link} className="link" to="/suunnitelmat" replace>{trans['KoulutuksetSuunnitelmat']}</Nav.Link>}
                    </NavItem>

                </Nav>
                <Nav className="ml-auto">
                    <div className="counterWideview">
                        <TokenTimeCounter user={user} handleLogout={handleLogout} handleRefresh={handleRefresh} tokenTime={tokenTime} trans={trans}></TokenTimeCounter>
                    </div>
                    <NavBarDropDown user={user} logoutHandler={handleLogout} langHandler={langHandler} trans={trans}></NavBarDropDown>
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    )

}

export default NavBar

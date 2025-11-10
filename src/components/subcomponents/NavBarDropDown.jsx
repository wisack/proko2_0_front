
import { DropdownButton, Dropdown, NavDropdown } from 'react-bootstrap'
import { IoIosLogOut, IoIosCog, IoMdContacts, IoMdContact } from "react-icons/io"
import { Link } from 'react-router-dom'
import { getProRoles } from '../../utils/functions';
import LangSelector from './LangSelector';

const NavBarDropDown = ({ user, logoutHandler, langHandler, trans }) => {
    const proRoles = getProRoles()
    return (
        <div>
            <DropdownButton
                alignRight
                id={'dropdownbuttongroup'}
                drop="down"
                variant="secondary"
                title={<>{user.role === 'admin' ? user.role : user.name} <IoMdContact /></>}
            >
                <Dropdown.Item as={Link} to="/asetukset" eventKey="1"><IoIosCog /> {trans['Asetukset']}</Dropdown.Item>
                {proRoles?.includes(user?.role) ? <NavDropdown.Item as={Link} to="/pienryhma" eventKey="2"><IoMdContacts /> {trans['Pienryhma']}</NavDropdown.Item> : null}
                <Dropdown.Item as={Link} to="/tietosuoja" eventKey="3">{trans['Tietosuojaseloste']}</Dropdown.Item>
                <Dropdown.Item as={Link} to="/manuaalit" eventKey="4">{trans['Manuaalit']}Manuaalit</Dropdown.Item>
                <LangSelector user={user} langHandler={langHandler}></LangSelector>
                <NavDropdown.Divider />
                <Dropdown.Item onClick={() => logoutHandler()} eventKey="5" style={{ color: "red" }}><IoIosLogOut /> {trans['KirjauduUlos']}</Dropdown.Item>
            </DropdownButton>
        </div>)
}

export default NavBarDropDown





import { DropdownButton, Dropdown } from 'react-bootstrap'
import { translator } from '../../utils/languages'

const LangSelector = ({ user, langHandler }) => {
    const language = translator(user.language)

    return (
        <div  >
            <DropdownButton
                className="langselector"
                variant="light"
                alignRight
                drop="down"
                title={language['kieliasetus']}
                size="sm"
            >
                <Dropdown.Item onClick={() => langHandler('fi')} key="1">Suomi</Dropdown.Item>
                <Dropdown.Item onClick={() => langHandler('en')} key="2">English</Dropdown.Item>
            </DropdownButton>
        </div>)
}

export default LangSelector
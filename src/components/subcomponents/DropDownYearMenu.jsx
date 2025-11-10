
import {Dropdown, DropdownButton} from 'react-bootstrap'

const DropDownYearMenu = ({buttonTitle, minYear, maxYear, setYearCallback}) => {
    const years = Array.from(Array(Math.max(minYear + 1, maxYear) - minYear + 1), (_, x) => minYear + x);
    return (
        <DropdownButton id="dropdown_year_selector" title={buttonTitle}>
            {years.map(it => (
                <Dropdown.Item onClick={item => setYearCallback(it)}>
                    {it}
                </Dropdown.Item>
            ))}
        </DropdownButton>
    )
}
export default DropDownYearMenu

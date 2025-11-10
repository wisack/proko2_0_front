import { Button } from 'react-bootstrap'
import TabSelection from "../../subcomponents/TabSelection.jsx"
import { UseWindowWidth } from "../../subcomponents/WindowSize.jsx"
const SpecialButtons = ({ allSciences, user, handleGroups, trans, showScience, handleSubGroups, subGroup }) => {

    const windowWidth = UseWindowWidth()
    const intStudents = () => {
        return (
            <TabSelection
                tabs={["CSE", "BME", "SEIS", "DICE-CSE", "DICE-IPS", "DICE-ECE", "BATOL", "BATT", "WCE", "Electronics", "SAS"]}
                windowWidth={windowWidth}
                setTabCallback={handleSubGroups}
                selectedTab={subGroup}
            />
        )
    }

    return (
        <>
        <div>
            {allSciences?.map((s, i) => <Button className="specialButton" key={i} onClick={() => handleGroups(s)}>{trans[s] ? trans[s] : s}</Button>)}
        </div>
        <div>
            {showScience === "International students" ? intStudents() : null}
      
        </div>
        </>)
}

export default SpecialButtons
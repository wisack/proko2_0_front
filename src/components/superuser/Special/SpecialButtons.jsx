import { Button } from 'react-bootstrap'
import TabSelection from "../../subcomponents/TabSelection.jsx"
import { UseWindowWidth } from "../../subcomponents/WindowSize.jsx"
import {useState, useEffect} from 'react'
import { getDegrees } from "../../../services/degree";

const SpecialButtons = ({ allSciences, user, handleGroups, trans, showScience, handleSubGroups, subGroup }) => {

    const [intRows, setIntRows] = useState([]);
        useEffect(() => {
        const fetchNames = async () => {
        try {
        const data = await getDegrees();
        setIntRows(data.filter((d) => d.intScience));
        } catch (error) {
        console.error("Error fetching names:", error);
        }
    };
    fetchNames();
    }, []);

    const windowWidth = UseWindowWidth()
    const intStudents = () => {
        return (
            <TabSelection
                tabs={intRows.map(r => r.science)}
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
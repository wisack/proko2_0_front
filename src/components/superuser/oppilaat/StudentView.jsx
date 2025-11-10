import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid'
import { countParticipation, lasnaOloLista, countReturnedOccasions } from '../../../utils/functions';
import { CSVLink } from "react-csv";
import './oppilaat.css'
import ProsStudents from './ProsStudents';
import SpecialButtons from '../Special/SpecialButtons';


const filteredGrps = (groups, filter) => {
    const fGroups = []
    groups.forEach(g => {
        if (g.name.toLowerCase().includes(filter.toLowerCase())) {
            fGroups.push(g)
        } else {
            for (const student of g.students) {
                if (student.name.toLowerCase().includes(filter.toLowerCase())) {
                    fGroups.push(g)
                    break

                }
            }
        }
    })
    return fGroups

}
const StudentView = ({ groups, user, trans, allSciences, handleGroups, showScience, handleSubGroups, subGroup }) => {
    const [showStudents, setShowStudents] = useState(false)
    const [filter, setFilter] = useState("")
    
    if (!groups) {
        return null
    }
    const filteredGroups = filter.length > 2 ? filteredGrps(groups, filter) : groups
    
    const data = []
    groups.forEach(g => {
        data.push({ name: g.user.name, role: g.user.role })
        const lista = lasnaOloLista(g.students, g.occasions)
        const count = countReturnedOccasions(g.occasions)
        lista.forEach(i =>
            data.push({ name: i.name, participated: countParticipation(i), returned: count, total: g.occasions.length }))
        data.push({})
    })

    const headers = [
        { label: 'Name', key: 'name' },
        { label: 'Role', key: 'role' },
        { label: 'Participated', key: 'participated' },
        { label: 'Returned', key: 'returned' },
        { label: 'Total', key: 'total' }
    ];
    const fileName = showScience ? showScience + ".csv" : "file.csv"
    const csvReport = {
        filename: fileName,
        headers: headers,
        data: data
    }
    
    return (
        <div>
            <div className="studentViewContainer">
                <SpecialButtons allSciences={allSciences} user={user} handleGroups={handleGroups} trans={trans} showScience={showScience} handleSubGroups={handleSubGroups} subGroup={subGroup}></SpecialButtons>
                {user?.special === "dekaani" && <h2>{trans[showScience] ? trans[showScience] : showScience} {trans['pienryhmat']}</h2>}
                
                <button className="btn btn-primary downloadCsv" onClick={() => setShowStudents(!showStudents)}>{showStudents ? trans['piilotakaikkioppilaat'] : trans['aukaisekaikkioppilaat']}</button>
                <input className="searchBar" placeholder={trans['etsinimellaOhje']} type="text" value={filter} onChange={(e) => setFilter(e.target.value)} />
                {filteredGroups && filteredGroups.map(group =>
                    <ProsStudents key={uuidv4()} group={group} showStudents={showStudents} trans={trans}></ProsStudents> 
                )}
            </div>
        </div>
    )
}

export default StudentView

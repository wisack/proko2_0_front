import React, { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import EditUser from './EditUser'


const Collisions = ({ allUsers, setAllUsers }) => {
    const [users, setUsers] = useState(allUsers)
    const [filter, setFilter] = useState("")
    const [coll, setColl] = useState(true)
    const collTag = coll ? "-coll" : ""

    useEffect(() => {
        setUsers(allUsers)
    }, [allUsers])

    const handleFilterChange = (event) => {
        setFilter(event.target.value)
    }

    const collidedUsers = users.filter(u => u.username.indexOf(collTag) > 0)

    const filteredUsers = users.filter(u => u.username.toLowerCase().indexOf(filter.toLowerCase()) >= 0)
    const showUsers = coll ? collidedUsers.filter(u => u.username.toLowerCase().indexOf(filter.toLowerCase()) >= 0) : filteredUsers

    return (
        <div className="collisionContainer">
            <div>
                <input
                    type='text'
                    value={filter}
                    onChange={handleFilterChange}
                    placeholder="Etsi käyttäjänimeä"
                    style={{ width: 250 }}
                />
                <button className="editProButton" onClick={() => setColl(!coll)} >{coll ? "Show all" : "Show collided"}</button>
            </div>
            <div>
                <span>{`Users with e.g someuser${collTag}3b5b3909-f03a-... have collided with identical username <someuser>. Change the username for something available. Server will only accept available usernames, so just try.`}</span>
            </div>
            {showUsers.map(u => <EditUser key={uuidv4()} pro={u} allUsers={allUsers} setAllUsers={setAllUsers}></EditUser>)}
        </div>)
}

export default Collisions
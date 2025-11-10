import React, { useEffect, useState } from 'react'
import adminService from '../../services/admin'


const EditUser = ({ pro, allUsers, setAllUsers }) => {
    const [user, setUser] = useState(null)
    const [show, setShow] = useState(false)
    const [editedname, setEditedName] = useState("")
    const [editedUsername, seteditedUserName] = useState("")

    useEffect(() => {
        if (pro) {
            setUser(pro)
            setEditedName(pro.name)
            seteditedUserName(pro.username)
        }

    }, [pro])
    if (!user) {
        return null
    }
    

    const handleProEdit = async () => {
        const editedUser = {
            ...user,
            name: editedname,
            username: editedUsername.toLowerCase(), //@Login.js calls toLowerCase on username, so this also has to be lowercase if we want to login... H Peteri 2022
        }

        
        const newUser = await adminService.editPro(editedUser)
        setUser(newUser)
        setShow(false)
        const newAllusers = allUsers.map(u => u.id === newUser.id ? newUser : u)
        setAllUsers(newAllusers)
        if (editedUser.username === newUser.username && editedUser.name === newUser.name) {
            window.alert('Käyttäjää muutettu onnistuneesti')
        } else {
            window.alert('Käyttäjänimi oli varattuna')
        }

    }
    
    return (
        <div className="editUserContainer">
            <div className="proInfoContainer" ><span className="proInfo">{user.name}</span>
                <span className="proInfo">{user.username}</span>
                <button className="editProButton" onClick={() => setShow(!show)}>{show ? "Cancel" : "Edit"}</button>
            </div>
            <div className="proInfoContainer" >
                {show &&
                 <div  >
                     <input className="proInfo" defaultValue={user.name} onChange={({ target }) => setEditedName(target.value)}></input>
                     <input className="proInfo" defaultValue={user.username} onChange={({ target }) => seteditedUserName(target.value)}></input>
                     <button className="editProButton" onClick={() => handleProEdit()}>Save</button>
                 </div>}
            </div>

        </div>)

}

export default EditUser

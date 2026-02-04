
import axios from 'axios'
//const baseUrl = 'http://localhost:3001/api/admin'
const baseUrl = 'http://localhost:3001/api/admin'
import config from '../utils/config'

const getConfig = () => {
    return config.auth()
}
const getAll = () => {
    
    const request = axios.get(baseUrl, getConfig())
    return request.then(response => response.data)
}

const getProgrammes = () => {
    const request = axios.get(`${baseUrl}/programmes`, getConfig())
    return request.then(response => response.data)
}

const removeUser = (user) => {
    const request = axios.delete(`${baseUrl}/${user.id}`, getConfig())
    return request.then(response => response.data)
}

const resetPassword = (user) => {
    const request = axios.put(`${baseUrl}/${user.id}`, user, getConfig())
    return request.then(response => response.data)
}
const speciality = (user) => {
    const request = axios.put(`${baseUrl}/special`, user, getConfig())
    return request.then(response => response.data)
}

const getEdited = () => {
    const request = axios.get(`${baseUrl}/edited`, getConfig())
    return request.then(response => response.data)
}

const removeAll = () => {
    const request = axios.delete(`${baseUrl}/delete`, getConfig())
    return request.then(response => response.data)
}

//Updates archives for groups and default cards
const archiveCurrentGroups = () => {
    const request = axios.post(`${baseUrl}/archive`, null, getConfig())
    return request.then(response => response.data);    
}

const editPro = (user) => {
    const request = axios.put(`${baseUrl}/editpro`, user, getConfig())
    return request.then(response => response.data)
}


export default { getAll,
                 getProgrammes,
                 removeUser,
                 removeAll,
                 getEdited,
                 resetPassword,
                 editPro,
                 speciality,
                 archiveCurrentGroups,
               }

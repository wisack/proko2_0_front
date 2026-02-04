
import axios from 'axios'
//const baseUrl = 'http://localhost:3001/api/admin'
const baseUrl = 'http://localhost:3001/api/admin'
import config from '../utils/config'

const getConfig = () => {
    return config.auth()
}
const getAll = () => {
    console.log("Admin service get all");
    const request = axios.get(baseUrl, getConfig())
    return request.then(response => response.data)
}

const getProgrammes = () => {
    console.log("Admin service get all programmes");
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

/*
//@For converting old db model to the new model
//@REMOVE THIS
const convertOldModelDataAndRemove = () =>{
    const request = axios.post(`${baseUrl}/convert`, null, getConfig())
    return request.then(response => response.data)
}
*/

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

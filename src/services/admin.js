import axios from 'axios'
//for local operation set to http://localhost:3001/api/...
//for server operation set to '/api/...'
const baseUrl = 'http://localhost:3001/api/admin'
//change this to the correct url for the backend api as well with the baseUrl - notice different api endpoint
const CHANGETHISTOO = 'http://localhost:3001/api/info'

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

const getCards = () => {
    const request = axios.get(`${baseUrl}/cards`, getConfig())
    return request.then(response => response.data)
}

const createCardSet = (cardSet) => {
    const request = axios.post(`${baseUrl}/cardsets`, cardSet, getConfig())
    return request.then(response => response.data)
}

const createCard = (card) => {
    const request = axios.post(`${baseUrl}/cards`, card, getConfig())
    return request.then(response => response.data)
}

const updateCard = (card) => {
    const request = axios.put(`${baseUrl}/cards/${card.id}`, card, getConfig())
    return request.then(response => response.data)
}

const deleteCard = (id) => {
    const request = axios.delete(`${baseUrl}/cards/${id}`, getConfig())
    return request.then(response => response.data)
}

const getTroubleshootingMessage = () => {
    const request = axios.get(`${CHANGETHISTOO}/troubleshooting`)
    return request.then(response => response.data.troubleshootingMessage)
}

const updateTroubleshootingMessage = (troubleshootingMessage) => {
    const request = axios.put(`${CHANGETHISTOO}/troubleshooting`, { troubleshootingMessage }, getConfig())
    return request.then(response => response.data.troubleshootingMessage)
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
                 getCards,
                 createCardSet,
                 createCard,
                 updateCard,
                 deleteCard,
                 getTroubleshootingMessage,
                 updateTroubleshootingMessage
               }

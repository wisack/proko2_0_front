import axios from 'axios'
import config from '../utils/config'
//for local operation set to http://localhost:3001/api/...
//for server operation set to '/api/...'
const baseUrl = 'http://localhost:3001/api/users'

const getConfig = () => {
    return config.auth()
}

const register = (user) => {
    const request = axios.post(`${baseUrl}`, user, getConfig())
    return request.then(response => response.data)
}

const update = (user) => {
    const request = axios.put(`${baseUrl}`, user, getConfig())
    return request.then(response => response.data)
}
const changeLanguage = async (lang) => {
    const body = { language: lang }
    const url = baseUrl + "/language"
    const user = await axios.post(url, body, getConfig())
    return user.data
}

export const refresh = async () => {
    const url = baseUrl + "/refresh"
    const response = await axios.get(url, getConfig())
    return response.data
}

//time is in minutes
export const insertPlanning = async (plan) => {
    const url = baseUrl + "/planning"
    const body = { planning: plan}
    const request = axios.post(url, body, getConfig())
    return request.then(response => response.data)
}

export const suunnitelma = async (plan) => {
    const url = baseUrl + "/suunnitelma"
    const body = { suunnitelma: plan}
    const request = axios.post(url, body, getConfig())
    return request.then(response => response.data)
}

export const getPlanning = async () => {
    const url = baseUrl + "/planning"
    const request = axios.get(url, getConfig())
    return request.then(response => response.data)
}

export const setTrainingHours = async (load) => {
    const url = baseUrl + "/traininghours"
    const request = axios.post(url, load, getConfig())
    return request.then(response => response.data)
} 


// eslint-disable-next-line import/no-anonymous-default-export
export default { update, register, changeLanguage }

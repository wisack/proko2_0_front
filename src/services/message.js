import axios from 'axios'
import config from '../utils/config'
//for local operation set to http://localhost:3001/api/...
//for server operation set to '/api/...'
const baseUrl = 'http://localhost:3001/api/messages'

const getConfig = () => {
    return config.auth()
}

export const sendAnnouncement = async (message) => {
    const response = await axios.post(baseUrl + "/announcement", message, getConfig())
    return response.data
}

export const getAnnouncements = async () => {
    const response = await axios.get(baseUrl + "/announcement", getConfig())
    return response.data
}

export const removeAnnouncement = async (message) => {
    const response = await axios.delete(baseUrl + "/announcement/" + message.id, getConfig())
    return response.data
}

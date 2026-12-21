import axios from 'axios'
//for local operation set to http://localhost:3001/api/...
//for server operation set to '/api/...'
const baseUrl = 'http://localhost:3001/api/occasion'
import config from '../utils/config'
const getConfig = () => {
    return config.auth()
}
export const createOccasion = async (card) => {
    const response = await axios.post(baseUrl, card, getConfig())

    return response.data;
}
export const updateOccasion = async (card) => {
    const response = await axios.put(`${baseUrl}/${card.id}`, card, getConfig())
    return response.data;
}
export const removeOccasion = async (card) => {
    const removed = await axios.delete(`${baseUrl}/${card.id}`, getConfig())
    return removed.data
}
export const getFeedBackLink = async (id) => {
    const response = await axios.get(`${baseUrl}/link/${id}`, getConfig())
    return response.data
}


import axios from 'axios'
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

/*
@@NOT USED. H Peteri 2022
//DEPRECATE THIS
export const getAllOccasions = () => {
    try {
        console.log("get all occasions");
        const request = axios.get(baseUrl, getConfig())
        return request.then(response => response.data)
    } catch (error) {
        console.log(error)
    }
}

//DEPRECATE THIS
export const getOneOccasion = (id) => {
    try {
        console.log("get occasion", id);

        const request = axios.get(`${baseUrl}/${id}`, getConfig())
        return request.then(response => response.data)
    } catch (error) {
        console.log(error)
    }
}
*/

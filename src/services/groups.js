import axios from 'axios'
//for local operation set to http://localhost:3001/api/...
//for server operation set to '/api/...'
const baseUrl = 'http://localhost:3001/api/group'
import config from '../utils/config'
const getConfig = () => {
    return config.auth()
}

export const getGroup = async () => {
    try {
        const group = await axios.get(baseUrl, getConfig())
        return group.data
    } catch (error) {
        console.log(error)
        return []
    }
}

export const create = (group) => {
    const request = axios.post(baseUrl, group, getConfig())
    
    return request.then(response => response.data)
}

export const update = (group) => {
    const request = axios.put(`${baseUrl}/${group.id}`, group, getConfig())
    return request.then(response => {
        return response.data})
}

//called from SuperOccasion.js if user is admin from the modified cards page
//@NOTE: the modified cards won't show up until user has specified their modification in the text field
//Returned group doesn't have all of the occasions, only the one specified by the id.

export const findOne = async (id) => {
    const request = axios.get(`${baseUrl}/${id}`, getConfig())
    return request.then(response => response.data)
}

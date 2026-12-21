import axios from 'axios'
import config from '../utils/config'
//for local operation set to http://localhost:3001/api/...
//for server operation set to '/api/...'
const baseUrl = 'http://localhost:3001/api/degrees'

const getConfig = () => {
    return config.auth()
}

export const getDegrees = async () => {
    const response = await axios.get(baseUrl, getConfig())
    return response.data
}

export const createDegrees = async (degree) => {
    const response = await axios.post(baseUrl, degree, getConfig())
    return response
}

export const deleteDegree = async (id) => {
  return await axios.delete(`${baseUrl}/${id}`, getConfig());
};

export const getById = async (id) => {
    const response = await axios.get(`${baseUrl}/${id}`, getConfig());
    return response;
};

export default { getDegrees, createDegrees, deleteDegree, getById };
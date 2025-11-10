import axios from 'axios'
const baseUrl = 'http://localhost:3001/api/ryhmat'
import config from '../utils/config'

const getConfig = () => {
    return config.auth()
}

export const getGroups = async () => {
    try {
        const groups = await axios.get(baseUrl, getConfig())        
        return groups.data
    } catch (error) {
        console.log(error)
    }
}
 /*
export const getRole = async () => {
    try {
        const role = await axios.get(baseurl, getConfig())
        return groups.role
    }
}
*/
export const getExtras = async () => {
    try {
        const extras = await axios.get(baseUrl + "/extras", getConfig())
        return extras.data
    } catch (error) {
        console.log(error)
    }
}

export const getArchiveByYear = (year) => {
    try{
        const request = axios.get(`${baseUrl}/archive/${year}`, getConfig());
        
        return request.then(response => response.data);
    }catch(error){
        console.log(error)
    }
}

import axios from 'axios'
//for local operation set to http://localhost:3001/api/...
const baseUrl = '/api/translations'
import config from '../utils/config'
const getConfig = () => {
    return config.auth()
}


export const getTranslation = async () => {
    try {
        const response = await axios.get(`${baseUrl}`, getConfig())
        return response.data
    } catch (error) {
        console.error("❌ Error fetching translations:", error)
    }
}

export const updateTranslation = async (language, updates) => {
  try {
    const response = await axios.patch(`${baseUrl}/${language}`, updates, getConfig());
    return response.data;
  } catch (error) {
    console.error("❌ Error updating translations:", error);
    throw error; 
  }
};
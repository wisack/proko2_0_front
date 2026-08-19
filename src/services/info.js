import axios from 'axios'
import config from '../utils/config'
//for local operation set to http://localhost:3001/api/...
const baseUrl = '/api/info'

const getConfig = () => {
    return config.auth()
}

export const getTroubleshootingMessage = async () => {
    try {
        const response = await axios.get(`${baseUrl}/troubleshooting`)
        return response.data.troubleshootingMessage
    } catch (error) {
        console.error('Error fetching troubleshooting message:', error)
        return null
    }
}

export const updateTroubleshootingMessage = async (troubleshootingMessage) => {
    const response = await axios.put(`${baseUrl}/troubleshooting`, { troubleshootingMessage }, getConfig())
    return response.data.troubleshootingMessage
}

export default {
    getTroubleshootingMessage,
    updateTroubleshootingMessage
}

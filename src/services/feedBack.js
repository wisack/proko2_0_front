import axios from 'axios'
//for local operation set to http://localhost:3001/api/...
const baseUrl = '/api/feedBack'

export const giveFeedBack = async (feedback, config) => {
    const response = await axios.put(baseUrl, feedback, config)
    return response.data
}


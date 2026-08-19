import axios from 'axios'
const baseUrl = 'http://localhost:3001/api/feedBack'

export const giveFeedBack = async (feedback, config) => {
    const response = await axios.put(baseUrl, feedback, config)
    return response.data
}


import axios from 'axios'
//for local operation set to http://localhost:3001/api/...
const baseUrl = '/api/login'

const login = async credentials => {
    const response = await axios.post(baseUrl, credentials)
    return response.data
}

export default { login }

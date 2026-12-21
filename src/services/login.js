import axios from 'axios'
//for local operation set to http://localhost:3001/api/...
//for server operation set to '/api/...'
const baseUrl = 'http://localhost:3001/api/login'

const login = async credentials => {
    const response = await axios.post(baseUrl, credentials)
    return response.data
}

export default { login }

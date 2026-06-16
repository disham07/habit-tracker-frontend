import axios from 'axios'

const client = axios.create({
  baseURL: 'https://habit-tracker-backend-4dci.onrender.com'
})

export default client
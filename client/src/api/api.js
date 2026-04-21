import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Update to production URL when deploying
});

export default api;

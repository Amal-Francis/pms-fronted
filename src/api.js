import axios from 'axios';

export default axios.create({
    baseURL: "https://pms-backend-production-0e27.up.railway.app/api"
});


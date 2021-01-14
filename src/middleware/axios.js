import axios from 'axios';

export default function register() {
    axios.interceptors.request.use((config) => {
        if (config.url.indexOf('/api/client')) {
            config.headers.Authorization = 'Bearer ' + localStorage.getItem('client_access_token');
        }

        return config;
    }, (error) => {
        return Promise.reject(error);
    });

    // TODO: response interceptor to show error message
    // TODO: response interceptor to logout user on 403 response
}

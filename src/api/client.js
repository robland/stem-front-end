import axios from "axios"
import { useAuthStore} from "@/stores/authStore.js";

const api = axios.create(
    {
        baseURL: "http://localhost:8000/api/",
        withCredentials: true,
        timeout: 200000,
    }
)

// REQUEST
api.interceptors.request.use(config => {
    const store = useAuthStore()

    if (store.token) {
        config.headers.Authorization = `Bearer ${store.token}`
    }
    return config
})

// RESPONSE (AUTO REFRESH)
api.interceptors.response.use(
    res => res,
    async err => {
        const auth = useAuthStore()

        if (err.response?.status === 401) {
            const success = await auth.refresh()

            if (success) {
                err.config.headers.Authorization = `Bearer ${auth.token}`
                return api(err.config)
            }
        }
        return Promise.reject(err)
    }
)
export default api

import axios from "axios"

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
})

export const joinWaitlist = async(email) => {
    const response = await api.post("/api/waitlist", {
        email
    });

    return response.data
}
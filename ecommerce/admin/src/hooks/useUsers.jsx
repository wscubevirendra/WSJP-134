import { useState, useEffect } from "react";
import api from "../api/axiosInstance";

function useUsers() {
    const [users, setusers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
  

    async function fetchusers() {
        try {
            setLoading(true)
            const response = await api.get("user");
            if (response.data.success) {
                setusers(response.data.users)
               
            }

        } catch (error) {
            setError(error?.response?.data?.message || "Internal Server Error")
        } finally {
            setLoading(false)

        }
    }

    useEffect(() => {
        fetchusers()
    }, [])

    return {
        loading,
        error,
        data: users
    }

}

export default useUsers
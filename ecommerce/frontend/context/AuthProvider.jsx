"use client"

import React, { createContext, useState, useEffect } from 'react'
import api from '@/lib/api';
const authContext = createContext();
export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    async function fetchUser() {
        try {
            const response = await api.get("/user/auth/me");
            setUser(response.data.user);
        } catch (error) {
            setUser(null);
            console.error("Error fetching user:", error);
        } finally {
            setLoading(false);
        }

    }

    async function login(credentials) {
        try {
            const response = await api.post("user/login", credentials);
            if (response.data.success) {
                setUser(response.data.user);
                return { success: true }
            }
        } catch (error) {
            setUser(null);
            console.error(error)
        }

    }

    async function logout() {
        try {
            const response = await api.get("user/logout");
            setUser(null);
            return response.data.success
        } catch (error) {
            console.error("Error during logout:", error.response);
            console.error(error)
        }
    }

    useEffect(() => {
        fetchUser();
    }, []);

    return (
        <authContext.Provider value={{ user, loading, isAuthenticated: Boolean(user), login, logout }}>
            {children}
        </authContext.Provider>
    )
}

export { authContext };
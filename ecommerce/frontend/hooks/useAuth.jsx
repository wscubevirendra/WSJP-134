"use client"
import { useContext } from 'react';
import { authContext } from '@/context/AuthProvider';

function useAuth() {
    const { user, loading, isAuthenticated,login,logout } = useContext(authContext);
    return { user, loading, isAuthenticated,login,logout };
}

export default useAuth;
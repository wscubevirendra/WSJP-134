import React from 'react'
import useAuth from '../hooks/useAuth';
import {  Outlet,Navigate } from 'react-router-dom';
import AuthLoading from './AuthLoading';

export default function ProtectRoute() {
    const { user, loading, isAuthenticated } = useAuth();

    if (loading) {
        return <AuthLoading />;
    }
    if (!isAuthenticated ) {
        return <Navigate to="/login" replace />;
    }

    if (user.role !== "admin") {
        return <Navigate to="/login" replace />;

    }

    return <Outlet />
}

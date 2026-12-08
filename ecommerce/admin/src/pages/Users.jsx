
import React, { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import TableSkeleton from "../components/TableSkeleton";
import ErrorPage from "./ErrorPage";
import useUsers from "../hooks/useUsers";
import { FiUsers } from "react-icons/fi";
import { toast } from "sonner";
import api from "../api/axiosInstance";

function Users() {
    const { loading, error, data } = useUsers();

    const [users, setUsers] = useState([]);
    const [updatingId, setUpdatingId] = useState(null);

    useEffect(() => {
        if (data) {
            setUsers(data);
        }
    }, [data]);

    // Change User Role
    async function changeRole(id, role) {
        try {
            setUpdatingId(id);

            const response = await api.put(
                `user/change-role/${id}`,
                { role }
            );

            if (response.data.success) {
                setUsers((prevUsers) =>
                    prevUsers.map((user) =>
                        user._id === id
                            ? { ...user, role }
                            : user
                    )
                );

                toast.success("User role updated successfully");
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to update role"
            );
        } finally {
            setUpdatingId(null);
        }
    }

    if (loading) {
        return <TableSkeleton />;
    }

    if (error != null) {
        return <ErrorPage />;
    }

    return (
        <div className="min-h-screen bg-[#f5f5f5] p-6">

            <PageHeader title="Users Management" />

            <div className="w-full rounded-2xl border border-gray-200 bg-white">

                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-200 p-4">

                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">
                            All Users
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Manage users and their roles
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-3">
                        <FiUsers size={18} />
                        <span className="text-sm font-semibold">
                            {users.length} Users
                        </span>
                    </div>

                </div>

                {/* Users Table */}
                <div className="overflow-x-auto p-1">

                    <table className="w-full min-w-175 text-left">

                        <thead>
                            <tr className="border-b border-gray-200 text-sm text-gray-700">

                                <th className="px-6 py-5 font-medium">
                                    User
                                </th>

                                <th className="px-4 py-5 font-medium">
                                    Created At
                                </th>

                                <th className="px-4 py-5 font-medium">
                                    Current Role
                                </th>

                                <th className="px-4 py-5 text-center font-medium">
                                    Change Role
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {users.length > 0 ? (
                                users.map((user) => (

                                    <tr
                                        key={user._id}
                                        className="border-b border-gray-200 transition hover:bg-gray-50"
                                    >

                                        {/* User Details */}
                                        <td className="px-6 py-4">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-lg font-semibold text-gray-700">
                                                    {user.name?.charAt(0).toUpperCase()}
                                                </div>

                                                <div>
                                                    <h3 className="text-sm font-semibold text-gray-800">
                                                        {user.name}
                                                    </h3>

                                                    <p className="text-xs text-gray-500">
                                                        {user.email}
                                                    </p>
                                                </div>

                                            </div>

                                        </td>

                                        {/* Created At */}
                                        <td className="px-4 py-4 text-sm text-gray-700">
                                            {new Date(user.createdAt).toLocaleDateString(
                                                "en-IN",
                                                {
                                                    day: "2-digit",
                                                    month: "short",
                                                    year: "numeric",
                                                }
                                            )}
                                        </td>

                                        {/* Current Role */}
                                        <td className="px-4 py-4">

                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                user.role === "superadmin"
                                                    ? "bg-purple-100 text-purple-700"
                                                    : user.role === "admin"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : "bg-green-100 text-green-700"
                                            }`}>
                                                {user.role}
                                            </span>

                                        </td>

                                        {/* Change Role */}
                                        <td className="px-4 py-4 text-center">

                                            <select
                                                value={user.role}
                                                disabled={updatingId === user._id}
                                                onChange={(e) =>
                                                    changeRole(
                                                        user._id,
                                                        e.target.value
                                                    )
                                                }
                                                className="cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-[#155e52] disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <option value="user">
                                                    User
                                                </option>

                                                <option value="admin">
                                                    Admin
                                                </option>

                                                <option value="superadmin">
                                                    Super Admin
                                                </option>

                                            </select>

                                            {updatingId === user._id && (
                                                <p className="mt-1 text-xs text-gray-500">
                                                    Updating...
                                                </p>
                                            )}

                                        </td>

                                    </tr>

                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="py-10 text-center text-sm text-gray-500"
                                    >
                                        No users available
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default Users;

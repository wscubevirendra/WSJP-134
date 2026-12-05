
import React from "react";

export default function AuthLoading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
                {/* Spinner */}
                <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin mx-auto mb-5"></div>

                <h2 className="text-xl font-semibold text-gray-800">
                    Checking Authentication
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                    Please wait while we verify your session...
                </p>
            </div>
        </div>
    );
}

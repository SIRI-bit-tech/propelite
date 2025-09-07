"use client"

import React from "react"

export default function DashboardPage() {
  console.log("Dashboard page is rendering!")

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center">
      <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          ✅ SUCCESS!
        </h1>
        <p className="text-lg text-gray-700 mb-4">
          You have successfully logged in!
        </p>
        <div className="text-sm text-gray-500">
          <p>If you can see this, the dashboard is working!</p>
          <p>Login flow is complete.</p>
        </div>
        <button
          onClick={() => {
            localStorage.removeItem("auth_token")
            localStorage.removeItem("user")
            window.location.href = "/login"
          }}
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
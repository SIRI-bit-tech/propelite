"use client"

import { useState } from "react"
import { message } from "antd"
import MainLayout from "@/components/layout/main-layout"
import PropertyForm from "@/components/properties/property-form"
import ProtectedRoute from "@/components/auth/protected-route"
import type { CreatePropertyData } from "@/lib/property-types"

export default function CreatePropertyPage() {
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (data: CreatePropertyData): Promise<boolean> => {
    setLoading(true)
    try {
      const response = await fetch("/api/properties", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        message.success("Property created successfully!")
        return true
      } else {
        const errorData = await response.json()
        message.error(errorData.error || "Failed to create property")
        return false
      }
    } catch (error) {
      console.error("Create property error:", error)
      message.error("Failed to create property")
      return false
    } finally {
      setLoading(false)
    }
  }

  return (
    <MainLayout>
      <ProtectedRoute allowedRoles={["Agent", "PropertyOwner", "Admin"]}>
        <PropertyForm onSubmit={handleSubmit} loading={loading} />
      </ProtectedRoute>
    </MainLayout>
  )
}

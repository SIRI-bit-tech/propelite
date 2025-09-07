"use client"

import { useState, useEffect } from "react"
import { Card, List, Button, Typography, Modal, Input, Switch, message, Popconfirm, Empty } from "antd"
import { SaveOutlined, DeleteOutlined, SearchOutlined, BellOutlined } from "@ant-design/icons"
import type { PropertyFilters } from "@/lib/property-types"

const { Title, Text } = Typography

interface SavedSearch {
  id: number
  search_name: string
  search_criteria: PropertyFilters
  email_alerts: boolean
  created_at: string
}

interface SavedSearchesProps {
  onLoadSearch: (filters: PropertyFilters) => void
}

export default function SavedSearches({ onLoadSearch }: SavedSearchesProps) {
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([])
  const [loading, setLoading] = useState(true)
  const [saveModalVisible, setSaveModalVisible] = useState(false)
  const [editingSearch, setEditingSearch] = useState<SavedSearch | null>(null)
  const [searchName, setSearchName] = useState("")
  const [emailAlerts, setEmailAlerts] = useState(false)

  useEffect(() => {
    fetchSavedSearches()
  }, [])

  const fetchSavedSearches = async () => {
    try {
      const response = await fetch("/api/users/saved-searches")
      if (response.ok) {
        const data = await response.json()
        setSavedSearches(data.savedSearches || [])
      }
    } catch (error) {
      console.error("Failed to fetch saved searches:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveSearch = async (filters: PropertyFilters) => {
    if (!searchName.trim()) {
      message.error("Please enter a search name")
      return
    }

    try {
      const response = await fetch("/api/users/saved-searches", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          search_name: searchName,
          search_criteria: filters,
          email_alerts: emailAlerts,
        }),
      })

      if (response.ok) {
        message.success("Search saved successfully!")
        setSaveModalVisible(false)
        setSearchName("")
        setEmailAlerts(false)
        fetchSavedSearches()
      } else {
        message.error("Failed to save search")
      }
    } catch (error) {
      console.error("Save search error:", error)
      message.error("Failed to save search")
    }
  }

  const handleDeleteSearch = async (id: number) => {
    try {
      const response = await fetch(`/api/users/saved-searches/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        message.success("Search deleted successfully!")
        fetchSavedSearches()
      } else {
        message.error("Failed to delete search")
      }
    } catch (error) {
      console.error("Delete search error:", error)
      message.error("Failed to delete search")
    }
  }

  const handleToggleAlerts = async (id: number, enabled: boolean) => {
    try {
      const response = await fetch(`/api/users/saved-searches/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email_alerts: enabled,
        }),
      })

      if (response.ok) {
        message.success(`Email alerts ${enabled ? "enabled" : "disabled"}`)
        fetchSavedSearches()
      } else {
        message.error("Failed to update alerts")
      }
    } catch (error) {
      console.error("Update alerts error:", error)
      message.error("Failed to update alerts")
    }
  }

  const formatSearchCriteria = (criteria: PropertyFilters) => {
    const parts = []
    if (criteria.property_type) parts.push(`Type: ${criteria.property_type}`)
    if (criteria.listing_type) parts.push(`${criteria.listing_type}`)
    if (criteria.city) parts.push(`City: ${criteria.city}`)
    if (criteria.min_price || criteria.max_price) {
      const min = criteria.min_price ? `$${criteria.min_price.toLocaleString()}` : "Any"
      const max = criteria.max_price ? `$${criteria.max_price.toLocaleString()}` : "Any"
      parts.push(`Price: ${min} - ${max}`)
    }
    if (criteria.bedrooms) parts.push(`${criteria.bedrooms}+ beds`)
    if (criteria.bathrooms) parts.push(`${criteria.bathrooms}+ baths`)

    return parts.join(" • ") || "All properties"
  }

  return (
    <>
      <Card
        title="Saved Searches"
        extra={
          <Button type="primary" icon={<SaveOutlined />} onClick={() => setSaveModalVisible(true)}>
            Save Current Search
          </Button>
        }
        className="mb-6"
      >
        {savedSearches.length === 0 ? (
          <Empty description="No saved searches yet" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <List
            dataSource={savedSearches}
            renderItem={(search) => (
              <List.Item
                actions={[
                  <Button
                    key="load"
                    type="link"
                    icon={<SearchOutlined />}
                    onClick={() => onLoadSearch(search.search_criteria)}
                  >
                    Load
                  </Button>,
                  <Switch
                    key="alerts"
                    size="small"
                    checked={search.email_alerts}
                    onChange={(checked) => handleToggleAlerts(search.id, checked)}
                    checkedChildren={<BellOutlined />}
                    unCheckedChildren={<BellOutlined />}
                  />,
                  <Popconfirm
                    key="delete"
                    title="Delete this saved search?"
                    onConfirm={() => handleDeleteSearch(search.id)}
                    okText="Yes"
                    cancelText="No"
                  >
                    <Button type="link" danger icon={<DeleteOutlined />} />
                  </Popconfirm>,
                ]}
              >
                <List.Item.Meta
                  title={search.search_name}
                  description={
                    <div>
                      <Text type="secondary">{formatSearchCriteria(search.search_criteria)}</Text>
                      <br />
                      <Text type="secondary" className="text-xs">
                        Created: {new Date(search.created_at).toLocaleDateString()}
                      </Text>
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Card>

      <Modal
        title="Save Search"
        open={saveModalVisible}
        onOk={() => handleSaveSearch({})} // Pass current filters here
        onCancel={() => {
          setSaveModalVisible(false)
          setSearchName("")
          setEmailAlerts(false)
        }}
        okText="Save"
      >
        <div className="space-y-4">
          <div>
            <Text>Search Name</Text>
            <Input
              placeholder="Enter a name for this search"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="mt-1"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Text>Email Alerts</Text>
              <br />
              <Text type="secondary" className="text-sm">
                Get notified when new properties match your criteria
              </Text>
            </div>
            <Switch checked={emailAlerts} onChange={setEmailAlerts} checkedChildren="On" unCheckedChildren="Off" />
          </div>
        </div>
      </Modal>
    </>
  )
}

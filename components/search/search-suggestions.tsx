"use client"

import { useState } from "react"
import { AutoComplete, Input } from "antd"
import { SearchOutlined } from "@ant-design/icons"

interface SearchSuggestionsProps {
  onSearch: (value: string) => void
  placeholder?: string
  size?: "small" | "middle" | "large"
}

interface Suggestion {
  value: string
  label: string
  type: "city" | "property" | "neighborhood"
}

export default function SearchSuggestions({
  onSearch,
  placeholder = "Search properties, cities, or neighborhoods...",
  size = "large",
}: SearchSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [searchValue, setSearchValue] = useState("")

  // Mock suggestions - in production, this would come from an API
  const mockSuggestions: Suggestion[] = [
    { value: "Beverly Hills, CA", label: "Beverly Hills, CA", type: "city" },
    { value: "San Francisco, CA", label: "San Francisco, CA", type: "city" },
    { value: "New York, NY", label: "New York, NY", type: "city" },
    { value: "Miami, FL", label: "Miami, FL", type: "city" },
    { value: "Seattle, WA", label: "Seattle, WA", type: "city" },
    { value: "Austin, TX", label: "Austin, TX", type: "city" },
    { value: "Denver, CO", label: "Denver, CO", type: "city" },
    { value: "Downtown", label: "Downtown", type: "neighborhood" },
    { value: "Waterfront", label: "Waterfront Properties", type: "property" },
    { value: "Luxury Estate", label: "Luxury Estates", type: "property" },
    { value: "Penthouse", label: "Penthouses", type: "property" },
    { value: "Victorian", label: "Victorian Homes", type: "property" },
  ]

  const handleSearch = (value: string) => {
    if (value.trim()) {
      const filtered = mockSuggestions.filter((suggestion) =>
        suggestion.value.toLowerCase().includes(value.toLowerCase()),
      )
      setSuggestions(filtered.slice(0, 8)) // Limit to 8 suggestions
    } else {
      setSuggestions([])
    }
  }

  const handleSelect = (value: string) => {
    setSearchValue(value)
    onSearch(value)
  }

  const handleSubmit = () => {
    if (searchValue.trim()) {
      onSearch(searchValue)
    }
  }

  const options = suggestions.map((suggestion) => ({
    value: suggestion.value,
    label: (
      <div className="flex items-center justify-between">
        <span>{suggestion.label}</span>
        <span className="text-xs text-gray-400 capitalize">{suggestion.type}</span>
      </div>
    ),
  }))

  return (
    <AutoComplete
      className="w-full"
      size={size}
      options={options}
      onSearch={handleSearch}
      onSelect={handleSelect}
      value={searchValue}
      onChange={setSearchValue}
    >
      <Input.Search placeholder={placeholder} enterButton={<SearchOutlined />} onSearch={handleSubmit} allowClear />
    </AutoComplete>
  )
}

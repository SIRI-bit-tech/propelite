"use client"

import React from "react"

interface LogoProps {
  collapsed?: boolean
  className?: string
}

export default function Logo({ collapsed = false, className = "" }: LogoProps) {
  if (collapsed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-primary"
        >
          {/* Modern House Icon */}
          <path
            d="M16 4L28 12V28H20V18H12V28H4V12L16 4Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Door */}
          <rect
            x="13"
            y="20"
            width="6"
            height="8"
            fill="white"
            stroke="currentColor"
            strokeWidth="1"
          />
          {/* Windows */}
          <rect x="6" y="14" width="4" height="4" fill="white" stroke="currentColor" strokeWidth="1" />
          <rect x="22" y="14" width="4" height="4" fill="white" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    )
  }

  return (
    <div className={`flex items-center justify-center space-x-3 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        {/* Modern House Icon */}
        <path
          d="M16 4L28 12V28H20V18H12V28H4V12L16 4Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Door */}
        <rect
          x="13"
          y="20"
          width="6"
          height="8"
          fill="white"
          stroke="currentColor"
          strokeWidth="1"
        />
        {/* Windows */}
        <rect x="6" y="14" width="4" height="4" fill="white" stroke="currentColor" strokeWidth="1" />
        <rect x="22" y="14" width="4" height="4" fill="white" stroke="currentColor" strokeWidth="1" />
      </svg>
      
      <div className="flex flex-col">
        <span className="text-lg font-bold text-primary leading-none">
          PropElite
        </span>
        <span className="text-xs text-muted-foreground leading-none">
          Real Estate
        </span>
      </div>
    </div>
  )
}
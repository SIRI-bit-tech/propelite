"use client"

import React, { useState } from "react"
import { Layout, Menu, Avatar, Dropdown, Button, Typography, Space, Badge } from "antd"
import {
  HomeOutlined,
  UserOutlined,
  HeartOutlined,
  SettingOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  PlusOutlined,
  BellOutlined,
  SearchOutlined,
} from "@ant-design/icons"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import Logo from "@/components/ui/logo"

const { Header, Sider, Content } = Layout
const { Title } = Typography

interface MainLayoutProps {
  children: React.ReactNode
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [collapsed, setCollapsed] = useState(true) // Sidebar starts collapsed
  const { user, logout } = useAuth()
  const pathname = usePathname()

  const menuItems = [
    {
      key: "/",
      icon: <HomeOutlined />,
      label: <Link href="/">Home</Link>,
    },
    {
      key: "/properties",
      icon: <SearchOutlined />,
      label: <Link href="/properties">Properties</Link>,
    },
    {
      key: "/favorites",
      icon: <HeartOutlined />,
      label: <Link href="/favorites">Favorites</Link>,
    },
    user && {
      key: "/dashboard",
      icon: <DashboardOutlined />,
      label: <Link href="/dashboard">Dashboard</Link>,
    },
    user && {
      key: "/properties/create",
      icon: <PlusOutlined />,
      label: <Link href="/properties/create">Add Property</Link>,
    },
  ].filter(Boolean)

  const userMenuItems = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: "Profile",
      onClick: () => console.log("Profile clicked"),
    },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: "Settings",
      onClick: () => console.log("Settings clicked"),
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Logout",
      onClick: logout,
    },
  ]

  return (
    <Layout className="bg-background min-h-screen">
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        className="bg-sidebar border-r border-sidebar-border"
        width={280}
      >
        <div className="flex items-center justify-center h-16 px-4 border-b border-sidebar-border bg-sidebar">
          <Logo collapsed={collapsed} />
        </div>

        <Menu
          theme="light"
          mode="inline"
          selectedKeys={[pathname]}
          items={menuItems}
          className="bg-sidebar text-sidebar-foreground border-none"
          style={{
            background: 'var(--sidebar)',
            color: 'var(--sidebar-foreground)',
          }}
        />
      </Sider>

      <Layout className="min-h-screen">
        <Header className="bg-background border-b border-border px-6 flex items-center justify-between shadow-sm">
          <div className="flex items-center">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              className="text-foreground hover:bg-accent mr-4"
            />

            <Title level={3} className="text-foreground m-0">
              Property Management
            </Title>
          </div>

          <Space size="large">
            <Badge count={3} size="small">
              <Button
                type="text"
                icon={<BellOutlined />}
                className="text-foreground hover:bg-accent"
              />
            </Badge>

            {user ? (
              <Dropdown
                menu={{
                  items: userMenuItems,
                  onClick: ({ key }) => {
                    const item = userMenuItems.find(item => item.key === key)
                    item?.onClick?.()
                  }
                }}
                placement="bottomRight"
              >
                <div className="flex items-center cursor-pointer hover:bg-accent px-3 py-2 rounded-md">
                  <Avatar
                    size="small"
                    icon={<UserOutlined />}
                    className="mr-2 bg-primary"
                  />
                  {!collapsed && (
                    <span className="text-foreground font-medium">
                      {user.first_name} {user.last_name}
                    </span>
                  )}
                </div>
              </Dropdown>
            ) : (
              <Space>
                <Link href="/login">
                  <Button type="text" className="text-foreground hover:bg-accent">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button type="primary">
                    Sign Up
                  </Button>
                </Link>
              </Space>
            )}
          </Space>
        </Header>

        <Content className="bg-background p-6">
          {children}
        </Content>
      </Layout>
    </Layout>
  )
}
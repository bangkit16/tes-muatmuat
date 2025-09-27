import React from 'react'
import SidebarMan from '../components/SidebarMan'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'

const Dashboard = ({
  children,
}: Readonly<{
  children?: React.ReactNode
}>) => {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <SidebarMan />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          {/* {children} */}
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Dashboard

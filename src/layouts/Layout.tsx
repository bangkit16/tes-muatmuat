import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'

const Layout = () => {
  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto h-screen bg-gray-50 py-6">
      {/* <Header /> */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout

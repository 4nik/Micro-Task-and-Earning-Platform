import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import { DataProvider } from '../context/DataProvider.jsx'

const MainLayout = () => {
  return (
    <DataProvider>
      <div>
        <Navbar />
        <Outlet />
      </div>
    </DataProvider>
  )
}

export default MainLayout

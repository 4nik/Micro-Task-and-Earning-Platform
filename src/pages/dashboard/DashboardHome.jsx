import React, { useContext } from 'react'
import AuthContext from '../../context/AuthContext'
import BuyerHome from './BuyerHome.jsx'
import WorkerHome from './WorkerHome.jsx'
import AdminHome from './AdminHome.jsx'

const DashboardHome = () => {
  const { user } = useContext(AuthContext)
  const storedRole = user ? localStorage.getItem(`role_${user.uid}`) : null
  const role = storedRole || user?.role || 'Buyer'

  if (role === 'Worker') return <WorkerHome />
  if (role === 'Admin') return <AdminHome />
  return <BuyerHome />
}

export default DashboardHome 
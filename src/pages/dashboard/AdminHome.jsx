import React, { useEffect, useState, useContext } from 'react'
import DataContext from '../../context/DataProvider.jsx'

const AdminHome = () => {
  const { payments } = useContext(DataContext)
  const [stats, setStats] = useState({ workers: 0, buyers: 0, totalCoins: 0, totalPayments: 0 })

  useEffect(() => {
    const allUsers = JSON.parse(localStorage.getItem('all_users') || '[]')
    const workers = allUsers.filter(u => u.role === 'Worker').length
    const buyers = allUsers.filter(u => u.role === 'Buyer').length
    const totalCoins = allUsers.reduce((sum, u) => sum + (u.coins || 0), 0)
    setStats({ workers, buyers, totalCoins, totalPayments: payments.length })
  }, [payments])

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Admin Overview</h2>
      <div className="stats shadow w-full">
        <div className="stat">
          <div className="stat-title">Total Workers</div>
          <div className="stat-value">{stats.workers}</div>
        </div>
        <div className="stat">
          <div className="stat-title">Total Buyers</div>
          <div className="stat-value">{stats.buyers}</div>
        </div>
        <div className="stat">
          <div className="stat-title">Total Coins</div>
          <div className="stat-value">{stats.totalCoins}</div>
        </div>
        <div className="stat">
          <div className="stat-title">Total Payments</div>
          <div className="stat-value">{stats.totalPayments}</div>
        </div>
      </div>
    </div>
  )
}

export default AdminHome 
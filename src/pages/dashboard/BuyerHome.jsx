import React from 'react'

const BuyerHome = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold">Buyer Dashboard</h1>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="stat bg-base-100 shadow">
        <div className="stat-title">Total Tasks</div>
        <div className="stat-value">0</div>
      </div>
      <div className="stat bg-base-100 shadow">
        <div className="stat-title">Pending Tasks</div>
        <div className="stat-value">0</div>
      </div>
      <div className="stat bg-base-100 shadow">
        <div className="stat-title">Total Paid</div>
        <div className="stat-value">0 Coins</div>
      </div>
    </div>
  </div>
)

export default BuyerHome 
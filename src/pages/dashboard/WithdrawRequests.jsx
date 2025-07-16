import React, { useContext } from 'react'
import DataContext from '../../context/DataProvider.jsx'

const WithdrawRequests = () => {
  const { withdrawals, approveWithdrawal } = useContext(DataContext)
  const pending = withdrawals.filter(w => w.status === 'pending')

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Withdraw Requests</h2>
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>User UID</th>
              <th>Coins</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pending.map((req, idx) => (
              <tr key={req.id}>
                <td>{idx + 1}</td>
                <td>{req.uid || 'Unknown'}</td>
                <td>{req.coins}</td>
                <td>{new Date(req.date).toLocaleString()}</td>
                <td className="capitalize">{req.status}</td>
                <td>
                  <button onClick={() => approveWithdrawal(req.id)} className="btn btn-success btn-xs">Payment Success</button>
                </td>
              </tr>
            ))}
            {pending.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">No pending withdrawal requests</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default WithdrawRequests 
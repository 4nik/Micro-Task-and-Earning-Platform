import React, { useContext } from 'react'
import DataContext from '../../context/DataProvider.jsx'

const PaymentHistory = () => {
  const { payments } = useContext(DataContext)
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Payment History</h1>
      {payments.length === 0 ? (
        <p>No payments yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Date</th>
                <th>Coins</th>
                <th>Amount ($)</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(p => (
                <tr key={p.id}>
                  <td>{new Date(p.date).toLocaleString()}</td>
                  <td>{p.coins}</td>
                  <td>${p.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default PaymentHistory 
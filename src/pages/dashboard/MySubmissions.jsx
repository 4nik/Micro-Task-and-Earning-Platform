import React, { useContext } from 'react'
import DataContext from '../../context/DataProvider.jsx'
import AuthContext from '../../context/AuthContext'

const MySubmissions = () => {
  const { submissions } = useContext(DataContext)
  const { user } = useContext(AuthContext)
  const my = submissions.filter(s => s.worker_email === user?.email)
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Submissions</h1>
      {my.length === 0 ? <p>No submissions yet.</p> : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead><tr><th>Task</th><th>Payable</th><th>Status</th></tr></thead>
            <tbody>
              {my.map(s => (
                <tr key={s.id} className={s.status === 'approved' ? 'text-success' : s.status === 'rejected' ? 'text-error' : ''}>
                  <td>{s.task_title}</td>
                  <td>{s.payable_amount}</td>
                  <td>{s.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
export default MySubmissions 
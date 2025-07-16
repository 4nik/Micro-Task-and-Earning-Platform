import React, { useEffect, useState, useContext } from 'react'
import AuthContext from '../../context/AuthContext'
import useAxiosSecure from '../../hooks/useAxiosSecure'

const MySubmissions = () => {
  const { user } = useContext(AuthContext)
  const axiosSecure = useAxiosSecure()
  const [my, setMy] = useState([])

  useEffect(() => {
    const fetchSubs = async () => {
      if(!user?.email) return
      try {
        const res = await axiosSecure.get(`/submissions/worker/${user.email}`)
        setMy(res.data)
      } catch(err){ console.error(err) }
    }
    fetchSubs()
  }, [user?.email])
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Submissions</h1>
      {my.length === 0 ? <p>No submissions yet.</p> : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead><tr><th>Task</th><th>Payable</th><th>Status</th></tr></thead>
            <tbody>
              {my.map(s => (
                <tr key={s._id} className={s.status === 'approved' ? 'text-success' : s.status === 'rejected' ? 'text-error' : ''}>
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
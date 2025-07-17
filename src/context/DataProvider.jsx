import React, { createContext, useEffect, useState, useContext } from 'react'
import AuthContext from './AuthContext'
import useAxiosSecure from '../hooks/useAxiosSecure'
import { toast } from 'react-toastify'

const DataContext = createContext(null)

const DataProvider = ({ children }) => {
  const { user } = useContext(AuthContext)
  const axiosSecure = useAxiosSecure()

  const [coins, setCoins] = useState(0)
  const [tasks, setTasks] = useState([])
  const [payments, setPayments] = useState([])
  const [withdrawals, setWithdrawals] = useState([])
  const [submissions, setSubmissions] = useState([])


  useEffect(() => {
    if (!user?.email) return

    const load = async () => {
      try {
        const [usersRes, tasksRes, payRes] = await Promise.all([
          axiosSecure.get('/users'),
          axiosSecure.get('/tasks'),
          axiosSecure.get(`/payments/${user.email}`)
        ])
        const me = usersRes.data.find(u => u.email === user.email)
        setCoins(me?.coins || 0)
        setTasks(tasksRes.data.filter(t => t.buyer_email === user.email))
        setPayments(payRes.data)
      } catch (err) { console.error(err) }
    }
    load()
  }, [user?.email])

  const addTask = async (task) => {
    try {
      const res = await axiosSecure.post('/tasks', task)
      setTasks(prev => [...prev, res.data])
      setCoins(prev => prev - task.cost)
      return true
    } catch {
      toast.error('Failed to add task')
      return false
    }
  }
  const updateTask = async (id, updatedFields) => {
    try {
      await axiosSecure.patch(`/tasks/${id}`, updatedFields)
      setTasks(prev => prev.map(t => t._id === id ? { ...t, ...updatedFields } : t))
    } catch { toast.error('Update failed') }
  }
  const deleteTask = async (t) => {
    try {
      await axiosSecure.delete(`/tasks/${t._id}`)
      setTasks(prev => prev.filter(x => x._id !== t._id))
      setCoins(prev => prev + t.cost)
    } catch { toast.error('Delete failed') }
  }

  const addSubmission = async (data) => {
    try {
      await axiosSecure.post('/submissions', data)
      toast.success('Submission sent')
    } catch { toast.error('Failed') }
  }
  const approveSubmission = (id) => axiosSecure.patch(`/submissions/${id}/status`, { status: 'approved' })
  const rejectSubmission = (id) => axiosSecure.patch(`/submissions/${id}/status`, { status: 'rejected' })

  const purchaseCoins = async (pack) => {
    try {
      await axiosSecure.post('/payments', { coins: pack.coins, email: user.email })
      setCoins(prev => prev + pack.coins)
      toast.success(`Purchased ${pack.coins} coins`)
    } catch { toast.error('Payment failed') }
  }

  const withdrawCoins = async (req) => {
    try {
      await axiosSecure.post('/withdrawals', { coins: req.coins })
      toast.success('Withdrawal requested')
      return true
    } catch {
      toast.error('Failed')
      return false
    }
  }
  const approveWithdrawal = async (id) => {
    try {
      await axiosSecure.patch(`/withdrawals/${id}/approve`)
      setWithdrawals(prev => prev.filter(w => w._id !== id))
      toast.success('Withdrawal approved')
    } catch { toast.error('Failed') }
  }

  return (
    <DataContext.Provider value={{ coins, tasks, payments, withdrawals, submissions, addTask, updateTask, deleteTask, addSubmission, approveSubmission, rejectSubmission, purchaseCoins, withdrawCoins, approveWithdrawal }}>
      {children}
    </DataContext.Provider>
  )
}

export default DataContext
export { DataProvider } 
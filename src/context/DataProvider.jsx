import React, { createContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const DataContext = createContext(null)

const DataProvider = ({ children }) => {
    // TODO: Replace with real backend
    const [coins, setCoins] = useState(() => parseInt(localStorage.getItem('coins')) || 0)
    const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('tasks') || '[]'))
    const [submissions, setSubmissions] = useState(() => JSON.parse(localStorage.getItem('submissions') || '[]'))
    const [payments, setPayments] = useState(() => JSON.parse(localStorage.getItem('payments') || '[]'))
    const [withdrawals, setWithdrawals] = useState(() => JSON.parse(localStorage.getItem('withdrawals') || '[]'))

    // TODO: Replace with real backend
    useEffect(() => { localStorage.setItem('coins', coins) }, [coins])
    useEffect(() => { localStorage.setItem('tasks', JSON.stringify(tasks)) }, [tasks])
    useEffect(() => { localStorage.setItem('submissions', JSON.stringify(submissions)) }, [submissions])
    useEffect(() => { localStorage.setItem('payments', JSON.stringify(payments)) }, [payments])
    useEffect(() => { localStorage.setItem('withdrawals', JSON.stringify(withdrawals)) }, [withdrawals])

    // TODO: Replace with real backend
    const uid = () => Date.now().toString()

    const addTask = (task, cost) => {
        if (cost > coins) return false
        setCoins(prev => prev - cost)
        setTasks(prev => [...prev, { ...task, id: uid(), createdAt: new Date().toISOString() }])
        toast.success('Task added')
        return true
    }

    const updateTask = (updated) => setTasks(prev => prev.map(t => t.id === updated.id ? updated : t))

    const deleteTask = (id) => {
        const t = tasks.find(t => t.id === id)
        if (!t) return
        // TODO: Replace with real backend
        const remaining = (t.required_workers || 0) * (t.payable_amount || 0)
        setCoins(prev => prev + remaining)
        setTasks(prev => prev.filter(t => t.id !== id))
        toast.success('Task deleted & coins refunded')
    }

    // TODO: Replace with real backend
    const approveSubmission = (submissionId) => {
        setSubmissions(prev => prev.map(s => s.id === submissionId ? { ...s, status: 'approved' } : s))
        const sub = submissions.find(s => s.id === submissionId)
        if (sub) {
            // TODO: Replace with real backend
        }
    }
    const rejectSubmission = (submissionId) => {
        setSubmissions(prev => prev.map(s => s.id === submissionId ? { ...s, status: 'rejected' } : s))
        const sub = submissions.find(s => s.id === submissionId)
        if (sub) {
            // TODO: Replace with real backend
            setTasks(prev => prev.map(t => t.id === sub.taskId ? { ...t, required_workers: (t.required_workers || 0) + 1 } : t))
        }
    }

    const purchaseCoins = (pack) => {
        // TODO: Replace with real backend
        setTimeout(() => {
            setCoins(prev => prev + pack.coins)
            setPayments(prev => [...prev, { id: uid(), ...pack, date: new Date().toISOString() }])
            toast.success(`Purchased ${pack.coins} coins`)
        }, 1000)
    }

    const addSubmission = (submission) => {
        setSubmissions(prev => [...prev, { id: uid(), status: 'pending', ...submission }])
        // decrease required_workers by 1 on task
        setTasks(prev => prev.map(t => t.id === submission.taskId ? { ...t, required_workers: Math.max((t.required_workers || 1) - 1, 0) } : t))
        toast.success('Submission sent')
    }

    const withdrawCoins = (req) => {
        const { coins: c } = req
        if (c > coins || c < 200) {
            toast.error('Invalid withdrawal amount')
            return false
        }
        setCoins(prev => prev - c)
        setWithdrawals(prev => [...prev, { id: uid(), status: 'pending', date: new Date().toISOString(), ...req }])
        toast.success('Withdrawal request submitted')
        return true
    }

    return (
        <DataContext.Provider value={{ coins, tasks, submissions, payments, withdrawals, addTask, updateTask, deleteTask, addSubmission, approveSubmission, rejectSubmission, purchaseCoins, withdrawCoins }}>
            {children}
        </DataContext.Provider>
    )
}

export default DataContext
export { DataProvider } 
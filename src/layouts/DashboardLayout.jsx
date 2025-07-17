import React, { useContext } from 'react'
import { Outlet, NavLink } from 'react-router'
import AuthContext from '../context/AuthContext'
import useUserRole from '../hooks/useUserRole'
import DataContext, { DataProvider } from '../context/DataProvider.jsx'
import logoImg from '../assets/micro-task-logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell } from '@fortawesome/free-solid-svg-icons'

// separate content component
const DashboardContent = () => {
    const { user } = useContext(AuthContext)
    const { coins } = useContext(DataContext)
    const { role: fetchedRole, roleLoading } = useUserRole()
    const stored = localStorage.getItem('current_role') || 'buyer'
    const role = fetchedRole || stored

    if (roleLoading) {
        return <span className="loading loading-spinner loading-lg"></span>
    }

    const navItems = {
        Worker: [
            { to: '/dashboard/worker-home', label: 'Home' },
            { to: '/dashboard/task-list', label: 'Task List' },
            { to: '/dashboard/my-submissions', label: 'My Submissions' },
            { to: '/dashboard/withdrawals', label: 'Withdrawals' },
            { to: '/dashboard/approved-submissions', label: 'Approved Submission' }
        ],
        Buyer: [
            { to: '/dashboard', label: 'Home' },
            { to: '/dashboard/add-task', label: 'Add New Task' },
            { to: '/dashboard/my-tasks', label: 'My Tasks' },
            { to: '/dashboard/review', label: 'Task To Review' },
            { to: '/dashboard/purchase', label: 'Purchase Coin' },
            { to: '/dashboard/payments', label: 'Payment History' }
        ],
        Admin: [
            { to: '/dashboard', label: 'Home' },
            { to: '/dashboard/manage-users', label: 'Manage Users' },
            { to: '/dashboard/manage-tasks', label: 'Manage Tasks' },
            { to: '/dashboard/withdraw-requests', label: 'Withdraw Requests' }
        ]
    }

    const formattedRole = role.charAt(0).toUpperCase() + role.slice(1)
    const links = navItems[formattedRole] || navItems['Buyer']

    return (
        <div className="min-h-screen flex flex-col" data-theme="light">
            <header className="w-full flex items-center justify-between px-4 lg:px-8 py-3 bg-[#F8F5EF] shadow-sm border-b border-gray-200">
                <div className="flex items-center gap-3">
                    <img src={logoImg} alt="Microtask" className="h-8 w-auto" />
                    <h2 className="font-bold text-lg">Dashboard</h2>
                </div>
                <div className="ml-auto flex items-center gap-4 text-sm">
                    <span className="font-medium">Coins: {coins}</span>
                    <button className="btn btn-ghost btn-circle">
                        <FontAwesomeIcon icon={faBell} />
                    </button>
                    <div className="avatar placeholder online">
                        <div className="w-8 rounded-full">
                            <img src={user?.photoURL || logoImg} alt="avatar" />
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                <aside className="w-60 bg-base-200 p-4 overflow-y-auto hidden md:block">
                    <h3 className="mb-4 font-semibold uppercase text-xs text-gray-500">Navigation</h3>
                    <ul className="menu p-0">
                        {links.map(({ to, label }) => (
                            <li key={to}>
                                <NavLink to={to} className={({ isActive }) => isActive ? 'active font-semibold' : ''}>{label}</NavLink>
                            </li>
                        ))}
                    </ul>
                </aside>

                <main className="flex-1 overflow-y-auto p-4">
                    <Outlet />
                </main>
            </div>

            <footer className="p-4 text-center text-sm bg-base-200">© {new Date().getFullYear()} Microtask Platform</footer>
        </div>
    )
}

const DashboardLayout = () => (
    <DataProvider>
        <DashboardContent />
    </DataProvider>
)

export default DashboardLayout 
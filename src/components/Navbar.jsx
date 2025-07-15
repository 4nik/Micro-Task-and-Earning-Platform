import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import AuthContext from '../context/AuthContext'
import logoImg from '../assets/micro-task-logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faCoins } from '@fortawesome/free-solid-svg-icons'

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext)
  const navigate = useNavigate()
  const [coins] = useState(0) // TODO: replace with real data when backend ready

  const handleLogout = async () => {
    try {
      await logOut()
      navigate('/')
    } catch (err) {
      console.error(err)
    }
  }

  const mobileLinks = (
    <>
      {user ? (
        <>
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li className="pointer-events-none"><span className="flex items-center gap-1"><FontAwesomeIcon icon={faCoins} className="text-yellow-400" /> {coins}</span></li>
          <li><button onClick={handleLogout}>Logout</button></li>
        </>
      ) : (
        <>
          <li><Link to="/auth/login">Login</Link></li>
          <li><Link to="/auth/register">Register</Link></li>
        </>
      )}
      <li><a href="https://github.com/client-repo" target="_blank" rel="noopener noreferrer">Join as Developer</a></li>
    </>
  )

  return (
    <div data-theme="dark"className="navbar bg-base-100 shadow-md sticky top-0 z-50">
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <label tabIndex={0} className="btn btn-ghost">
            <FontAwesomeIcon icon={faBars} className="h-5 w-5" />
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            {mobileLinks}
          </ul>
        </div>

        <Link to="/" className="btn btn-ghost normal-case text-xl flex items-center gap-2">
          <img src={logoImg} alt="Logo" className="w-8 h-8" />
          MicroTaske
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {user && <li><Link to="/dashboard">Dashboard</Link></li>}
        </ul>
      </div>

      <div className="navbar-end gap-2">
        {user ? (
          <>
            <span className="hidden lg:inline-flex text-sm mr-2 items-center gap-1"><FontAwesomeIcon icon={faCoins} className="text-yellow-400" /> <strong>{coins}</strong></span>
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-8 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  <img src={user.photoURL || logoImg} alt="user avatar" />
                </div>
              </label>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52"
              >
                <li className="font-semibold pointer-events-none">{user.displayName || 'User'}</li>
                <li><Link to="/dashboard">Dashboard</Link></li>
                <li><button onClick={handleLogout}>Logout</button></li>
              </ul>
            </div>
          </>
        ) : (
          <>
            <Link to="/auth/login" className="btn btn-sm btn-ghost">Login</Link>
            <Link to="/auth/register" className="btn btn-sm btn-secondary text-white">Register</Link>
          </>
        )}

        <a
          href="https://github.com/client-repo"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline btn-sm hidden lg:inline-flex"
        >
          Join as Developer
        </a>
      </div>
    </div>
  )
}

export default Navbar

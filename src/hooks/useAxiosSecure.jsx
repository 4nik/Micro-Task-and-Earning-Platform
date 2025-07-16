import axios from 'axios'
import { useNavigate } from 'react-router'
import { useContext } from 'react'
import AuthContext from '../context/AuthContext'

const axiosSecure = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  withCredentials: true,
})

const useAxiosSecure = () => {
  const navigate = useNavigate()
  const { user, logOut } = useContext(AuthContext)

  // No Authorization header; backend uses httpOnly cookie

  axiosSecure.interceptors.response.use(
    (res) => res,
    (error) => {
      const status = error.response?.status
      if (status === 401 || status === 403) {
        logOut?.()
        navigate('/auth/login')
      }
      return Promise.reject(error)
    },
  )

  return axiosSecure
}

export default useAxiosSecure 
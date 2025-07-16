import axios from 'axios'
import { useNavigate } from 'react-router'
import { useContext } from 'react'
import AuthContext from '../context/AuthContext'

const axiosSecure = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // placeholder base
})

const useAxiosSecure = () => {
  const navigate = useNavigate()
  const { user, logOut } = useContext(AuthContext)

  axiosSecure.interceptors.request.use(
    async (config) => {
      if (user && user.accessToken) {
        config.headers.Authorization = `Bearer ${user.accessToken}`
      }
      return config
    },
    (error) => Promise.reject(error),
  )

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
import { useQuery } from '@tanstack/react-query'
import { useContext } from 'react'
import AuthContext from '../context/AuthContext'
import useAxiosSecure from './useAxiosSecure'

const useUserRole = () => {
  const { user, loading: authLoading } = useContext(AuthContext)
  const axiosSecure = useAxiosSecure()

  const {
    data: role = 'buyer',
    isLoading: roleLoading,
  } = useQuery({
    queryKey: ['userRole', user?.email],
    enabled: !authLoading && !!user?.email,
    queryFn: async () => {
      // placeholder: get user by email (won't actually work on JSONPlaceholder)
      if (user.email?.endsWith('admin.com')) return 'admin'
      return 'buyer'
    },
  })

  return { role, roleLoading: authLoading || roleLoading }
}

export default useUserRole 
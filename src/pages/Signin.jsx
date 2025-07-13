import React, { useState } from 'react'
import { Button, TextInput } from 'flowbite-react'
import { Link, useNavigate, useLocation } from 'react-router'
// TODO: import AuthContext when implemented
import { toast } from 'react-toastify'
import BgImage from '../assets/bg-login.png'

const Signin = () => {
  // TODO: replace with AuthContext values
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const handleSignin = async (e) => {
    e.preventDefault()
    const form = e.target
    const email = form.email.value
    const password = form.password.value

    // simple validation
    if (!email || !password) {
      toast.error('Please fill in all fields')
      return
    }

    // TODO: integrate with AuthContext signIn
    setLoading(true)
    
  }

  const handleGoogleSignin = async () => {
    // TODO: integrate Google sign-in
    toast.info('Google sign-in coming soon')
  }

  return (
    <div
      className="relative flex min-h-screen items-center justify-start overflow-hidden bg-gray-900 text-white"
      style={{ backgroundImage: `url(${BgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40" />

      <div className="relative z-10 w-full max-w-md px-8 py-10 lg:ml-24">
        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Welcome Back</p>
        <h2 className="mt-2 text-4xl font-extrabold text-white">
          Sign in<span className="text-blue-500">.</span>
        </h2>
        <p className="mt-4 text-sm text-gray-300">
          Don't have an account?{' '}
          <Link to="/auth/register" className="font-semibold text-blue-500 hover:underline">
            Create one
          </Link>
        </p>

        <form className="mt-10 space-y-4" onSubmit={handleSignin}>
          <div>
            <TextInput
              id="email"
              name="email"
              type="email"
              placeholder="johndoe@hotmail.com"
              required
              sizing="lg"
              className="bg-gray-800/60 py-1 pl-2 placeholder-gray-400 text-white text-base rounded-lg"
            />
          </div>

          <div>
            <TextInput
              id="password"
              name="password"
              type="password"
              placeholder="********"
              required
              sizing="lg"
              className="bg-gray-800/60 py-1 pl-2 placeholder-gray-400 text-white text-base rounded-lg"
            />
          </div>

          <div className="mt-8">
            <Button
              type="submit"
              disabled={loading}
              className="w-full pl-4 cursor-pointer rounded-lg bg-gray-600/60 py-2 text-sm font-semibold"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </div>
        </form>

        <div className="my-6 flex items-center justify-center">
          <span className="h-px flex-1 bg-gray-600" />
          <span className="px-3 text-xs uppercase text-gray-400">or</span>
          <span className="h-px flex-1 bg-gray-600" />
        </div>

        <Button
          color="light"
          onClick={handleGoogleSignin}
          className="mx-auto flex w-full items-center justify-center gap-2 bg-gray-100 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          <span className="text-red-500">G</span> Sign in with Google
        </Button>
      </div>
    </div>
  )
}

export default Signin 
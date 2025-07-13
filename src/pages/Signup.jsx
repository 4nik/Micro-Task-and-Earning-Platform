import React, { useState, useRef } from 'react'
import { Button, Label, TextInput, Select } from 'flowbite-react'
import BgImage from '../assets/bg-login.png'
import { Link, useNavigate, useLocation } from 'react-router'
// TODO: When AuthContext is implemented, import and use it here
import { toast } from 'react-toastify'

const Signup = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'
  const [loading, setLoading] = useState(false)

  const signUp = async (email, password, displayName, photoURL, role) => {
    // TODO: integrate with real authentication service
    
  }



  const validatePassword = (password) => {
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long')
      return false
    }
    if (!/[A-Z]/.test(password)) {
      toast.error('Password must contain at least one uppercase letter')
      return false
    }
    if (!/[a-z]/.test(password)) {
      toast.error('Password must contain at least one lowercase letter')
      return false
    }
    return true
  }

  const formRef = useRef(null)

  const handleSignup = async (e) => {
    e.preventDefault()
    const form = e.target

    const firstName = form.firstName.value
    const lastName = form.lastName.value
    const photoURL = form.photoURL.value
    const email = form.email.value
    const password = form.password.value
    const role = form.role.value

    const displayName = `${firstName} ${lastName}`.trim()

    if (!validatePassword(password)) return

    try {
      setLoading(true)
      await signUp(email, password, displayName, photoURL, role)
      setLoading(false)
      navigate(from, { replace: true })
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div
      className="relative flex min-h-screen items-center justify-start overflow-hidden bg-gray-900 text-white"
      style={{ backgroundImage: `url(${BgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40" />

      <div className="relative z-10 w-full max-w-md px-8 py-10 lg:ml-24">
        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Start for free</p>
        <h2 className="mt-2 text-4xl font-extrabold text-white">
          Create new account<span className="text-blue-500">.</span>
        </h2>
        <p className="mt-4 text-sm text-gray-300">
          Already A Member?{' '}
          <Link to="/auth/login" className="font-semibold text-blue-500 hover:underline">
            Log In
          </Link>
        </p>

        <form ref={formRef} className="mt-10 space-y-4" onSubmit={handleSignup}>
          <div className="flex gap-4">
            <div className="w-1/2">
              <Label htmlFor="firstName" value="First name" className="mb-2 block text-xs font-medium text-gray-300" />
              <TextInput
                id="firstName"
                type="text"
                name="firstName"
                placeholder="John"
                required
                sizing="lg"
                className="bg-gray-800/60 pl-2 py-1 placeholder-gray-400 text-white text-base rounded-lg"
              />
            </div>
            <div className="w-1/2">
              <Label htmlFor="lastName" value="Last name" className="mb-2 block text-xs font-medium text-gray-300" />
            <TextInput
                id="lastName"
                name="lastName"
                placeholder="Doe"
              required
                sizing="lg"
                className="bg-gray-800/60 pl-2 py-1 placeholder-gray-400 text-white text-base rounded-lg"
            />
            </div>
          </div>

          <div>
            <Label htmlFor="email" value="Email" className="mb-2 block text-xs font-medium text-gray-300" />
            <TextInput
              id="email"
              type="email"
              name="email"
              placeholder="johndoe@hotmail.com"
              required
              sizing="lg"
              className="bg-gray-800/60 pl-2 py-1 placeholder-gray-400 text-white text-base rounded-lg"
            />
          </div>

          <div>
            <Label htmlFor="photoURL" value="Profile Picture URL" className="mb-2 block text-xs font-medium text-gray-300" />
            <TextInput
              id="photoURL"
              name="photoURL"
              placeholder="https://example.com/avatar.jpg"
              required
              sizing="lg"
              className="bg-gray-800/60 pl-2 py-1 placeholder-gray-400 text-white text-base rounded-lg"
            />
          </div>

          <div>
            <Label htmlFor="password" value="Password" className="mb-2 block text-xs font-medium text-gray-300" />
            <TextInput
              id="password"
              type="password"
              name="password"
              placeholder="********"
              required
              sizing="lg"
              className="bg-gray-800/60 pl-2 py-1 placeholder-gray-400 text-white text-base rounded-lg"
            />
          </div>

          <div>
            <Label htmlFor="role" value="Select Role" className="mb-2 block text-xs font-medium text-gray-300" />
            <Select
              id="role"
              name="role"
              required
              sizing="lg"
              color="gray"
              className="bg-gray-800/60 pl-2 py-1 text-white text-base rounded-lg [&_option]:bg-gray-800 [&_option]:text-white [&_option:hover]:bg-gray-600"
            >
              <option value="Worker">Worker</option>
              <option value="Buyer">Buyer</option>
            </Select>
          </div>

          <div className="mt-8">
            <Button
              type="submit"
              disabled={loading}
              className="w-full pl-4 cursor-pointer rounded-full bg-gray-600/60 py-2 text-sm font-semibold"
            >
              {loading ? 'Creating...' : 'Create account'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Signup

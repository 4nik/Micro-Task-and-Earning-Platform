import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import router from './routes/router.jsx'
import AuthProvider from './context/AuthProvider.jsx'
import { DataProvider } from './context/DataProvider.jsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <AuthProvider>
      <DataProvider>
        <RouterProvider router={router} />
        <ToastContainer position="top-center" autoClose={3000} theme="dark" />
      </DataProvider>
    </AuthProvider>
  </StrictMode>,
)

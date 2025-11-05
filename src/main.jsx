import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AdminAuthProvider } from './context/AdminAuthContext.jsx'
import { EmployerAuthProvider } from './context/EmployerAuthContext.jsx'
import { JobSeekerAuthProvider } from './context/JobSeekerAuthContext.jsx'
import { Toaster } from 'react-hot-toast'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AdminAuthProvider>
      <EmployerAuthProvider>
        <JobSeekerAuthProvider>
          <App />
          <Toaster />
        </JobSeekerAuthProvider>
      </EmployerAuthProvider>
    </AdminAuthProvider>
  </StrictMode>
)

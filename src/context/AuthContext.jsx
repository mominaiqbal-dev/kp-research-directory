import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'kp_research_auth_user'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) return JSON.parse(raw)
    } catch {}
    return null
  })

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
      else localStorage.removeItem(STORAGE_KEY)
    } catch {}
  }, [user])

  const login = async ({ email, password }) => {
    // Simulate backend API call that returns { token, role, userData }
    // In real app: const response = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
    
    // Check if email exists in researchers database
    const researcherEmails = [
      'mominaiqbal421@gmail.com',
      'hamza.ali@example.edu.pk',
      'ayesha.rahman@example.edu.pk',
      'bilal.ahmed@example.edu.pk',
      'zainab.khan@example.edu.pk'
    ]
    
    // Mock role assignment based on email for demo (replace with real API)
    let role = 'viewer' // default
    if (email.includes('admin')) {
      role = 'admin'
    } else if (email.includes('researcher') || researcherEmails.includes(email)) {
      role = 'researcher'
    }
    
    const token = 'mock_jwt_token_' + Math.random().toString(36).substring(7)
    const authUser = { 
      email, 
      name: email.split('@')[0], 
      role,
      token 
    }
    
    setUser(authUser)
    return authUser
  }

  const register = ({ name, email, password, role = 'researcher' }) => {
    const authUser = { name, email, role }
    setUser(authUser)
    return authUser
  }

  const logout = () => setUser(null)

  const value = useMemo(() => ({ user, login, register, logout }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

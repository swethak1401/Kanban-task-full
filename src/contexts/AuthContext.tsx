'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { apiService, ApiError } from '@/services/api'

interface User {
  id: number
  email: string
  name: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (data: { name?: string; avatar?: string }) => Promise<void>
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const isAuthenticated = !!user && apiService.isAuthenticated()

  // Load user on mount
  useEffect(() => {
    const loadUser = async () => {
      try {
        if (apiService.isAuthenticated()) {
          const savedUser = apiService.getCurrentUser()
          if (savedUser) {
            setUser(savedUser)
          } else {
            // Verify token with server
            const response = await apiService.getProfile()
            if (response.success && response.data?.user) {
              setUser(response.data.user)
              localStorage.setItem('user', JSON.stringify(response.data.user))
            } else {
              apiService.clearAuth()
            }
          }
        }
      } catch (error) {
        console.error('Failed to load user:', error)
        apiService.clearAuth()
      } finally {
        setLoading(false)
      }
    }

    loadUser()
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const response = await apiService.login({ email, password })
      if (response.success && response.data?.user) {
        setUser(response.data.user)
      } else {
        throw new Error(response.message || 'Login failed')
      }
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(error.message)
      }
      throw new Error('Login failed. Please try again.')
    }
  }

  const register = async (email: string, password: string, name: string) => {
    try {
      const response = await apiService.register({ email, password, name })
      if (response.success && response.data?.user) {
        setUser(response.data.user)
      } else {
        throw new Error(response.message || 'Registration failed')
      }
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(error.message)
      }
      throw new Error('Registration failed. Please try again.')
    }
  }

  const logout = async () => {
    try {
      await apiService.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setUser(null)
    }
  }

  const updateProfile = async (data: { name?: string; avatar?: string }) => {
    try {
      const response = await apiService.updateProfile(data)
      if (response.success && response.data?.user) {
        setUser(response.data.user)
        localStorage.setItem('user', JSON.stringify(response.data.user))
      }
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(error.message)
      }
      throw new Error('Profile update failed. Please try again.')
    }
  }

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

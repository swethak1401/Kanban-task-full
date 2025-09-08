'use client'
import { ReactNode } from 'react'
import { AuthProvider } from './AuthContext'

interface AuthProviderWrapperProps {
  children: ReactNode
}

export function AuthProviderWrapper({ children }: AuthProviderWrapperProps) {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  )
}

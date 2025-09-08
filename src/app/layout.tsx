import type { Metadata } from 'next'
import './globals.css'
import { AuthProviderWrapper } from '@/contexts/AuthProviderWrapper'

export const metadata: Metadata = {
  title: 'TaskFlow Pro',
  description: 'Modern productivity application with Kanban boards and authentication',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-space-dark text-white overflow-hidden">
        <AuthProviderWrapper>
          {children}
        </AuthProviderWrapper>
      </body>
    </html>
  )
}

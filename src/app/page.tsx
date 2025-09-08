'use client'

import { Suspense } from 'react'
import GeometricBackground from '@/components/GeometricBackground'
import KanbanBoard from '@/components/KanbanBoard'
import { TaskProvider } from '@/store/taskStore'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import Header from '@/components/Header'

export default function Home() {
  return (
    <ProtectedRoute>
      <TaskProvider>
        <div className="relative w-full h-screen overflow-hidden">
          {/* Geometric Background */}
          <GeometricBackground />
          
          <Header />
          
          {/* Main Content */}
          <div className="relative z-10 pt-32 pb-8 px-8 h-full">
            <KanbanBoard />
          </div>
        </div>
      </TaskProvider>
    </ProtectedRoute>
  )
}

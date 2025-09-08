'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Database, Trash2 } from 'lucide-react'

interface DebugStorageProps {
  isOpen: boolean
  onClose: () => void
}

export default function DebugStorage({ isOpen, onClose }: DebugStorageProps) {
  const [storageData, setStorageData] = useState<any>({})

  useEffect(() => {
    if (isOpen) {
      loadStorageData()
    }
  }, [isOpen])

  const loadStorageData = () => {
    const data: any = {}
    
    // Get all localStorage items related to our app
    const keys = ['dailyGoal', 'productivityGoals', 'spaceKanbanBoard']
    keys.forEach(key => {
      const value = localStorage.getItem(key)
      if (value) {
        try {
          data[key] = JSON.parse(value)
        } catch {
          data[key] = value
        }
      }
    })

    // Get schedules
    const scheduleKeys = Object.keys(localStorage).filter(key => key.startsWith('schedule-'))
    scheduleKeys.forEach(key => {
      const value = localStorage.getItem(key)
      if (value) {
        try {
          data[key] = JSON.parse(value)
        } catch {
          data[key] = value
        }
      }
    })

    setStorageData(data)
  }

  const clearStorage = () => {
    if (confirm('Are you sure you want to clear all saved data?')) {
      localStorage.clear()
      setStorageData({})
      alert('All data cleared!')
    }
  }

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-gradient-to-br from-gray-900/95 to-gray-800/95 rounded-2xl border border-gray-600/30 backdrop-blur-lg"
      >
        {/* Header */}
        <div className="sticky top-0 bg-gray-900/80 backdrop-blur-sm p-6 border-b border-gray-600/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Database className="w-6 h-6 text-green-400" />
              <h2 className="text-xl font-bold text-white">Storage Debug</h2>
            </div>
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={clearStorage}
                className="flex items-center space-x-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-all text-sm"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={loadStorageData}
            className="mb-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-all"
          >
            Refresh Data
          </motion.button>

          {Object.keys(storageData).length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              No data found in localStorage
            </div>
          ) : (
            <div className="space-y-4">
              {Object.entries(storageData).map(([key, value]) => (
                <div key={key} className="bg-gray-800/50 p-4 rounded-lg border border-gray-600/30">
                  <h3 className="text-green-400 font-medium mb-2">{key}</h3>
                  <pre className="text-gray-300 text-sm overflow-x-auto bg-gray-900/50 p-3 rounded">
                    {JSON.stringify(value, null, 2)}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

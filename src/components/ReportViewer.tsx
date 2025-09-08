'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, FileText, Download, Calendar, TrendingUp, Clock, CheckCircle } from 'lucide-react'

interface ReportViewerProps {
  isOpen: boolean
  onClose: () => void
  taskData: any
}

export default function ReportViewer({ isOpen, onClose, taskData }: ReportViewerProps) {
  const [activeTab, setActiveTab] = useState<'daily' | 'weekly' | 'monthly'>('weekly')

  if (!isOpen) return null

  // Mock report data (in a real app, this would come from your analytics service)
  const reportData = {
    daily: {
      tasksCompleted: 3,
      hoursWorked: 6.5,
      productivityScore: 85,
      topCategory: 'Development'
    },
    weekly: {
      tasksCompleted: 23,
      hoursWorked: 42,
      productivityScore: 78,
      topCategory: 'Design',
      weeklyGrowth: 12
    },
    monthly: {
      tasksCompleted: 89,
      hoursWorked: 168,
      productivityScore: 82,
      topCategory: 'Management',
      monthlyGrowth: 8
    }
  }

  const currentData = reportData[activeTab]

  const exportReport = () => {
    const reportContent = `
TaskFlow Pro - ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Report
Generated: ${new Date().toLocaleDateString()}

Summary:
- Tasks Completed: ${currentData.tasksCompleted}
- Hours Worked: ${currentData.hoursWorked}
- Productivity Score: ${currentData.productivityScore}%
- Top Category: ${currentData.topCategory}

Productivity Insights:
${activeTab === 'daily' ? '- Focus on completing 3-5 tasks per day' : ''}
${activeTab === 'weekly' ? `- Weekly growth: ${currentData.weeklyGrowth}%` : ''}
${activeTab === 'monthly' ? `- Monthly growth: ${currentData.monthlyGrowth}%` : ''}
    `

    const blob = new Blob([reportContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `taskflow-${activeTab}-report-${new Date().toISOString().split('T')[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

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
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-900/95 to-gray-800/95 rounded-2xl border border-gray-600/30 backdrop-blur-lg"
      >
        {/* Header */}
        <div className="sticky top-0 bg-gray-900/80 backdrop-blur-sm p-6 border-b border-gray-600/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">Productivity Report</h2>
            </div>
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={exportReport}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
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

          {/* Tab Navigation */}
          <div className="flex space-x-1 mt-4 bg-gray-800/50 p-1 rounded-lg">
            {(['daily', 'weekly', 'monthly'] as const).map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 p-4 rounded-lg border border-blue-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-200 text-sm">Tasks Completed</p>
                  <p className="text-2xl font-bold text-white">{currentData.tasksCompleted}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-blue-400" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 p-4 rounded-lg border border-green-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-200 text-sm">Hours Worked</p>
                  <p className="text-2xl font-bold text-white">{currentData.hoursWorked}h</p>
                </div>
                <Clock className="w-8 h-8 text-green-400" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 p-4 rounded-lg border border-purple-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm">Productivity Score</p>
                  <p className="text-2xl font-bold text-white">{currentData.productivityScore}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-400" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 p-4 rounded-lg border border-orange-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-200 text-sm">Top Category</p>
                  <p className="text-lg font-bold text-white">{currentData.topCategory}</p>
                </div>
                <Calendar className="w-8 h-8 text-orange-400" />
              </div>
            </div>
          </div>

          {/* Detailed Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Trends */}
            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-600/30">
              <h3 className="text-lg font-semibold text-white mb-4">Performance Trends</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">Task Completion Rate</span>
                    <span className="text-white">{currentData.productivityScore}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${currentData.productivityScore}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">Focus Efficiency</span>
                    <span className="text-white">92%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-[92%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">Time Management</span>
                    <span className="text-white">88%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full w-[88%]"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Insights & Recommendations */}
            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-600/30">
              <h3 className="text-lg font-semibold text-white mb-4">Insights & Recommendations</h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                  <h4 className="text-blue-200 font-medium text-sm">Peak Performance</h4>
                  <p className="text-gray-300 text-sm">Your most productive hours are 9-11 AM</p>
                </div>

                <div className="p-3 bg-green-500/20 border border-green-500/30 rounded-lg">
                  <h4 className="text-green-200 font-medium text-sm">Strength</h4>
                  <p className="text-gray-300 text-sm">Excellent at maintaining focus during deep work sessions</p>
                </div>

                <div className="p-3 bg-orange-500/20 border border-orange-500/30 rounded-lg">
                  <h4 className="text-orange-200 font-medium text-sm">Improvement Area</h4>
                  <p className="text-gray-300 text-sm">Consider shorter breaks between tasks for better momentum</p>
                </div>

                {(activeTab === 'weekly' || activeTab === 'monthly') && (
                  <div className="p-3 bg-purple-500/20 border border-purple-500/30 rounded-lg">
                    <h4 className="text-purple-200 font-medium text-sm">Growth</h4>
                    <p className="text-gray-300 text-sm">
                      {activeTab === 'weekly' 
                        ? `${currentData.weeklyGrowth}% improvement from last week` 
                        : `${currentData.monthlyGrowth}% improvement from last month`
                      }
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Task Breakdown */}
          <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-600/30">
            <h3 className="text-lg font-semibold text-white mb-4">Task Category Breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-400 font-bold">40%</span>
                </div>
                <p className="text-gray-300 text-sm">Development</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-green-400 font-bold">35%</span>
                </div>
                <p className="text-gray-300 text-sm">Design</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-purple-400 font-bold">25%</span>
                </div>
                <p className="text-gray-300 text-sm">Planning</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

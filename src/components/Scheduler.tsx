'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Calendar, Clock, Plus, Save, Trash2 } from 'lucide-react'

interface ScheduleItem {
  id: string
  title: string
  time: string
  duration: number
  type: 'task' | 'break' | 'meeting'
  priority: 'low' | 'medium' | 'high'
}

interface SchedulerProps {
  isOpen: boolean
  onClose: () => void
}

export default function Scheduler({ isOpen, onClose }: SchedulerProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>([])

  // Load schedule for selected date
  useEffect(() => {
    const savedSchedule = localStorage.getItem(`schedule-${selectedDate}`)
    if (savedSchedule) {
      try {
        const schedule = JSON.parse(savedSchedule)
        setScheduleItems(schedule)
      } catch (error) {
        console.error('Error loading schedule:', error)
        // Set default schedule for today only
        if (selectedDate === new Date().toISOString().split('T')[0]) {
          setScheduleItems([
            {
              id: '1',
              title: 'Morning Planning',
              time: '09:00',
              duration: 30,
              type: 'task',
              priority: 'high'
            },
            {
              id: '2', 
              title: 'Deep Work Session',
              time: '09:30',
              duration: 90,
              type: 'task',
              priority: 'high'
            },
            {
              id: '3',
              title: 'Coffee Break',
              time: '11:00',
              duration: 15,
              type: 'break',
              priority: 'low'
            }
          ])
        } else {
          setScheduleItems([])
        }
      }
    } else {
      // Set default schedule for today only
      if (selectedDate === new Date().toISOString().split('T')[0]) {
        setScheduleItems([
          {
            id: '1',
            title: 'Morning Planning',
            time: '09:00',
            duration: 30,
            type: 'task',
            priority: 'high'
          },
          {
            id: '2', 
            title: 'Deep Work Session',
            time: '09:30',
            duration: 90,
            type: 'task',
            priority: 'high'
          }
        ])
      } else {
        setScheduleItems([])
      }
    }
  }, [selectedDate])

  const [newItem, setNewItem] = useState({
    title: '',
    time: '',
    duration: 60,
    type: 'task' as 'task' | 'break' | 'meeting',
    priority: 'medium' as 'low' | 'medium' | 'high'
  })

  const addScheduleItem = () => {
    if (newItem.title && newItem.time) {
      const item: ScheduleItem = {
        id: Date.now().toString(),
        ...newItem
      }
      setScheduleItems([...scheduleItems, item].sort((a, b) => a.time.localeCompare(b.time)))
      setNewItem({
        title: '',
        time: '',
        duration: 60,
        type: 'task',
        priority: 'medium'
      })
    }
  }

  const removeScheduleItem = (id: string) => {
    setScheduleItems(scheduleItems.filter(item => item.id !== id))
  }

  const saveSchedule = () => {
    localStorage.setItem(`schedule-${selectedDate}`, JSON.stringify(scheduleItems))
    // Show success message or notification
    const scheduleCount = scheduleItems.length
    const message = `Schedule saved successfully! ${scheduleCount} items scheduled for ${selectedDate}`
    alert(message)
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'task': return 'bg-blue-500/20 border-blue-500/30 text-blue-200'
      case 'break': return 'bg-green-500/20 border-green-500/30 text-green-200'
      case 'meeting': return 'bg-purple-500/20 border-purple-500/30 text-purple-200'
      default: return 'bg-gray-500/20 border-gray-500/30 text-gray-200'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const totalHours = scheduleItems.reduce((total, item) => total + item.duration, 0) / 60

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
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-900/95 to-gray-800/95 rounded-2xl border border-gray-600/30 backdrop-blur-lg"
      >
        {/* Header */}
        <div className="sticky top-0 bg-gray-900/80 backdrop-blur-sm p-6 border-b border-gray-600/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Calendar className="w-6 h-6 text-orange-400" />
              <h2 className="text-2xl font-bold text-white">Schedule Manager</h2>
            </div>
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={saveSchedule}
                className="flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-500 transition-all"
              >
                <Save className="w-4 h-4" />
                <span>Save Schedule</span>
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

          {/* Date Selector */}
          <div className="flex items-center space-x-4 mt-4">
            <label className="text-gray-300 font-medium">Date:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-orange-400 focus:outline-none"
            />
            <div className="text-sm text-gray-400">
              Total scheduled: {totalHours.toFixed(1)} hours
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Add New Item */}
          <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-600/30">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Plus className="w-5 h-5 mr-2 text-orange-400" />
              Add Schedule Item
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1">Title</label>
                <input
                  type="text"
                  value={newItem.title}
                  onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                  placeholder="Task name"
                  className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-orange-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Time</label>
                <input
                  type="time"
                  value={newItem.time}
                  onChange={(e) => setNewItem({...newItem, time: e.target.value})}
                  className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-orange-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Duration (min)</label>
                <input
                  type="number"
                  value={newItem.duration}
                  onChange={(e) => setNewItem({...newItem, duration: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-orange-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1">Type</label>
                <select
                  value={newItem.type}
                  onChange={(e) => setNewItem({...newItem, type: e.target.value as any})}
                  className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-orange-400 focus:outline-none"
                >
                  <option value="task">Task</option>
                  <option value="break">Break</option>
                  <option value="meeting">Meeting</option>
                </select>
              </div>
              <div className="flex items-end">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={addScheduleItem}
                  className="w-full px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-500 transition-all"
                >
                  Add
                </motion.button>
              </div>
            </div>
          </div>

          {/* Schedule Timeline */}
          <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-600/30">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-orange-400" />
              Today's Schedule
            </h3>
            <div className="space-y-3">
              {scheduleItems.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                  No scheduled items for this date
                </div>
              ) : (
                scheduleItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex items-center justify-between p-4 rounded-lg border ${getTypeColor(item.type)}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="text-lg font-semibold">{item.time}</div>
                        <div className="text-xs opacity-70">{item.duration}min</div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{item.title}</h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs px-2 py-1 bg-gray-700/50 rounded">
                            {item.type}
                          </span>
                          <div className={`w-2 h-2 rounded-full ${getPriorityColor(item.priority)}`}></div>
                          <span className="text-xs">{item.priority} priority</span>
                        </div>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeScheduleItem(item.id)}
                      className="p-2 text-red-400 hover:text-red-300 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* Schedule Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-500/20 p-4 rounded-lg border border-blue-500/30">
              <h4 className="text-blue-200 font-medium">Tasks</h4>
              <p className="text-2xl font-bold text-white">
                {scheduleItems.filter(item => item.type === 'task').length}
              </p>
            </div>
            <div className="bg-purple-500/20 p-4 rounded-lg border border-purple-500/30">
              <h4 className="text-purple-200 font-medium">Meetings</h4>
              <p className="text-2xl font-bold text-white">
                {scheduleItems.filter(item => item.type === 'meeting').length}
              </p>
            </div>
            <div className="bg-green-500/20 p-4 rounded-lg border border-green-500/30">
              <h4 className="text-green-200 font-medium">Breaks</h4>
              <p className="text-2xl font-bold text-white">
                {scheduleItems.filter(item => item.type === 'break').length}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Task, Column, Board } from '@/types/task'

interface TaskContextType {
  board: Board
  addTask: (columnId: string, task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateTask: (taskId: string, updates: Partial<Task>) => void
  deleteTask: (taskId: string) => void
  moveTask: (taskId: string, newColumnId: string, newPosition?: { x: number; y: number; z: number }) => void
  updateTaskCustomization: (taskId: string, customization: Partial<Task['customization']>) => void
  selectedTask: Task | null
  setSelectedTask: (task: Task | null) => void
  isLoading: boolean
}

const TaskContext = createContext<TaskContextType | undefined>(undefined)

const initialBoard: Board = {
  id: 'main-board',
  title: 'Space Mission Control',
  columns: [
    {
      id: 'todo',
      title: 'Mission Queue',
      status: 'todo',
      color: '#06b6d4',
      position: { x: -8, y: 0, z: 0 },
      tasks: [
        {
          id: uuidv4(),
          title: 'Launch Sequence Check',
          description: 'Perform pre-flight system verification',
          status: 'todo',
          priority: 'high',
          createdAt: new Date(),
          updatedAt: new Date(),
          color: '#ef4444',
          customization: {
            size: 1,
            opacity: 0.9,
            glowIntensity: 1
          }
        },
        {
          id: uuidv4(),
          title: 'Fuel Systems Test',
          description: 'Check all fuel injection systems',
          status: 'todo',
          priority: 'medium',
          createdAt: new Date(),
          updatedAt: new Date(),
          color: '#f59e0b',
          customization: {
            size: 1,
            opacity: 0.9,
            glowIntensity: 1
          }
        }
      ]
    },
    {
      id: 'inprogress',
      title: 'Active Operations',
      status: 'inprogress',
      color: '#f59e0b',
      position: { x: 0, y: 0, z: 0 },
      tasks: [
        {
          id: uuidv4(),
          title: 'Navigation Calibration',
          description: 'Calibrating deep space navigation systems',
          status: 'inprogress',
          priority: 'high',
          createdAt: new Date(),
          updatedAt: new Date(),
          color: '#3b82f6',
          customization: {
            size: 1,
            opacity: 0.9,
            glowIntensity: 1.2
          }
        }
      ]
    },
    {
      id: 'done',
      title: 'Mission Complete',
      status: 'done',
      color: '#10b981',
      position: { x: 8, y: 0, z: 0 },
      tasks: [
        {
          id: uuidv4(),
          title: 'Oxygen Systems Online',
          description: 'Life support systems fully operational',
          status: 'done',
          priority: 'high',
          createdAt: new Date(Date.now() - 86400000),
          updatedAt: new Date(),
          color: '#10b981',
          customization: {
            size: 1,
            opacity: 0.8,
            glowIntensity: 0.8
          }
        }
      ]
    }
  ],
  settings: {
    theme: 'space',
    particleCount: 2000,
    glowIntensity: 1
  }
}

export function TaskProvider({ children }: { children: ReactNode }) {
  const [board, setBoard] = useState<Board>(initialBoard)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load from localStorage on mount
  useEffect(() => {
    const savedBoard = localStorage.getItem('spaceKanbanBoard')
    if (savedBoard) {
      try {
        const parsedBoard = JSON.parse(savedBoard)
        // Convert date strings back to Date objects
        parsedBoard.columns.forEach((column: Column) => {
          column.tasks.forEach((task: Task) => {
            task.createdAt = new Date(task.createdAt)
            task.updatedAt = new Date(task.updatedAt)
          })
        })
        setBoard(parsedBoard)
      } catch (error) {
        console.error('Error loading saved board:', error)
      }
    }
    setIsLoading(false)
  }, [])

  // Save to localStorage whenever board changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('spaceKanbanBoard', JSON.stringify(board))
    }
  }, [board, isLoading])

  const addTask = (columnId: string, taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date(),
      customization: taskData.customization || {
        size: 1,
        opacity: 0.9,
        glowIntensity: 1
      }
    }

    setBoard(prevBoard => ({
      ...prevBoard,
      columns: prevBoard.columns.map(column =>
        column.id === columnId
          ? { ...column, tasks: [...column.tasks, newTask] }
          : column
      )
    }))
  }

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setBoard(prevBoard => ({
      ...prevBoard,
      columns: prevBoard.columns.map(column => ({
        ...column,
        tasks: column.tasks.map(task =>
          task.id === taskId
            ? { ...task, ...updates, updatedAt: new Date() }
            : task
        )
      }))
    }))
  }

  const deleteTask = (taskId: string) => {
    setBoard(prevBoard => ({
      ...prevBoard,
      columns: prevBoard.columns.map(column => ({
        ...column,
        tasks: column.tasks.filter(task => task.id !== taskId)
      }))
    }))
    
    if (selectedTask?.id === taskId) {
      setSelectedTask(null)
    }
  }

  const moveTask = (taskId: string, newColumnId: string, newPosition?: { x: number; y: number; z: number }) => {
    let taskToMove: Task | null = null
    
    // Find and remove the task from its current column
    setBoard(prevBoard => {
      const newBoard = {
        ...prevBoard,
        columns: prevBoard.columns.map(column => {
          const foundTask = column.tasks.find(task => task.id === taskId)
          if (foundTask) {
            taskToMove = foundTask
            return {
              ...column,
              tasks: column.tasks.filter(task => task.id !== taskId)
            }
          }
          return column
        })
      }

      // Add the task to the new column
      if (taskToMove) {
        const updatedTask = {
          ...taskToMove,
          status: newColumnId as 'todo' | 'inprogress' | 'done',
          position: newPosition || taskToMove.position,
          updatedAt: new Date()
        }

        newBoard.columns = newBoard.columns.map(column =>
          column.id === newColumnId
            ? { ...column, tasks: [...column.tasks, updatedTask] }
            : column
        )
      }

      return newBoard
    })
  }

  const updateTaskCustomization = (taskId: string, customization: Partial<Task['customization']>) => {
    setBoard(prevBoard => ({
      ...prevBoard,
      columns: prevBoard.columns.map(column => ({
        ...column,
        tasks: column.tasks.map(task =>
          task.id === taskId
            ? {
                ...task,
                customization: { ...task.customization, ...customization },
                updatedAt: new Date()
              }
            : task
        )
      }))
    }))
  }

  return (
    <TaskContext.Provider
      value={{
        board,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        updateTaskCustomization,
        selectedTask,
        setSelectedTask,
        isLoading
      }}
    >
      {children}
    </TaskContext.Provider>
  )
}

export const useTaskStore = () => {
  const context = useContext(TaskContext)
  if (context === undefined) {
    throw new Error('useTaskStore must be used within a TaskProvider')
  }
  return context
}

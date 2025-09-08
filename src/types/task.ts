export interface Task {
  id: string
  title: string
  description: string
  status: 'todo' | 'inprogress' | 'done'
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
  updatedAt: Date
  color?: string
  position?: {
    x: number
    y: number
    z: number
  }
  customization?: {
    size: number
    opacity: number
    glowIntensity: number
  }
}

export interface Column {
  id: string
  title: string
  status: 'todo' | 'inprogress' | 'done'
  color: string
  position: {
    x: number
    y: number
    z: number
  }
  tasks: Task[]
}

export interface Board {
  id: string
  title: string
  columns: Column[]
  settings: {
    theme: 'space' | 'cyber' | 'neon'
    particleCount: number
    glowIntensity: number
  }
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
  errors?: any[]
}

class ApiError extends Error {
  constructor(public status: number, message: string, public errors?: any[]) {
    super(message)
    this.name = 'ApiError'
  }
}

class ApiService {
  private getAuthHeaders() {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    }
  }

  private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        headers: this.getAuthHeaders(),
        ...options,
        body: options.body ? JSON.stringify(options.body) : undefined
      })

      const data = await response.json()

      if (!response.ok) {
        throw new ApiError(response.status, data.message || 'Request failed', data.errors)
      }

      return data
    } catch (error) {
      if (error instanceof ApiError) {
        throw error
      }
      
      console.error('API Request failed:', error)
      throw new ApiError(0, 'Network error. Please check your connection.')
    }
  }

  // Auth endpoints
  async register(userData: { email: string; password: string; name: string }) {
    const response = await this.makeRequest<{ user: any; token: string }>('/auth/register', {
      method: 'POST',
      body: userData
    })
    
    if (response.data?.token) {
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))
    }
    
    return response
  }

  async login(credentials: { email: string; password: string }) {
    const response = await this.makeRequest<{ user: any; token: string }>('/auth/login', {
      method: 'POST',
      body: credentials
    })
    
    if (response.data?.token) {
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))
    }
    
    return response
  }

  async logout() {
    const response = await this.makeRequest('/auth/logout', { method: 'POST' })
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    return response
  }

  async getProfile() {
    return this.makeRequest<{ user: any }>('/auth/profile')
  }

  async updateProfile(profileData: { name?: string; avatar?: string }) {
    return this.makeRequest<{ user: any }>('/auth/profile', {
      method: 'PUT',
      body: profileData
    })
  }

  // Tasks endpoints
  async getTasks() {
    return this.makeRequest<{ tasks: any[] }>('/tasks')
  }

  async getBoard() {
    return this.makeRequest<{ board: any }>('/tasks/board')
  }

  async createTask(taskData: any) {
    return this.makeRequest<{ task: any }>('/tasks', {
      method: 'POST',
      body: taskData
    })
  }

  async updateTask(taskId: string, taskData: any) {
    return this.makeRequest<{ task: any }>(`/tasks/${taskId}`, {
      method: 'PUT',
      body: taskData
    })
  }

  async deleteTask(taskId: string) {
    return this.makeRequest(`/tasks/${taskId}`, { method: 'DELETE' })
  }

  async moveTask(taskId: string, newStatus: string, position?: any) {
    return this.makeRequest(`/tasks/${taskId}/move`, {
      method: 'PATCH',
      body: { newStatus, position }
    })
  }

  // Goals endpoints
  async getGoals() {
    return this.makeRequest<{ goals: any }>('/goals')
  }

  async updateGoals(goalData: { daily_hours: number; weekly_tasks: number; monthly_projects: number }) {
    return this.makeRequest<{ goals: any }>('/goals', {
      method: 'PUT',
      body: goalData
    })
  }

  async getGoalProgress(period: string = 'week') {
    return this.makeRequest<{ progress: any }>(`/goals/progress?period=${period}`)
  }

  // Schedules endpoints
  async getSchedules(date: string) {
    return this.makeRequest<{ schedules: any[]; date: string }>(`/schedules?date=${date}`)
  }

  async createSchedule(scheduleData: any) {
    return this.makeRequest<{ schedule: any }>('/schedules', {
      method: 'POST',
      body: scheduleData
    })
  }

  async updateSchedule(scheduleId: string, scheduleData: any) {
    return this.makeRequest<{ schedule: any }>(`/schedules/${scheduleId}`, {
      method: 'PUT',
      body: scheduleData
    })
  }

  async deleteSchedule(scheduleId: string) {
    return this.makeRequest(`/schedules/${scheduleId}`, { method: 'DELETE' })
  }

  async bulkSaveSchedules(date: string, schedules: any[]) {
    return this.makeRequest<{ schedules: any[]; date: string }>('/schedules/bulk-save', {
      method: 'POST',
      body: { date, schedules }
    })
  }

  // Utility methods
  isAuthenticated(): boolean {
    return typeof window !== 'undefined' && !!localStorage.getItem('token')
  }

  getCurrentUser() {
    if (typeof window === 'undefined') return null
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  }

  clearAuth() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }
}

export const apiService = new ApiService()
export { ApiError }
export type { ApiResponse }

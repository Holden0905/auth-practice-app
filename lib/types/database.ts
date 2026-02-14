export type TaskStatus = 'pending' | 'in_progress' | 'completed'

export interface Task {
  id: string
  title: string
  status: TaskStatus
  due_date: string | null
  equipment_id: string | null
  requirement_id: string | null
  equipment?: { name: string } | null
  requirement?: { description: string } | null
}

export interface Equipment {
  id: string
  name: string
}

export interface Regulation {
  id: string
  title: string
  description?: string | null
}

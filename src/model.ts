export interface Exercise {
  id: string
  name: string
  muscleGroups: string[]
  equipment?: string
  source: 'api' | 'custom'
}

export interface Set {
  id: string
  weight: number
  repetitions: number
  completed: boolean
}

export interface WorkoutExercise {
  exerciseId: string
  exerciseNameSnapshot: string
  sets: Set[]
}

export interface Workout {
  id: string
  startedAt: string
  completedAt: string | null
  note?: string
  exercises: WorkoutExercise[]
}

export interface PlannedSet {
  repetitions: number
  weight: number
}

export interface WorkoutTemplate {
  id: string
  name: string
  exercises: { exerciseId: string; exerciseNameSnapshot: string; plannedSets: PlannedSet[] }[]
}

export interface Goal {
  id: string
  name: string
  type: 'workout-count' | 'volume'
  targetValue: number
}

export interface Settings {
  weightUnit: 'kg' | 'lb'
  defaultRestSeconds: number
  soundEnabled: boolean
  autoStartRestTimer: boolean
}

export interface AppData {
  exercises: Exercise[]
  workouts: Workout[]
  templates: WorkoutTemplate[]
  goals: Goal[]
  settings: Settings
  activeWorkout: Workout | null
}

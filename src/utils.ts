import type { Workout, WorkoutTemplate } from './model'

export function createId() {
  return crypto.randomUUID()
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat('hu-HU', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))
}

export function volume(workout: Workout) {
  return workout.exercises.reduce((total, exercise) => total + exercise.sets.reduce((exerciseTotal, set) => exerciseTotal + set.weight * set.repetitions, 0), 0,)
}

export function weekStart(value: string | Date) {
  const date = new Date(value)
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() - (date.getDay() + 6) % 7)
  return date.getTime()
}

export function newWorkout(template?: WorkoutTemplate): Workout {
  return {
    id: createId(),
    startedAt: new Date().toISOString(),
    completedAt: null,
    status: 'in-progress',
    templateId: template?.id,
    exercises: (template?.exercises ?? []).map((exercise) => ({
      exerciseId: exercise.exerciseId,
      exerciseNameSnapshot: exercise.exerciseNameSnapshot,
      order: exercise.order,
      sets: exercise.plannedSets.map((set) => ({ id: createId(), weight: set.weight ?? 0, repetitions: set.repetitions, completed: false })),
    })),
  }
}

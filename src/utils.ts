import type { Set, Workout, WorkoutTemplate } from './model'

export const createId = () => crypto.randomUUID()

export const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)

export const setsVolume = (sets: Set[]) => sum(sets.map((set) => set.weight * set.repetitions))

export const volume = (workout: Workout) => sum(workout.exercises.map((exercise) => setsVolume(exercise.sets)))

export const setCount = (workout: Workout) => sum(workout.exercises.map((exercise) => exercise.sets.length))

export const formatDate = (value: string | Date, options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }) =>
  new Intl.DateTimeFormat('hu-HU', options).format(new Date(value))

export function upsert<Item extends { id: string }>(list: Item[], item: Item) {
  return item.id ? list.map((current) => current.id === item.id ? item : current) : [...list, { ...item, id: createId() }]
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
    exercises: (template?.exercises ?? []).map(({ exerciseId, exerciseNameSnapshot, plannedSets }) => ({
      exerciseId,
      exerciseNameSnapshot,
      sets: plannedSets.map((set) => ({ ...set, id: createId(), completed: false })),
    })),
  }
}

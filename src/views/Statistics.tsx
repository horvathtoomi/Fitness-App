import { useStore } from '../data/store'
import { volume, weekStart } from '../utils'
import BarChart from './BarChart'
import SectionTitle from './SectionTitle'

const weekCount = 8

export default function Statistics() {
  const { data } = useStore()
  const unit = data.settings.weightUnit

  const weeks = Array.from({ length: weekCount }, (_, index) => {
    const start = new Date(weekStart(new Date()))
    start.setDate(start.getDate() - (weekCount - 1 - index) * 7)
    const workouts = data.workouts.filter((workout) => weekStart(workout.startedAt) === start.getTime())
    return {
      label: new Intl.DateTimeFormat('hu-HU', { month: 'short', day: 'numeric' }).format(start),
      count: workouts.length,
      volume: workouts.reduce((total, workout) => total + volume(workout), 0),
    }
  })

  const records = new Map<string, number>()
  for (const workout of data.workouts) {
    for (const exercise of workout.exercises) {
      for (const set of exercise.sets) {
        records.set(exercise.exerciseNameSnapshot, Math.max(records.get(exercise.exerciseNameSnapshot) ?? 0, set.weight))
      }
    }
  }

  return (
    <>
      <SectionTitle eyebrow="A fejlődésed" title="Statisztika" />
      <BarChart title={`Heti volumen (${unit})`} items={weeks.map((week) => ({ label: week.label, value: week.volume }))} />
      <BarChart title="Heti edzésszám" items={weeks.map((week) => ({ label: week.label, value: week.count }))} />
      <BarChart title={`Személyes rekordok (${unit})`} items={[...records].map(([label, value]) => ({ label, value }))} />
    </>
  )
}

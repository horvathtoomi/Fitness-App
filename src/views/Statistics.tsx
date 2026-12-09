import { useStore } from '../data/store'
import { formatDate, sum, volume, weekStart } from '../utils'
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
    return { label: formatDate(start, { month: 'short', day: 'numeric' }), count: workouts.length, volume: sum(workouts.map(volume)) }
  })

  const records = new Map<string, number>()
  for (const exercise of data.workouts.flatMap((workout) => workout.exercises)) {
    records.set(exercise.exerciseNameSnapshot, Math.max(records.get(exercise.exerciseNameSnapshot) ?? 0, ...exercise.sets.map((set) => set.weight)))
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

import { useStore } from '../data/store'
import type { Goal } from '../model'
import { volume, weekStart } from '../utils'

export default function GoalProgress({ goal }: { goal: Goal }) {
  const { data } = useStore()
  const thisWeek = data.workouts.filter((workout) => weekStart(workout.startedAt) === weekStart(new Date()))
  const current = goal.type === 'workout-count' ? thisWeek.length : thisWeek.reduce((total, workout) => total + volume(workout), 0)
  const percentage = Math.min(100, Math.round((current / goal.targetValue) * 100))
  return (
    <div className="goal-item">
      <div className="goal-heading"><strong>{goal.name}</strong><span>{current.toLocaleString('hu-HU')} / {goal.targetValue.toLocaleString('hu-HU')}</span></div>
      <div
        aria-label={`${goal.name}: ${percentage}% teljesítve`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={percentage}
        className="progress-track"
        role="progressbar"
      >
        <div className="progress-value" style={{ width: `${percentage}%` }} />
      </div>
      <small>{percentage}% teljesítve</small>
    </div>
  )
}

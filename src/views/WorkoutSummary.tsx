import { useStore } from '../data/store'
import { formatDate, volume } from '../utils'
import type { View } from './App'
import Card from './Card'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'

export default function WorkoutSummary({ onNavigate }: { onNavigate: (view: View) => void }) {
  const { data } = useStore()
  const workout = data.workouts[0]
  const unit = data.settings.weightUnit

  if (!workout) {
    return <Card className="empty-state"><StateMessage kind="empty" title="Nincs befejezett edzés" description="Az edzés befejezése után itt jelenik meg az összegzés." /></Card>
  }

  const sets = workout.exercises.reduce((total, exercise) => total + exercise.sets.length, 0)
  const minutes = Math.round((new Date(workout.completedAt!).getTime() - new Date(workout.startedAt).getTime()) / 60000)

  return (
    <>
      <SectionTitle eyebrow="Szép munka!" title="Edzésösszegzés" />
      <p className="summary-date">{formatDate(workout.startedAt)} · {minutes} perc</p>
      <div className="stats-grid summary-stats">
        <Card><span className="stat-label">Gyakorlat</span><strong>{workout.exercises.length}</strong><small>elvégzett gyakorlat</small></Card>
        <Card><span className="stat-label">Szett</span><strong>{sets}</strong><small>rögzített szett</small></Card>
        <Card><span className="stat-label">Összvolumen</span><strong>{volume(workout).toLocaleString('hu-HU')} {unit}</strong><small>elvégzett szettek alapján</small></Card>
      </div>
      <Card>
        <SectionTitle title="Edzés részletei" />
        <div className="summary-exercises">
          {workout.exercises.map((exercise, index) => (
            <div className="summary-exercise" key={index}>
              <div><strong>{exercise.exerciseNameSnapshot}</strong><small>{exercise.sets.length} elvégzett szett</small></div>
              <span>{exercise.sets.reduce((total, set) => total + set.weight * set.repetitions, 0).toLocaleString('hu-HU')} {unit}</span>
            </div>
          ))}
        </div>
      </Card>
      <div className="workout-actions">
        <button className="secondary-button" onClick={() => onNavigate('workouts')}>Edzésnapló</button>
        <button className="primary-button" onClick={() => onNavigate('dashboard')}>Vissza az áttekintéshez</button>
      </div>
    </>
  )
}

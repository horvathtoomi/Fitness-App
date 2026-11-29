import { mockAppData } from '../data/mockData'
import { formatDate, volume } from '../utils'
import type { View } from './App'
import Card from './Card'
import SectionTitle from './SectionTitle'

export default function WorkoutSummary({ onNavigate }: { onNavigate: (view: View) => void }) {
  const workout = mockAppData.activeWorkout ?? mockAppData.workouts[0]
  const sets = workout.exercises.reduce(
    (total, exercise) => total + exercise.sets.filter((set) => set.completed).length,
    0,
  )
  const duration = workout.completedAt
    ? `${Math.round((new Date(workout.completedAt).getTime() - new Date(workout.startedAt).getTime()) / 60000)} perc`
    : 'Bemutató edzés'
  const completedVolume = workout.exercises.reduce(
    (total, exercise) => total + exercise.sets
      .filter((set) => set.completed)
      .reduce((exerciseTotal, set) => exerciseTotal + set.weight * set.repetitions, 0),
    0,
  )

  return (
    <>
      <SectionTitle eyebrow={workout.status === 'completed' ? 'Szép munka!' : 'Bemutató mód'} title="Edzésösszegzés" />
      <p className="summary-date">{formatDate(workout.startedAt)} · {duration}</p>
      <div className="stats-grid summary-stats">
        <Card><span className="stat-label">Gyakorlat</span><strong>{workout.exercises.length}</strong><small>elvégzett gyakorlat</small></Card>
        <Card><span className="stat-label">Szett</span><strong>{sets}</strong><small>rögzített szett</small></Card>
        <Card><span className="stat-label">Összvolumen</span><strong>{(workout.status === 'completed' ? volume(workout) : completedVolume).toLocaleString('hu-HU')} kg</strong><small>elvégzett szettek alapján</small></Card>
      </div>
      <Card>
        <SectionTitle title="Edzés részletei" />
        <div className="summary-exercises">
          {workout.exercises.map((exercise) => (
            <div className="summary-exercise" key={exercise.exerciseId}>
              <div><strong>{exercise.exerciseNameSnapshot}</strong><small>{exercise.sets.filter((set) => set.completed).length} elvégzett szett</small></div>
              <span>{exercise.sets.filter((set) => set.completed).reduce((total, set) => total + set.weight * set.repetitions, 0).toLocaleString('hu-HU')} kg</span>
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

import { mockAppData } from '../data/mockData'
import type { View } from './App'
import Card from './Card'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'

export default function ActiveWorkout({ onNavigate }: { onNavigate: (view: View) => void }) {
  const workout = mockAppData.activeWorkout

  if (!workout) {
    return (
      <>
        <SectionTitle eyebrow="Edzésnapló" title="Aktív edzés" />
        <Card className="empty-state"><StateMessage kind="empty" title="Nincs folyamatban lévő edzés" description="Indíts új edzést az edzésnaplóból vagy válassz egy sablont." action={<button className="primary-button" onClick={() => onNavigate('workouts')}>Edzésnapló megnyitása</button>} /></Card>
      </>
    )
  }

  const completedSets = workout.exercises.reduce(
    (total, exercise) => total + exercise.sets.filter((set) => set.completed).length,
    0,
  )
  const totalSets = workout.exercises.reduce((total, exercise) => total + exercise.sets.length, 0)

  return (
    <>
      <SectionTitle
        eyebrow="Edzés közben"
        title="Aktív edzés"
        action={<button className="text-button" onClick={() => onNavigate('workouts')}>← Vissza az előzményekhez</button>}
      />
      <Card className="workout-overview">
        <div><span className="eyebrow">Elkezdve</span><strong>{new Intl.DateTimeFormat('hu-HU', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(workout.startedAt))}</strong></div>
        <div><span className="eyebrow">Elvégzett szettek</span><strong>{completedSets} / {totalSets}</strong></div>
        <span className="status-pill">Folyamatban</span>
      </Card>
      <div className="workout-exercises">
        {workout.exercises.map((exercise) => (
          <Card className="workout-exercise" key={exercise.exerciseId}>
            <div className="workout-exercise-heading">
              <div><span className="eyebrow">Gyakorlat {exercise.order + 1}</span><h3>{exercise.exerciseNameSnapshot}</h3></div>
              <span className="tag">{exercise.sets.filter((set) => set.completed).length}/{exercise.sets.length} szett</span>
            </div>
            <div className="set-table" role="table" aria-label={`${exercise.exerciseNameSnapshot} szettjei`}>
              <div className="set-row set-header" role="row"><span role="columnheader">Szett</span><span role="columnheader">Súly (kg)</span><span role="columnheader">Ismétlés</span><span role="columnheader">Állapot</span></div>
              {exercise.sets.map((set, index) => (
                <div className="set-row" role="row" key={set.id}>
                  <span role="cell">{index + 1}</span>
                  <span role="cell">{set.weight}</span>
                  <span role="cell">{set.repetitions}</span>
                  <span className={set.completed ? 'set-status complete' : 'set-status'} role="cell">{set.completed ? 'Kész' : 'Következik'}</span>
                </div>
              ))}
            </div>
            <button className="secondary-button" disabled>+ Szett hozzáadása</button>
          </Card>
        ))}
      </div>
      <div className="workout-actions">
        <button className="secondary-button" onClick={() => onNavigate('workouts')}>Vissza az edzésnaplóhoz</button>
        <button className="primary-button" onClick={() => onNavigate('workoutSummary')}>Edzés befejezése</button>
      </div>
    </>
  )
}

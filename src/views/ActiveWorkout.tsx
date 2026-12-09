import { useState } from 'react'
import { useStore } from '../data/store'
import type { Set, WorkoutExercise } from '../model'
import { createId, newWorkout } from '../utils'
import type { View } from './App'
import Card from './Card'
import ExerciseSelect from './ExerciseSelect'
import RestTimer from './RestTimer'
import SectionTitle from './SectionTitle'
import Icon from './Icon'
import StateMessage from './StateMessage'

export default function ActiveWorkout({ onNavigate }: { onNavigate: (view: View) => void }) {
  const { data, setData } = useStore()
  const [restEndsAt, setRestEndsAt] = useState<number | null>(null)
  const workout = data.activeWorkout
  const { weightUnit, autoStartRestTimer, defaultRestSeconds } = data.settings

  if (!workout) {
    return (
      <>
        <SectionTitle eyebrow="Edzésnapló" title="Aktív edzés" />
        <Card className="empty-state"><StateMessage kind="empty" title="Nincs folyamatban lévő edzés" description="Indíts új edzést, vagy válassz egy sablont." action={<button className="primary-button" onClick={() => setData({ ...data, activeWorkout: newWorkout() })}>Edzés indítása</button>} /></Card>
      </>
    )
  }

  const updateExercises = (exercises: WorkoutExercise[]) => setData({ ...data, activeWorkout: { ...workout, exercises } })

  const updateSets = (exerciseIndex: number, sets: Set[]) =>
    updateExercises(workout.exercises.map((exercise, index) => index === exerciseIndex ? { ...exercise, sets } : exercise))

  const updateSet = (exerciseIndex: number, setIndex: number, changes: Partial<Set>) => {
    updateSets(exerciseIndex, workout.exercises[exerciseIndex].sets.map((set, index) => index === setIndex ? { ...set, ...changes } : set))
    if (changes.completed && autoStartRestTimer) setRestEndsAt(Date.now() + defaultRestSeconds * 1000)
  }

  const addSet = (exerciseIndex: number) => {
    const sets = workout.exercises[exerciseIndex].sets
    const last = sets.at(-1) ?? { weight: 0, repetitions: 0 }
    updateSets(exerciseIndex, [...sets, { id: createId(), weight: last.weight, repetitions: last.repetitions, completed: false }])
  }

  const finish = () => {
    const exercises = workout.exercises
      .map((exercise) => ({ ...exercise, sets: exercise.sets.filter((set) => set.completed) }))
      .filter((exercise) => exercise.sets.length)
    setData({ ...data, activeWorkout: null, workouts: [{ ...workout, exercises, completedAt: new Date().toISOString() }, ...data.workouts] })
    onNavigate('workoutSummary')
  }

  const discard = () => {
    setData({ ...data, activeWorkout: null })
    onNavigate('workouts')
  }

  return (
    <>
      <SectionTitle eyebrow="Edzés közben" title="Aktív edzés" />
      <RestTimer endsAt={restEndsAt} onChange={setRestEndsAt} />
      <div className="workout-exercises">
        {workout.exercises.map((exercise, exerciseIndex) => (
          <Card className="workout-exercise" key={exerciseIndex}>
            <div className="workout-exercise-heading">
              <div><span className="eyebrow">Gyakorlat {exerciseIndex + 1}</span><h3>{exercise.exerciseNameSnapshot}</h3></div>
              <span className="tag">{exercise.sets.filter((set) => set.completed).length}/{exercise.sets.length} szett</span>
            </div>
            <div className="set-table">
              <div className="set-row set-header"><span>Szett</span><span>Súly ({weightUnit})</span><span>Ismétlés</span><span>Kész</span></div>
              {exercise.sets.map((set, setIndex) => (
                <div className="set-row" key={set.id}>
                  <span>{setIndex + 1}</span>
                  <input aria-label="Súly" min="0" type="number" value={set.weight} onChange={(event) => updateSet(exerciseIndex, setIndex, { weight: Number(event.target.value) })} />
                  <input aria-label="Ismétlés" min="0" type="number" value={set.repetitions} onChange={(event) => updateSet(exerciseIndex, setIndex, { repetitions: Number(event.target.value) })} />
                  <input aria-label="Kész" type="checkbox" checked={set.completed} onChange={(event) => updateSet(exerciseIndex, setIndex, { completed: event.target.checked })} />
                </div>
              ))}
            </div>
            <button className="secondary-button" onClick={() => addSet(exerciseIndex)}><Icon name="add" /> Szett hozzáadása</button>
          </Card>
        ))}
      </div>
      <Card className="toolbar">
        <ExerciseSelect label="Gyakorlat hozzáadása a katalógusból" onSelect={(exercise) => updateExercises([...workout.exercises, { exerciseId: exercise.id, exerciseNameSnapshot: exercise.name, sets: [] }])} />
      </Card>
      <div className="workout-actions">
        <button className="secondary-button" onClick={discard}>Edzés elvetése</button>
        <button className="primary-button" onClick={finish}>Edzés befejezése</button>
      </div>
    </>
  )
}

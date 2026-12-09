import { useState } from 'react'
import { useStore } from '../data/store'
import { useExercises } from '../data/useExercises'
import type { Set, Workout, WorkoutExercise } from '../model'
import { createId, newWorkout } from '../utils'
import type { View } from './App'
import Card from './Card'
import RestTimer from './RestTimer'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'

export default function ActiveWorkout({ onNavigate }: { onNavigate: (view: View) => void }) {
  const { data, setData } = useStore()
  const { exercises } = useExercises()
  const [restEndsAt, setRestEndsAt] = useState<number | null>(null)
  const workout = data.activeWorkout
  const unit = data.settings.weightUnit

  if (!workout) {
    return (
      <>
        <SectionTitle eyebrow="Edzésnapló" title="Aktív edzés" />
        <Card className="empty-state"><StateMessage kind="empty" title="Nincs folyamatban lévő edzés" description="Indíts új edzést, vagy válassz egy sablont." action={<button className="primary-button" onClick={() => setData({ ...data, activeWorkout: newWorkout() })}>Edzés indítása</button>} /></Card>
      </>
    )
  }

  const updateExercises = (workoutExercises: WorkoutExercise[]) => {
    setData({ ...data, activeWorkout: { ...workout, exercises: workoutExercises } })
  }

  const addExercise = (exerciseId: string) => {
    const exercise = exercises.find((item) => item.id === exerciseId)!
    updateExercises([...workout.exercises, { exerciseId, exerciseNameSnapshot: exercise.name, order: workout.exercises.length, sets: [] }])
  }

  const updateSets = (exerciseIndex: number, sets: Set[]) => {
    updateExercises(workout.exercises.map((exercise, index) => index === exerciseIndex ? { ...exercise, sets } : exercise))
  }

  const updateSet = (exerciseIndex: number, setIndex: number, changes: Partial<Set>) => {
    updateSets(exerciseIndex, workout.exercises[exerciseIndex].sets.map((set, index) => index === setIndex ? { ...set, ...changes } : set))
    if (changes.completed && data.settings.autoStartRestTimer) setRestEndsAt(Date.now() + data.settings.defaultRestSeconds * 1000)
  }

  const addSet = (exerciseIndex: number) => {
    const sets = workout.exercises[exerciseIndex].sets
    const last = sets.at(-1)
    updateSets(exerciseIndex, [...sets, { id: createId(), weight: last?.weight ?? 0, repetitions: last?.repetitions ?? 0, completed: false }])
  }

  const finish = () => {
    const completed: Workout = {
      ...workout,
      status: 'completed',
      completedAt: new Date().toISOString(),
      exercises: workout.exercises
        .map((exercise) => ({ ...exercise, sets: exercise.sets.filter((set) => set.completed) }))
        .filter((exercise) => exercise.sets.length),
    }
    setData({ ...data, activeWorkout: null, workouts: [completed, ...data.workouts] })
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
            <div className="set-table" role="table" aria-label={`${exercise.exerciseNameSnapshot} szettjei`}>
              <div className="set-row set-header" role="row"><span role="columnheader">Szett</span><span role="columnheader">Súly ({unit})</span><span role="columnheader">Ismétlés</span><span role="columnheader">Kész</span></div>
              {exercise.sets.map((set, setIndex) => (
                <div className="set-row" role="row" key={set.id}>
                  <span role="cell">{setIndex + 1}</span>
                  <input aria-label="Súly" min="0" type="number" value={set.weight} onChange={(event) => updateSet(exerciseIndex, setIndex, { weight: Number(event.target.value) })} />
                  <input aria-label="Ismétlés" min="0" type="number" value={set.repetitions} onChange={(event) => updateSet(exerciseIndex, setIndex, { repetitions: Number(event.target.value) })} />
                  <input aria-label="Kész" type="checkbox" checked={set.completed} onChange={(event) => updateSet(exerciseIndex, setIndex, { completed: event.target.checked })} />
                </div>
              ))}
            </div>
            <button className="secondary-button" onClick={() => addSet(exerciseIndex)}>+ Szett hozzáadása</button>
          </Card>
        ))}
      </div>
      <Card className="toolbar">
        <label className="visually-hidden" htmlFor="add-exercise">Gyakorlat hozzáadása</label>
        <select id="add-exercise" value="" onChange={(event) => addExercise(event.target.value)}>
          <option value="">+ Gyakorlat hozzáadása a katalógusból</option>
          {exercises.map((exercise) => <option key={exercise.id} value={exercise.id}>{exercise.name}</option>)}
        </select>
      </Card>
      <div className="workout-actions">
        <button className="secondary-button" onClick={discard}>Edzés elvetése</button>
        <button className="primary-button" onClick={finish}>Edzés befejezése</button>
      </div>
    </>
  )
}

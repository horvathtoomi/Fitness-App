import { useState } from 'react'
import { useStore } from '../data/store'
import type { Workout } from '../model'
import type { View } from './App'
import Card from './Card'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'
import { volume } from '../utils'

export default function Workouts({ onNavigate }: { onNavigate: (view: View) => void }) {
  const { data, setData } = useStore()
  const [selectedWorkout, setSelectedWorkout] = useState<string | null>(null)

  return (
    <>
      <SectionTitle eyebrow="Napló" title="Edzésnapló" action={<button className="primary-button" onClick={() => onNavigate('activeWorkout')}>{data.activeWorkout ? 'Aktív edzés →' : '+ Új edzés'}</button>} />
      <Card>
        <SectionTitle title="Előzmények" />
        {data.workouts.length ? (
          <div className="history-list">
            {data.workouts.map((workout) => (
              <WorkoutHistoryRow
                expanded={selectedWorkout === workout.id}
                key={workout.id}
                onDelete={() => setData({ ...data, workouts: data.workouts.filter((item) => item.id !== workout.id) })}
                onToggle={() => setSelectedWorkout((current) => current === workout.id ? null : workout.id)}
                unit={data.settings.weightUnit}
                workout={workout}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state"><StateMessage kind="empty" title="Még nincs edzéselőzmény" description="Az elvégzett edzéseid itt jelennek meg." /></div>
        )}
      </Card>
    </>
  )
}

function WorkoutHistoryRow({
  workout,
  expanded,
  unit,
  onToggle,
  onDelete,
}: {
  workout: Workout
  expanded: boolean
  unit: string
  onToggle: () => void
  onDelete: () => void
}) {
  const setCount = workout.exercises.reduce((count, exercise) => count + exercise.sets.length, 0)
  const detailsId = `details-${workout.id}`

  return (
    <div className="history-entry">
      <div className="history-row">
        <div className="date-box">
          {new Date(workout.startedAt).getDate()}
          <small>{new Intl.DateTimeFormat('hu-HU', { month: 'short' }).format(new Date(workout.startedAt))}</small>
        </div>
        <div className="history-copy">
          <strong>{workout.exercises.map((item) => item.exerciseNameSnapshot).join(' · ')}</strong>
          <small>{setCount} szett · {volume(workout).toLocaleString('hu-HU')} {unit}</small>
        </div>
        <button aria-controls={detailsId} aria-expanded={expanded} className="text-button" onClick={onToggle}>
          {expanded ? 'Bezárás' : 'Részletek'}
        </button>
      </div>
      {expanded && (
        <div className="history-details" id={detailsId}>
          {workout.exercises.map((exercise, index) => (
            <div className="history-detail-row" key={index}>
              <strong>{exercise.exerciseNameSnapshot}</strong>
              <span>{exercise.sets.map((set) => `${set.weight} ${unit} × ${set.repetitions}`).join(' · ')}</span>
            </div>
          ))}
          {workout.note && <p>{workout.note}</p>}
          <button className="text-button" onClick={onDelete}>Törlés</button>
        </div>
      )}
    </div>
  )
}

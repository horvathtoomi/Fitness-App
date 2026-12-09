import type { Exercise } from '../model'
import Icon from './Icon'
import Card from './Card'

export default function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return <Card className="exercise-card">
    <div className="exercise-icon"><Icon name="exercise" /></div>
    <div>
      <span className="tag">{exercise.source === 'custom' ? 'Saját' : 'Katalógus'}</span>
      <h3>{exercise.name}</h3>
      <p>{exercise.muscleGroups.join(' · ')}</p>
      <small>{exercise.equipment}</small>
    </div>
  </Card>
}

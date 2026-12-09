import { useExercises } from '../data/useExercises'
import type { Exercise } from '../model'

export default function ExerciseSelect({ label, onSelect }: { label: string; onSelect: (exercise: Exercise) => void }) {
  const { exercises } = useExercises()

  return (
    <select aria-label={label} value="" onChange={(event) => onSelect(exercises.find((exercise) => exercise.id === event.target.value)!)}>
      <option value="">{label}</option>
      {exercises.map((exercise) => <option key={exercise.id} value={exercise.id}>{exercise.name}</option>)}
    </select>
  )
}

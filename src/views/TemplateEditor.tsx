import { useState } from 'react'
import { useStore } from '../data/store'
import { useExercises } from '../data/useExercises'
import type { WorkoutTemplate } from '../model'
import { createId } from '../utils'
import Card from './Card'

export default function TemplateEditor({ template, onClose }: { template: WorkoutTemplate; onClose: () => void }) {
  const { data, setData } = useStore()
  const { exercises } = useExercises()
  const [draft, setDraft] = useState(template)

  function addExercise(exerciseId: string) {
    const exercise = exercises.find((item) => item.id === exerciseId)!
    setDraft({ ...draft, exercises: [...draft.exercises, { exerciseId, exerciseNameSnapshot: exercise.name, order: draft.exercises.length, plannedSets: [{ repetitions: 10, weight: 0 }] }] })
  }

  function updatePlan(index: number, count: number, repetitions: number, weight: number) {
    const plannedSets = Array.from({ length: count }, () => ({ repetitions, weight }))
    setDraft({ ...draft, exercises: draft.exercises.map((exercise, i) => i === index ? { ...exercise, plannedSets } : exercise) })
  }

  function save() {
    const templates = draft.id
      ? data.templates.map((item) => item.id === draft.id ? draft : item)
      : [...data.templates, { ...draft, id: createId() }]
    setData({ ...data, templates })
    onClose()
  }

  return (
    <Card className="editor-card">
      <div className="section-title">
        <h3>{draft.id ? 'Sablon szerkesztése' : 'Új sablon'}</h3>
        <button className="text-button" onClick={onClose}>Bezárás</button>
      </div>
      <label className="field-label">Sablon neve<input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="Például: Felsőtest" /></label>
      {draft.exercises.map((exercise, index) => {
        const { repetitions, weight = 0 } = exercise.plannedSets[0] ?? { repetitions: 10 }
        const count = exercise.plannedSets.length
        return (
          <div className="form-grid" key={index}>
            <strong>{exercise.exerciseNameSnapshot}</strong>
            <label className="field-label">Szettek<input min="1" type="number" value={count} onChange={(event) => updatePlan(index, Number(event.target.value), repetitions, weight)} /></label>
            <label className="field-label">Ismétlés<input min="0" type="number" value={repetitions} onChange={(event) => updatePlan(index, count, Number(event.target.value), weight)} /></label>
            <label className="field-label">Súly ({data.settings.weightUnit})<input min="0" type="number" value={weight} onChange={(event) => updatePlan(index, count, repetitions, Number(event.target.value))} /></label>
          </div>
        )
      })}
      <label className="field-label">Gyakorlat hozzáadása
        <select value="" onChange={(event) => addExercise(event.target.value)}>
          <option value="">Válassz a katalógusból</option>
          {exercises.map((exercise) => <option key={exercise.id} value={exercise.id}>{exercise.name}</option>)}
        </select>
      </label>
      <div className="form-actions"><button className="secondary-button" onClick={onClose}>Mégse</button><button className="primary-button" disabled={!draft.name} onClick={save}>Mentés</button></div>
    </Card>
  )
}

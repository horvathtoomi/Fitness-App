import { useState } from 'react'
import { useStore } from '../data/store'
import type { PlannedSet, WorkoutTemplate } from '../model'
import { upsert } from '../utils'
import Card from './Card'
import ExerciseSelect from './ExerciseSelect'

export default function TemplateEditor({ template, onClose }: { template: WorkoutTemplate; onClose: () => void }) {
  const { data, setData } = useStore()
  const [draft, setDraft] = useState(template)

  const updatePlan = (index: number, count: number, set: PlannedSet) => {
    const plannedSets = Array.from({ length: count }, () => set)
    setDraft({ ...draft, exercises: draft.exercises.map((exercise, i) => i === index ? { ...exercise, plannedSets } : exercise) })
  }

  const save = () => {
    setData({ ...data, templates: upsert(data.templates, draft) })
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
        const set = exercise.plannedSets[0]
        const count = exercise.plannedSets.length
        return (
          <div className="form-grid" key={index}>
            <strong>{exercise.exerciseNameSnapshot}</strong>
            <label className="field-label">Szettek<input min="1" type="number" value={count} onChange={(event) => updatePlan(index, Math.max(1, Number(event.target.value)), set)} /></label>
            <label className="field-label">Ismétlés<input min="0" type="number" value={set.repetitions} onChange={(event) => updatePlan(index, count, { ...set, repetitions: Number(event.target.value) })} /></label>
            <label className="field-label">Súly ({data.settings.weightUnit})<input min="0" type="number" value={set.weight} onChange={(event) => updatePlan(index, count, { ...set, weight: Number(event.target.value) })} /></label>
          </div>
        )
      })}
      <label className="field-label">Gyakorlat hozzáadása<ExerciseSelect label="Válassz a katalógusból" onSelect={(exercise) => setDraft({ ...draft, exercises: [...draft.exercises, { exerciseId: exercise.id, exerciseNameSnapshot: exercise.name, plannedSets: [{ repetitions: 10, weight: 0 }] }] })} /></label>
      <div className="form-actions"><button className="secondary-button" onClick={onClose}>Mégse</button><button className="primary-button" disabled={!draft.name} onClick={save}>Mentés</button></div>
    </Card>
  )
}

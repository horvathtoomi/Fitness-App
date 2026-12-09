import { useState } from 'react'
import { useStore } from '../data/store'
import type { WorkoutTemplate } from '../model'
import { newWorkout } from '../utils'
import type { View } from './App'
import Card from './Card'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'
import TemplateEditor from './TemplateEditor'

export default function Templates({ onNavigate }: { onNavigate: (view: View) => void }) {
  const { data, setData } = useStore()
  const [editingTemplate, setEditingTemplate] = useState<WorkoutTemplate | null>(null)

  function start(template: WorkoutTemplate) {
    setData({ ...data, activeWorkout: newWorkout(template) })
    onNavigate('activeWorkout')
  }

  return (
    <>
      <SectionTitle
        eyebrow="Készülj fel előre"
        title="Edzéssablonok"
        action={<button className="primary-button" onClick={() => setEditingTemplate({ id: '', name: '', exercises: [] })}>+ Új sablon</button>}
      />
      {editingTemplate && <TemplateEditor key={editingTemplate.id} template={editingTemplate} onClose={() => setEditingTemplate(null)} />}
      {data.templates.length ? (
        <div className="template-grid">
          {data.templates.map((template) => (
            <TemplateCard
              disabled={!!data.activeWorkout}
              key={template.id}
              onEdit={() => setEditingTemplate(template)}
              onStart={() => start(template)}
              template={template}
            />
          ))}
        </div>
      ) : (
        <Card className="empty-state"><StateMessage kind="empty" title="Még nincsenek sablonjaid" description="Készíts sablont, hogy gyorsabban indíthasd a következő edzésedet." /></Card>
      )}
    </>
  )
}

function TemplateCard({
  template,
  disabled,
  onEdit,
  onStart,
}: {
  template: WorkoutTemplate
  disabled: boolean
  onEdit: () => void
  onStart: () => void
}) {
  const setCount = template.exercises.reduce((total, exercise) => total + exercise.plannedSets.length, 0)

  return (
    <Card className="template-card">
      <div className="template-top">
        <span className="exercise-icon" aria-hidden="true">▣</span>
        <button className="text-button" onClick={onEdit}>Szerkesztés</button>
      </div>
      <h3>{template.name}</h3>
      <p>{template.exercises.length} gyakorlat · {setCount} tervezett szett</p>
      <div className="template-exercises">
        {template.exercises.map((exercise, index) => (
          <span key={index}>
            {exercise.exerciseNameSnapshot}<small>{exercise.plannedSets.length} szett</small>
          </span>
        ))}
      </div>
      <button className="secondary-button full-width" disabled={disabled} onClick={onStart}>{disabled ? 'Már fut egy edzés' : 'Edzés indítása'}</button>
    </Card>
  )
}

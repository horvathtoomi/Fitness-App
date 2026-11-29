import { useState } from 'react'
import { mockAppData } from '../data/mockData'
import type { WorkoutTemplate } from '../model'
import type { View } from './App'
import Card from './Card'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'

export default function Templates({ onNavigate }: { onNavigate: (view: View) => void }) {
  const [editingTemplate, setEditingTemplate] = useState<WorkoutTemplate | null>(null)

  return (
    <>
      <SectionTitle
        eyebrow="Készülj fel előre"
        title="Edzéssablonok"
        action={<button className="primary-button" onClick={() => setEditingTemplate({ id: '', name: '', exercises: [] })}>+ Új sablon</button>}
      />
      {editingTemplate && (
        <Card className="editor-card">
          <div className="section-title">
            <h3>{editingTemplate.id ? 'Sablon szerkesztése' : 'Új sablon'}</h3>
            <button className="text-button" onClick={() => setEditingTemplate(null)}>Bezárás</button>
          </div>
          <label className="field-label">Sablon neve<input defaultValue={editingTemplate.name} placeholder="Például: Felsőtest" /></label>
          {editingTemplate.exercises.length > 0 && (
            <div className="template-exercises">
              <strong>Tervezett gyakorlatok</strong>
              {editingTemplate.exercises.map((exercise) => (
                <span key={exercise.exerciseId}>{exercise.exerciseNameSnapshot}<small>{exercise.plannedSets.length} szett</small></span>
              ))}
            </div>
          )}
          <p className="form-note">Ez a felület jelenleg bemutató módú; a változtatások nem mentődnek.</p>
          <div className="form-actions"><button className="secondary-button" onClick={() => setEditingTemplate(null)}>Mégse</button><button className="primary-button" disabled>Mentés</button></div>
        </Card>
      )}
      {mockAppData.templates.length ? (
        <div className="template-grid">
          {mockAppData.templates.map((template) => (
            <TemplateCard
              key={template.id}
              onEdit={() => setEditingTemplate(template)}
              onStart={() => onNavigate('activeWorkout')}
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
  onEdit,
  onStart,
}: {
  template: WorkoutTemplate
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
        {template.exercises.map((exercise) => (
          <span key={exercise.exerciseId}>
            {exercise.exerciseNameSnapshot}<small>{exercise.plannedSets.length} szett</small>
          </span>
        ))}
      </div>
      <button className="secondary-button full-width" disabled onClick={onStart}>Edzés indítása hamarosan</button>
    </Card>
  )
}

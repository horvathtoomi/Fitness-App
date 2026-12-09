import { useStore } from '../data/store'
import { formatDate, sum, volume } from '../utils'
import type { View } from './App'
import Card from './Card'
import SectionTitle from './SectionTitle'
import Icon from './Icon'
import GoalProgress from './GoalProgress'

export default function Dashboard({ onNavigate }: { onNavigate: (view: View) => void }) {
  const { data } = useStore()
  const totalVolume = sum(data.workouts.map(volume))

  return (
    <>
      <div className="hero">
        <div>
          <span className="eyebrow">Jó edzést!</span>
          <h1>Építsd fel az erődet.</h1>
          <p>Kövesd a haladásod, és maradj következetes minden héten.</p>
        </div>
        <button className="primary-button" onClick={() => onNavigate('activeWorkout')}><Icon name="add" /> Új edzés</button>
      </div>
      <div className="stats-grid">
        <Card><span className="stat-label">Edzések</span><strong>{data.workouts.length}</strong><small>Összesen</small></Card>
        <Card><span className="stat-label">Összvolumen</span><strong>{totalVolume.toLocaleString('hu-HU')} {data.settings.weightUnit}</strong><small>Összesen</small></Card>
        <Card><span className="stat-label">Aktív célok</span><strong>{data.goals.length}</strong><small>Ezen a héten</small></Card>
      </div>
      <div className="dashboard-grid">
        <Card>
          <SectionTitle title="Legutóbbi edzések" action={<button className="text-button" onClick={() => onNavigate('workouts')}>Mind <Icon name="arrow_forward" /></button>} />
          <div className="stack-list">
            {data.workouts.slice(0, 3).map((workout) => (
              <div className="list-row" key={workout.id}>
                <div className="icon-box"><Icon name="fitness_center" /></div>
                <div><strong>{workout.exercises.map((item) => item.exerciseNameSnapshot).join(' · ')}</strong><small>{formatDate(workout.startedAt)}</small></div>
                <span className="row-value">{volume(workout).toLocaleString('hu-HU')} {data.settings.weightUnit}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionTitle title="Célok" action={<button className="text-button" onClick={() => onNavigate('goals')}>Mind <Icon name="arrow_forward" /></button>} />
          <div className="stack-list">
            {data.goals.map((goal) => <GoalProgress goal={goal} key={goal.id} />)}
          </div>
        </Card>
      </div>
    </>
  )
}
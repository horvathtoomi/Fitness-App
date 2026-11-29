import { mockAppData } from '../data/mockData'
import { volume } from '../utils'
import Card from './Card'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'

export default function Statistics() {
  const workouts = [...mockAppData.workouts].slice(0, 6).reverse()
  const volumes = workouts.map(volume)
  const maxVolume = Math.max(...volumes, 1)
  const totalVolume = volumes.reduce((total, value) => total + value, 0)

  return (
    <>
      <SectionTitle eyebrow="A fejlődésed" title="Statisztika" action={<span className="status-pill">Mock adatok</span>} />
      <div className="stats-grid">
        <Card><span className="stat-label">Edzések</span><strong>{mockAppData.workouts.length}</strong><small>rögzített edzés</small></Card>
        <Card><span className="stat-label">Összvolumen</span><strong>{totalVolume.toLocaleString('hu-HU')} kg</strong><small>utolsó 6 edzés</small></Card>
        <Card><span className="stat-label">Átlagos volumen</span><strong>{Math.round(totalVolume / Math.max(workouts.length, 1)).toLocaleString('hu-HU')} kg</strong><small>edzésenként</small></Card>
      </div>
      <Card className="chart-card">
        <SectionTitle title="Edzésenkénti volumen" />
        {workouts.length > 0 ? (
          <div className="volume-chart" role="img" aria-label="Edzésenkénti összvolumen kilogrammban">
            {workouts.map((workout, index) => {
              const value = volumes[index]
              const date = new Date(workout.startedAt)
              return (
                <div className="chart-column" key={workout.id}>
                  <strong>{value.toLocaleString('hu-HU')}</strong>
                  <div className="chart-track"><div className="chart-bar" style={{ height: `${Math.max((value / maxVolume) * 100, 4)}%` }} /></div>
                  <small>{new Intl.DateTimeFormat('hu-HU', { month: 'short', day: 'numeric' }).format(date)}</small>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="empty-state"><StateMessage kind="empty" title="Még nincs mit megjeleníteni" description="Az edzésnaplóban rögzített edzések után itt látod a fejlődésed." /></div>
        )}
      </Card>
    </>
  )
}

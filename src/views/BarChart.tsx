import Card from './Card'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'

export default function BarChart({ title, items }: { title: string; items: { label: string; value: number }[] }) {
  const max = Math.max(...items.map((item) => item.value), 1)

  return (
    <Card className="chart-card">
      <SectionTitle title={title} />
      {items.length ? (
        <div className="volume-chart" role="img" aria-label={title}>
          {items.map((item) => (
            <div className="chart-column" key={item.label}>
              <strong>{item.value.toLocaleString('hu-HU')}</strong>
              <div className="chart-track"><div className="chart-bar" style={{ height: `${Math.max((item.value / max) * 100, 4)}%` }} /></div>
              <small>{item.label}</small>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state"><StateMessage kind="empty" title="Még nincs mit megjeleníteni" description="Rögzíts edzéseket, és itt látod a fejlődésed." /></div>
      )}
    </Card>
  )
}

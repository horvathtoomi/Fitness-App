import { useState } from 'react'
import { mockAppData } from '../data/mockData'
import type { Settings as SettingsModel } from '../model'
import Card from './Card'
import SectionTitle from './SectionTitle'
import './Settings.css'

export default function Settings() {
  const [settings, setSettings] = useState<SettingsModel>(mockAppData.settings)

  function updateSetting<Key extends keyof SettingsModel>(key: Key, value: SettingsModel[Key]) {
    setSettings((current) => ({ ...current, [key]: value }))
  }

  return (
    <>
      <SectionTitle eyebrow="Személyre szabás" title="Beállítások" />
      <Card className="settings-card">
        <div className="settings-section">
          <h3>Edzésbeállítások</h3>
          <div className="settings-row">
            <div><strong>Súly mértékegysége</strong><small>Az edzésnaplóban használt egység</small></div>
            <div className="segmented-control" aria-label="Súly mértékegysége">
              {(['kg', 'lb'] as const).map((unit) => (
                <button
                  aria-pressed={settings.weightUnit === unit}
                  className={settings.weightUnit === unit ? 'selected' : ''}
                  key={unit}
                  onClick={() => updateSetting('weightUnit', unit)}
                >
                  {unit}
                </button>
              ))}
            </div>
          </div>
          <div className="settings-row">
            <div><strong>Alapértelmezett pihenőidő</strong><small>Új szett után induló időzítő</small></div>
            <div className="stepper">
              <button aria-label="Pihenőidő csökkentése" onClick={() => updateSetting('defaultRestSeconds', Math.max(0, settings.defaultRestSeconds - 5))}>−</button>
              <output>{settings.defaultRestSeconds} mp</output>
              <button aria-label="Pihenőidő növelése" onClick={() => updateSetting('defaultRestSeconds', settings.defaultRestSeconds + 5)}>+</button>
            </div>
          </div>
        </div>
        <div className="settings-section">
          <h3>Értesítések</h3>
          <label className="settings-row settings-toggle">
            <span><strong>Hangjelzés</strong><small>Jelzés a pihenőidő végén</small></span>
            <input checked={settings.soundEnabled} onChange={(event) => updateSetting('soundEnabled', event.target.checked)} type="checkbox" />
          </label>
          <label className="settings-row settings-toggle">
            <span><strong>Pihenőidő automatikus indítása</strong><small>Induljon el a visszaszámlálás egy szett után</small></span>
            <input checked={settings.autoStartRestTimer} onChange={(event) => updateSetting('autoStartRestTimer', event.target.checked)} type="checkbox" />
          </label>
        </div>
        <div className="settings-section">
          <h3>Adatok</h3>
          <div className="settings-row">
            <div><strong>Adatok exportálása vagy importálása</strong><small>JSON-fájl biztonsági mentéshez</small></div>
            <button className="secondary-button" disabled>Hamarosan</button>
          </div>
        </div>
        <p className="form-note">A beállítások jelenleg csak ebben a bemutató munkamenetben élnek.</p>
      </Card>
    </>
  )
}

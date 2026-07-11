import { useState } from 'react'
import { Plus, Calendar } from 'lucide-react'

type WeightEntry = {
  id: string
  date: string
  weight: number
  notes: string
}

const defaultEntries: WeightEntry[] = [
  { id: '1', date: '2026-06-01', weight: 74.5, notes: '' },
  { id: '2', date: '2026-06-08', weight: 73.8, notes: 'Semana 1' },
  { id: '3', date: '2026-06-15', weight: 73.2, notes: 'Semana 2' },
  { id: '4', date: '2026-06-22', weight: 72.6, notes: 'Semana 3' },
  { id: '5', date: '2026-06-29', weight: 72.0, notes: 'Semana 4' },
]

export default function Weight() {
  const [entries, setEntries] = useState<WeightEntry[]>(defaultEntries)
  const [newWeight, setNewWeight] = useState('')
  const [newNotes, setNewNotes] = useState('')

  const sorted = [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  const latest = sorted[sorted.length - 1]
  const first = sorted[0]
  const totalLoss = first ? first.weight - (latest?.weight || first.weight) : 0
  const weeklyAvgLoss = entries.length > 1 ? totalLoss / (entries.length - 1) : 0
  const targetWeight = 68

  const addEntry = () => {
    if (!newWeight) return
    const entry: WeightEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      weight: Number(newWeight),
      notes: newNotes,
    }
    setEntries([...entries, entry])
    setNewWeight('')
    setNewNotes('')
  }

  // Chart dimensions (simple bar chart)
  const maxWeight = Math.max(...sorted.map((e) => e.weight)) + 2
  const minWeight = Math.min(...sorted.map((e) => e.weight)) - 2
  const range = maxWeight - minWeight

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Control de Peso</h1>
        <p className="text-gray-400 mt-1">Sigue tu evolución y alcanza tu meta.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-surface border border-surface-light rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Peso actual</p>
          <p className="text-xl font-bold text-white">{latest?.weight.toFixed(1)} kg</p>
        </div>
        <div className="bg-surface border border-surface-light rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Perdido total</p>
          <p className="text-xl font-bold text-light-sea-green">-{totalLoss.toFixed(1)} kg</p>
        </div>
        <div className="bg-surface border border-surface-light rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Media semanal</p>
          <p className="text-xl font-bold text-honey-bronze">{weeklyAvgLoss.toFixed(2)} kg</p>
        </div>
      </div>

      {/* Simple chart */}
      <div className="bg-surface border border-surface-light rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-white">Evolución</h2>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500">Meta:</span>
            <span className="font-medium text-amber-glow">{targetWeight} kg</span>
          </div>
        </div>
        <div className="relative h-48">
          {/* Target line */}
          <div
            className="absolute left-0 right-0 border-t border-dashed border-amber-glow/30 z-10"
            style={{ bottom: `${((targetWeight - minWeight) / range) * 100}%` }}
          >
            <span className="absolute -top-4 right-0 text-xs text-amber-glow">Meta: {targetWeight} kg</span>
          </div>
          {/* Bars */}
          <div className="flex items-end gap-2 h-full">
            {sorted.map((entry) => {
              const height = ((entry.weight - minWeight) / range) * 100
              return (
                <div key={entry.id} className="flex-1 flex flex-col items-center gap-1 h-full">
                  <span className="text-[10px] text-gray-500">{entry.weight.toFixed(1)}</span>
                  <div className="w-full bg-surface-light rounded-lg relative flex-1" style={{ minHeight: '20px' }}>
                    <div
                      className="absolute bottom-0 w-full bg-gradient-to-t from-light-sea-green to-light-sea-green-300 rounded-lg transition-all"
                      style={{ height: `${100 - height}%`, top: `${height}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-gray-500 rotate-45 origin-left whitespace-nowrap">
                    {entry.date.slice(5)}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Add weight */}
      <div className="bg-surface border border-surface-light rounded-xl p-6">
        <h2 className="font-semibold text-white mb-4">Registrar peso</h2>
        <div className="flex gap-3">
          <input
            type="number"
            step="0.1"
            placeholder="Peso (kg)"
            value={newWeight}
            onChange={(e) => setNewWeight(e.target.value)}
            className="flex-1 bg-surface-dark border border-surface-lighter rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-light-sea-green/50"
          />
          <input
            type="text"
            placeholder="Notas (opcional)"
            value={newNotes}
            onChange={(e) => setNewNotes(e.target.value)}
            className="flex-1 bg-surface-dark border border-surface-lighter rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-light-sea-green/50"
          />
          <button
            onClick={addEntry}
            className="flex items-center gap-2 bg-light-sea-green hover:bg-light-sea-green-600 text-white font-medium py-2 px-5 rounded-lg text-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            Registrar
          </button>
        </div>
      </div>

      {/* History table */}
      <div className="bg-surface border border-surface-light rounded-xl overflow-hidden">
        <div className="p-4 border-b border-surface-light">
          <h2 className="font-semibold text-white">Historial</h2>
        </div>
        <div className="divide-y divide-surface-light">
          {sorted.reverse().map((entry) => (
            <div key={entry.id} className="flex items-center justify-between px-4 py-3 hover:bg-surface-light/50 transition-colors">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-sm text-white">{entry.date}</p>
                  {entry.notes && <p className="text-xs text-gray-500">{entry.notes}</p>}
                </div>
              </div>
              <span className="text-lg font-bold text-white">{entry.weight.toFixed(1)} kg</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

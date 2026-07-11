import { useState } from 'react'
import { Plus, CheckCircle, Clock } from 'lucide-react'

type Exercise = {
  id: string
  name: string
  sets: number
  reps: number
  weight: number
  completed: boolean
}

type Workout = {
  id: string
  name: string
  date: string
  duration: number
  exercises: Exercise[]
  completed: boolean
}

const defaultWorkouts: Workout[] = [
  {
    id: '1',
    name: 'Pecho y Tríceps',
    date: new Date().toISOString().split('T')[0],
    duration: 60,
    completed: true,
    exercises: [
      { id: 'e1', name: 'Press banca', sets: 4, reps: 10, weight: 60, completed: true },
      { id: 'e2', name: 'Press inclinado', sets: 3, reps: 12, weight: 45, completed: true },
      { id: 'e3', name: 'Fondos', sets: 3, reps: 15, weight: 0, completed: true },
      { id: 'e4', name: 'Tríceps polea', sets: 3, reps: 12, weight: 20, completed: false },
    ],
  },
]

const exerciseLibrary = [
  'Press banca', 'Press inclinado', 'Press militar', 'Remo con barra',
  'Dominadas', 'Sentadilla', 'Peso muerto', 'Curl bíceps',
  'Tríceps polea', 'Fondos', 'Press francés', 'Elevaciones laterales',
  'Zancadas', 'Hip thrust', 'Face pull', 'Pájaros',
]

export default function Training() {
  const [workouts, setWorkouts] = useState<Workout[]>(defaultWorkouts)
  const [showNew, setShowNew] = useState(false)
  const [newWorkout, setNewWorkout] = useState({ name: '', duration: 45 })
  const [searchTerm, setSearchTerm] = useState('')

  const filteredLib = exerciseLibrary.filter((e) =>
    e.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const today = new Date().toISOString().split('T')[0]
  const todayWorkouts = workouts.filter((w) => w.date === today)
  const weeklyCount = workouts.filter((w) => {
    const d = new Date(w.date)
    const now = new Date()
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    return d >= weekAgo
  }).length

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Entrenos</h1>
          <p className="text-gray-400 mt-1">Planifica y registra tus rutinas.</p>
        </div>
        <button
          onClick={() => setShowNew(!showNew)}
          className="flex items-center gap-2 bg-light-sea-green hover:bg-light-sea-green-600 text-white font-medium py-2 px-4 rounded-lg text-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          Nuevo entreno
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-surface border border-surface-light rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Entrenos esta semana</p>
          <p className="text-xl font-bold text-light-sea-green">{weeklyCount}</p>
        </div>
        <div className="bg-surface border border-surface-light rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Hoy</p>
          <p className="text-xl font-bold text-amber-glow">{todayWorkouts.length}</p>
        </div>
        <div className="bg-surface border border-surface-light rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Total</p>
          <p className="text-xl font-bold text-white">{workouts.length}</p>
        </div>
      </div>

      {/* New Workout Form */}
      {showNew && (
        <div className="bg-surface border border-surface-light rounded-xl p-6">
          <h2 className="font-semibold text-white mb-4">Nuevo entreno</h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Nombre del entreno (ej: Push Pull Legs)"
              value={newWorkout.name}
              onChange={(e) => setNewWorkout({ ...newWorkout, name: e.target.value })}
              className="w-full bg-surface-dark border border-surface-lighter rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-light-sea-green/50"
            />
            <input
              type="number"
              placeholder="Duración (minutos)"
              value={newWorkout.duration}
              onChange={(e) => setNewWorkout({ ...newWorkout, duration: Number(e.target.value) })}
              className="w-full bg-surface-dark border border-surface-lighter rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-light-sea-green/50"
            />

            {/* Exercise search */}
            <div>
              <p className="text-sm text-gray-400 mb-2">Añadir ejercicios</p>
              <input
                type="text"
                placeholder="Buscar ejercicios..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-surface-dark border border-surface-lighter rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-light-sea-green/50"
              />
              <div className="mt-2 max-h-40 overflow-y-auto space-y-1">
                {filteredLib.map((ex) => (
                  <button
                    key={ex}
                    className="w-full text-left px-3 py-1.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-surface-light transition-colors"
                  >
                    + {ex}
                  </button>
                ))}
              </div>
            </div>

            <button className="w-full bg-light-sea-green hover:bg-light-sea-green-600 text-white font-medium py-2.5 rounded-lg text-sm transition-all">
              Crear entreno
            </button>
          </div>
        </div>
      )}

      {/* Workout list */}
      <div className="space-y-4">
        {workouts.map((workout) => {
          const completedEx = workout.exercises.filter((e) => e.completed).length
          return (
            <div key={workout.id} className="bg-surface border border-surface-light rounded-xl overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-surface-light">
                <div className="flex items-center gap-3">
                  {workout.completed ? (
                    <CheckCircle className="w-5 h-5 text-light-sea-green" />
                  ) : (
                    <Clock className="w-5 h-5 text-gray-500" />
                  )}
                  <div>
                    <h3 className="font-semibold text-white">{workout.name}</h3>
                    <p className="text-xs text-gray-500">
                      {workout.date} · {workout.duration} min · {completedEx}/{workout.exercises.length} ejercicios
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-light-sea-green">{completedEx}/{workout.exercises.length}</span>
              </div>

              {/* Exercises */}
              <div className="divide-y divide-surface-light">
                {workout.exercises.map((ex) => (
                  <div key={ex.id} className="flex items-center justify-between px-4 py-3 hover:bg-surface-light/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={ex.completed}
                        onChange={() => {
                          setWorkouts(workouts.map((w) => ({
                            ...w,
                            exercises: w.exercises.map((e) =>
                              e.id === ex.id ? { ...e, completed: !e.completed } : e
                            ),
                          })))
                        }}
                        className="w-4 h-4 rounded border-gray-600 bg-surface-dark accent-light-sea-green"
                      />
                      <span className={`text-sm ${ex.completed ? 'text-gray-500 line-through' : 'text-white'}`}>
                        {ex.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-500">{ex.sets}×{ex.reps}</span>
                      <span className="text-honey-bronze font-medium">{ex.weight > 0 ? `${ex.weight} kg` : 'BW'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

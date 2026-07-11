import { useState } from 'react'
import { Plus, Trash2, Apple, Beef, Wheat, Milk } from 'lucide-react'

type Meal = {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  mealType: 'desayuno' | 'almuerzo' | 'comida' | 'cena' | 'snack'
}

const defaultMeals: Meal[] = [
  { id: '1', name: 'Avena con proteína', calories: 450, protein: 35, carbs: 50, fat: 8, mealType: 'desayuno' },
  { id: '2', name: 'Pollo con arroz', calories: 650, protein: 45, carbs: 60, fat: 12, mealType: 'comida' },
  { id: '3', name: 'Batido de proteína', calories: 250, protein: 30, carbs: 20, fat: 3, mealType: 'snack' },
]

const mealTypeConfig = {
  desayuno: { label: 'Desayuno', color: 'text-amber-glow', bg: 'bg-amber-glow/5', border: 'border-amber-glow/10', icon: Wheat },
  almuerzo: { label: 'Almuerzo', color: 'text-honey-bronze', bg: 'bg-honey-bronze/5', border: 'border-honey-bronze/10', icon: Apple },
  comida: { label: 'Comida', color: 'text-light-sea-green', bg: 'bg-light-sea-green/5', border: 'border-light-sea-green/10', icon: Beef },
  cena: { label: 'Cena', color: 'text-frozen-water', bg: 'bg-frozen-water/5', border: 'border-frozen-water/10', icon: Milk },
  snack: { label: 'Snack', color: 'text-purple-400', bg: 'bg-purple-500/5', border: 'border-purple-500/10', icon: Apple },
}

const mealTypes = ['desayuno', 'almuerzo', 'comida', 'cena', 'snack'] as const

export default function Calories() {
  const [meals, setMeals] = useState<Meal[]>(defaultMeals)
  const [showForm, setShowForm] = useState<Meal['mealType'] | null>(null)
  const [newMeal, setNewMeal] = useState({ name: '', calories: 0, protein: 0, carbs: 0, fat: 0 })

  const totalCalories = meals.reduce((s, m) => s + m.calories, 0)
  const totalProtein = meals.reduce((s, m) => s + m.protein, 0)
  const totalCarbs = meals.reduce((s, m) => s + m.carbs, 0)
  const totalFat = meals.reduce((s, m) => s + m.fat, 0)

  const addMeal = (type: Meal['mealType']) => {
    if (!newMeal.name) return
    const meal: Meal = { ...newMeal, id: Date.now().toString(), mealType: type }
    setMeals([...meals, meal])
    setNewMeal({ name: '', calories: 0, protein: 0, carbs: 0, fat: 0 })
    setShowForm(null)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Calorías</h1>
        <p className="text-gray-400 mt-1">Registra tus comidas y controla tus macros.</p>
      </div>

      {/* Daily Summary */}
      <div className="bg-surface border border-surface-light rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-white">Resumen del día</h2>
          <span className="text-2xl font-bold text-amber-glow">{totalCalories} kcal</span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-1">Proteínas</p>
            <p className="text-lg font-bold text-light-sea-green">{totalProtein}g</p>
            <div className="w-full bg-surface-light rounded-full h-1.5 mt-1">
              <div className="bg-light-sea-green rounded-full h-1.5" style={{ width: `${Math.min((totalProtein / 150) * 100, 100)}%` }} />
            </div>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-1">Carbohidratos</p>
            <p className="text-lg font-bold text-honey-bronze">{totalCarbs}g</p>
            <div className="w-full bg-surface-light rounded-full h-1.5 mt-1">
              <div className="bg-honey-bronze rounded-full h-1.5" style={{ width: `${Math.min((totalCarbs / 250) * 100, 100)}%` }} />
            </div>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-1">Grasas</p>
            <p className="text-lg font-bold text-frozen-water">{totalFat}g</p>
            <div className="w-full bg-surface-light rounded-full h-1.5 mt-1">
              <div className="bg-frozen-water rounded-full h-1.5" style={{ width: `${Math.min((totalFat / 65) * 100, 100)}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Meals by type */}
      <div className="space-y-4">
        {mealTypes.map((type) => {
          const config = mealTypeConfig[type]
          const typeMeals = meals.filter((m) => m.mealType === type)
          const Icon = config.icon
          const typeCalories = typeMeals.reduce((s, m) => s + m.calories, 0)

          return (
            <div key={type} className={`${config.bg} ${config.border} border rounded-xl overflow-hidden`}>
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${config.color}`} />
                  <span className="font-semibold text-white">{config.label}</span>
                  <span className="text-sm text-gray-500">({typeMeals.length})</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-sm font-bold ${config.color}`}>{typeCalories} kcal</span>
                  <button
                    onClick={() => setShowForm(showForm === type ? null : type)}
                    className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-surface-light transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add form */}
              {showForm === type && (
                <div className="px-4 pb-4">
                  <div className="bg-surface border border-surface-light rounded-lg p-4 space-y-3">
                    <input
                      type="text"
                      placeholder="Nombre del alimento..."
                      value={newMeal.name}
                      onChange={(e) => setNewMeal({ ...newMeal, name: e.target.value })}
                      className="w-full bg-surface-dark border border-surface-lighter rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-glow/50"
                    />
                    <div className="grid grid-cols-4 gap-2">
                      <input type="number" placeholder="kcal" value={newMeal.calories || ''}
                        onChange={(e) => setNewMeal({ ...newMeal, calories: Number(e.target.value) })}
                        className="w-full bg-surface-dark border border-surface-lighter rounded-lg px-2 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-glow/50" />
                      <input type="number" placeholder="Proteína" value={newMeal.protein || ''}
                        onChange={(e) => setNewMeal({ ...newMeal, protein: Number(e.target.value) })}
                        className="w-full bg-surface-dark border border-surface-lighter rounded-lg px-2 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-glow/50" />
                      <input type="number" placeholder="Carbs" value={newMeal.carbs || ''}
                        onChange={(e) => setNewMeal({ ...newMeal, carbs: Number(e.target.value) })}
                        className="w-full bg-surface-dark border border-surface-lighter rounded-lg px-2 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-glow/50" />
                      <input type="number" placeholder="Grasa" value={newMeal.fat || ''}
                        onChange={(e) => setNewMeal({ ...newMeal, fat: Number(e.target.value) })}
                        className="w-full bg-surface-dark border border-surface-lighter rounded-lg px-2 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-glow/50" />
                    </div>
                    <button
                      onClick={() => addMeal(type)}
                      className="w-full bg-amber-glow hover:bg-amber-glow-600 text-white font-medium py-2 rounded-lg text-sm transition-all"
                    >
                      Añadir
                    </button>
                  </div>
                </div>
              )}

              {/* Meals list */}
              {typeMeals.length > 0 && (
                <div className="border-t border-surface-light">
                  {typeMeals.map((meal) => (
                    <div key={meal.id} className="flex items-center justify-between px-4 py-3 hover:bg-surface-light/50 transition-colors">
                      <div>
                        <p className="text-sm text-white">{meal.name}</p>
                        <p className="text-xs text-gray-500">
                          P: {meal.protein}g · C: {meal.carbs}g · G: {meal.fat}g
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-white">{meal.calories} kcal</span>
                        <button
                          onClick={() => setMeals(meals.filter((m) => m.id !== meal.id))}
                          className="p-1 rounded text-gray-500 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

import { Apple, Beef, Wheat, Milk, Plus } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const foodGroups = [
  {
    title: 'Frutas y Verduras',
    icon: Apple,
    color: 'text-light-sea-green',
    bg: 'bg-light-sea-green/5',
    border: 'border-light-sea-green/10',
    items: [
      { name: 'Plátano', kcal: 105, protein: 1.3, carbs: 27, fat: 0.4 },
      { name: 'Manzana', kcal: 95, protein: 0.5, carbs: 25, fat: 0.3 },
      { name: 'Pechuga de pollo (100g)', kcal: 165, protein: 31, carbs: 0, fat: 3.6 },
      { name: 'Huevo entero', kcal: 78, protein: 6, carbs: 0.6, fat: 5 },
    ],
  },
  {
    title: 'Carnes y Proteínas',
    icon: Beef,
    color: 'text-amber-glow',
    bg: 'bg-amber-glow/5',
    border: 'border-amber-glow/10',
    items: [
      { name: 'Arroz blanco (100g cocido)', kcal: 130, protein: 2.7, carbs: 28, fat: 0.3 },
      { name: 'Pasta (100g cocida)', kcal: 158, protein: 5.8, carbs: 31, fat: 0.9 },
      { name: 'Avena (40g)', kcal: 154, protein: 5.4, carbs: 27, fat: 2.6 },
    ],
  },
  {
    title: 'Lácteos',
    icon: Milk,
    color: 'text-frozen-water',
    bg: 'bg-frozen-water/5',
    border: 'border-frozen-water/10',
    items: [
      { name: 'Leche entera (200ml)', kcal: 122, protein: 6.6, carbs: 9.4, fat: 6.6 },
      { name: 'Yogur griego (150g)', kcal: 146, protein: 9.5, carbs: 5.3, fat: 9.8 },
    ],
  },
  {
    title: 'Carbohidratos',
    icon: Wheat,
    color: 'text-honey-bronze',
    bg: 'bg-honey-bronze/5',
    border: 'border-honey-bronze/10',
    items: [
      { name: 'Pan integral (2 rebanadas)', kcal: 140, protein: 6, carbs: 24, fat: 2 },
      { name: 'Patata mediana', kcal: 161, protein: 4.3, carbs: 37, fat: 0.2 },
    ],
  },
]

export default function Nutrition() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Nutrición</h1>
        <p className="text-gray-400 mt-1">Base de datos de alimentos y guía nutricional.</p>
      </div>

      {/* Search */}
      <div className="bg-surface border border-surface-light rounded-xl p-4">
        <input
          type="text"
          placeholder="Buscar alimentos..."
          className="w-full bg-surface-dark border border-surface-lighter rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-glow/50"
        />
      </div>

      {/* Food Groups */}
      <div className="space-y-4">
        {foodGroups.map((group) => {
          const Icon = group.icon
          return (
            <div key={group.title} className={`${group.bg} ${group.border} border rounded-xl overflow-hidden`}>
              <div className="p-4 flex items-center gap-3 border-b border-surface-light">
                <Icon className={`w-5 h-5 ${group.color}`} />
                <h2 className="font-semibold text-white">{group.title}</h2>
              </div>
              <div className="divide-y divide-surface-light">
                {group.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between px-4 py-3 hover:bg-surface-light/50 transition-colors">
                    <div>
                      <p className="text-sm text-white">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        P: {item.protein}g · C: {item.carbs}g · G: {item.fat}g
                      </p>
                    </div>
                    <span className="text-sm font-medium text-amber-glow">{item.kcal} kcal</span>
                  </div>
                ))}
              </div>
              <NavLink
                to="/calories"
                className="flex items-center justify-center gap-1 px-4 py-2.5 text-xs text-gray-500 hover:text-amber-glow hover:bg-surface-light/50 transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Añadir a hoy
              </NavLink>
            </div>
          )
        })}
      </div>
    </div>
  )
}

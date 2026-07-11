import { NavLink } from 'react-router-dom'
import {
  Flame,
  Dumbbell,
  Weight,
  Heart,
  Apple,
  TrendingUp,
  Calendar,
  Activity,
  ArrowRight,
} from 'lucide-react'

const statCards = [
  {
    to: '/calories',
    icon: Flame,
    label: 'Calorías hoy',
    value: '1,845',
    sub: 'Meta: 2,200',
    color: 'text-amber-glow',
    bg: 'bg-amber-glow/5',
    border: 'border-amber-glow/10',
    iconBg: 'bg-amber-glow/10',
  },
  {
    to: '/training',
    icon: Dumbbell,
    label: 'Entrenos esta semana',
    value: '4',
    sub: 'Meta: 5',
    color: 'text-light-sea-green',
    bg: 'bg-light-sea-green/5',
    border: 'border-light-sea-green/10',
    iconBg: 'bg-light-sea-green/10',
  },
  {
    to: '/weight',
    icon: Weight,
    label: 'Peso actual',
    value: '74.5 kg',
    sub: '-2.3 kg desde inicio',
    color: 'text-honey-bronze',
    bg: 'bg-honey-bronze/5',
    border: 'border-honey-bronze/10',
    iconBg: 'bg-honey-bronze/10',
  },
  {
    to: '/nutrition',
    icon: Apple,
    label: 'Proteínas hoy',
    value: '98 g',
    sub: 'Meta: 150 g',
    color: 'text-frozen-water',
    bg: 'bg-frozen-water/5',
    border: 'border-frozen-water/10',
    iconBg: 'bg-frozen-water/10',
  },
]

const quickActions = [
  { to: '/calories', icon: Flame, label: 'Registrar comida', color: 'text-amber-glow' },
  { to: '/training', icon: Dumbbell, label: 'Nuevo entreno', color: 'text-light-sea-green' },
  { to: '/weight', icon: Weight, label: 'Registrar peso', color: 'text-honey-bronze' },
  { to: '/couple', icon: Heart, label: 'Entreno en pareja', color: 'text-rose-400' },
]

export default function Dashboard() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 mt-1">Bienvenido de vuelta. Aquí tienes tu resumen.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <NavLink
            key={card.to}
            to={card.to}
            className={`${card.bg} ${card.border} border rounded-xl p-5 hover:scale-[1.02] transition-all duration-200`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`${card.iconBg} p-2 rounded-lg`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <TrendingUp className="w-4 h-4 text-light-sea-green" />
            </div>
            <p className="text-xs text-gray-500 mb-1">{card.label}</p>
            <p className="text-2xl font-bold text-white">{card.value}</p>
            <p className="text-xs text-gray-500 mt-1">{card.sub}</p>
          </NavLink>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Acciones rápidas</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <NavLink
              key={action.to}
              to={action.to}
              className="flex items-center gap-3 bg-surface border border-surface-light rounded-xl p-4 hover:bg-surface-light transition-all duration-200 group"
            >
              <action.icon className={`w-5 h-5 ${action.color}`} />
              <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                {action.label}
              </span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* Activity Overview */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weekly Progress */}
        <div className="bg-surface border border-surface-light rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Progreso semanal</h3>
            <Calendar className="w-4 h-4 text-gray-500" />
          </div>
          <div className="flex items-end justify-between gap-2 h-32">
            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day, i) => {
              const heights = [60, 75, 45, 90, 80, 50, 30]
              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-surface-light rounded-lg relative" style={{ height: '100px' }}>
                    <div
                      className="absolute bottom-0 w-full bg-gradient-to-t from-amber-glow to-amber-glow-600 rounded-lg transition-all duration-500"
                      style={{ height: `${heights[i]}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500">{day}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-surface border border-surface-light rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Actividad reciente</h3>
            <Activity className="w-4 h-4 text-gray-500" />
          </div>
          <div className="space-y-3">
            {[
              { label: 'Pecho + Tríceps', time: 'Hoy 18:30', icon: Dumbbell, color: 'text-light-sea-green' },
              { label: 'Cena registrada: 650 kcal', time: 'Hoy 20:00', icon: Flame, color: 'text-amber-glow' },
              { label: 'Peso actualizado: 74.5 kg', time: 'Hoy 08:00', icon: Weight, color: 'text-honey-bronze' },
              { label: 'Entreno en pareja: Cardio', time: 'Ayer 19:00', icon: Heart, color: 'text-rose-400' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-surface-light last:border-0">
                <item.icon className={`w-4 h-4 ${item.color}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Couple Training CTA */}
      <NavLink
        to="/couple"
        className="block bg-gradient-to-r from-rose-500/10 to-purple-500/10 border border-rose-500/20 rounded-xl p-6 hover:scale-[1.01] transition-all duration-200 group"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl">
              <Heart className="w-6 h-6 text-rose-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Entrena en pareja</h3>
              <p className="text-sm text-gray-400 mt-0.5">
                Sincroniza tus entrenos y motívense juntos
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-rose-400 transition-colors" />
        </div>
      </NavLink>
    </div>
  )
}

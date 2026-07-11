import { Heart, Users, Dumbbell, Clock, Trophy, MessageCircle } from 'lucide-react'

export default function Couple() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl">
          <Heart className="w-6 h-6 text-rose-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Entreno en Pareja</h1>
          <p className="text-gray-400 mt-1">Motívense y entrénense juntos.</p>
        </div>
      </div>

      {/* Connect Section */}
      <div className="bg-gradient-to-r from-rose-500/10 to-purple-500/10 border border-rose-500/20 rounded-xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center justify-center">
          <Users className="w-8 h-8 text-rose-400" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Conecta con tu pareja</h2>
        <p className="text-gray-400 mb-6 max-w-md mx-auto">
          Compartan rutinas, vean el progreso del otro y manténganse motivados juntos.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button className="bg-rose-500 hover:bg-rose-600 text-white font-medium py-2.5 px-6 rounded-lg transition-all">
            Invitar pareja
          </button>
          <button className="text-gray-400 hover:text-white border border-surface-lighter hover:border-gray-500 py-2.5 px-6 rounded-lg transition-all">
            Crear código de sala
          </button>
        </div>
      </div>

      {/* Features for couples */}
      <div className="grid sm:grid-cols-2 gap-4">
        {[
          { icon: Dumbbell, title: 'Rutinas compartidas', desc: 'Creen y sigan las mismas rutinas juntos.', color: 'text-rose-400' },
          { icon: Trophy, title: 'Logros en equipo', desc: 'Celebren hits y metas alcanzadas como equipo.', color: 'text-honey-bronze' },
          { icon: Clock, title: 'Sincronización', desc: 'Sepan cuándo entrena el otro y planifiquen juntos.', color: 'text-light-sea-green' },
          { icon: MessageCircle, title: 'Motivación', desc: 'Envíense mensajes de ánimo y compartan progreso.', color: 'text-frozen-water' },
        ].map((f) => (
          <div key={f.title} className="bg-surface border border-surface-light rounded-xl p-5 hover:bg-surface-light transition-all duration-200">
            <f.icon className={`w-6 h-6 ${f.color} mb-3`} />
            <h3 className="font-semibold text-white mb-1">{f.title}</h3>
            <p className="text-sm text-gray-400">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Activity Feed (placeholder) */}
      <div className="bg-surface border border-surface-light rounded-xl p-6">
        <h2 className="font-semibold text-white mb-4">Actividad de la pareja</h2>
        <div className="text-center py-8">
          <Heart className="w-10 h-10 text-rose-400/30 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Conecta con tu pareja para ver su actividad aquí.</p>
        </div>
      </div>
    </div>
  )
}

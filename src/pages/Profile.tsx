import { User, Settings, Target, Bell, Shield, Palette, Download } from 'lucide-react'

export default function Profile() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Perfil</h1>
        <p className="text-gray-400 mt-1">Tus datos, preferencias y configuración.</p>
      </div>

      {/* Profile card */}
      <div className="bg-surface border border-surface-light rounded-xl p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-amber-glow to-amber-glow-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-glow/20">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Usuario</h2>
            <p className="text-sm text-gray-400">usuario@email.com</p>
          </div>
        </div>
      </div>

      {/* Settings sections */}
      <div className="space-y-3">
        {[
          { icon: Target, label: 'Objetivos', desc: 'Peso ideal, calorías diarias, días de entreno', color: 'text-amber-glow' },
          { icon: Bell, label: 'Notificaciones', desc: 'Recordatorios de comidas, entrenos y peso', color: 'text-light-sea-green' },
          { icon: Shield, label: 'Privacidad', desc: 'Controla quién ve tu progreso', color: 'text-honey-bronze' },
          { icon: Palette, label: 'Apariencia', desc: 'Tema oscuro/claro, colores de la app', color: 'text-frozen-water' },
          { icon: Download, label: 'Exportar datos', desc: 'Descarga tu historial completo en CSV', color: 'text-purple-400' },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-surface border border-surface-light rounded-xl p-4 flex items-center gap-4 hover:bg-surface-light transition-all cursor-pointer"
          >
            <s.icon className={`w-5 h-5 ${s.color}`} />
            <div className="flex-1">
              <h3 className="text-sm font-medium text-white">{s.label}</h3>
              <p className="text-xs text-gray-500">{s.desc}</p>
            </div>
            <Settings className="w-4 h-4 text-gray-500" />
          </div>
        ))}
      </div>

      {/* App info */}
      <div className="bg-surface border border-surface-light rounded-xl p-6 text-center">
        <div className="w-10 h-10 mx-auto mb-3 bg-gradient-to-br from-amber-glow to-amber-glow-600 rounded-xl flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-sm">TM</span>
        </div>
        <p className="text-white font-semibold">tokomatren v0.1</p>
        <p className="text-xs text-gray-500 mt-1">Track your progress</p>
        <a
          href="https://github.com/jc/tokomatren"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-4 text-sm text-gray-500 hover:text-amber-glow transition-colors"
        >
          🔗 GitHub
        </a>
      </div>
    </div>
  )
}

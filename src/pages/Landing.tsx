import { NavLink } from 'react-router-dom'
import {
  Flame,
  Dumbbell,
  Weight,
  Heart,
  Apple,
  ArrowRight,
  ChevronRight,
  Sparkles,
} from 'lucide-react'

const features = [
  {
    icon: Flame,
    title: 'Control de Calorías',
    desc: 'Registra tus comidas, calcula macros y mantén tu déficit o superávit calórico con precisión.',
    color: 'text-amber-glow',
    bg: 'bg-amber-glow/5',
    border: 'border-amber-glow/10',
  },
  {
    icon: Dumbbell,
    title: 'Entrenos',
    desc: 'Planifica tus rutinas, sigue tu progreso en cada ejercicio y registra series, repes y pesos.',
    color: 'text-light-sea-green',
    bg: 'bg-light-sea-green/5',
    border: 'border-light-sea-green/10',
  },
  {
    icon: Weight,
    title: 'Control de Peso',
    desc: 'Gráfica tu evolución, establece metas de peso y visualiza tendencias semanales y mensuales.',
    color: 'text-honey-bronze',
    bg: 'bg-honey-bronze/5',
    border: 'border-honey-bronze/10',
  },
  {
    icon: Apple,
    title: 'Nutrición',
    desc: 'Base de datos de alimentos, planes de comidas y recetas adaptadas a tus objetivos.',
    color: 'text-frozen-water',
    bg: 'bg-frozen-water/5',
    border: 'border-frozen-water/10',
  },
  {
    icon: Heart,
    title: 'Entreno en Pareja',
    desc: 'Sincroniza entrenos con tu pareja, compartan rutinas y motívense mutuamente.',
    color: 'text-rose-400',
    bg: 'bg-rose-500/5',
    border: 'border-rose-500/10',
  },
  {
    icon: Sparkles,
    title: 'Rendimiento',
    desc: 'Analiza tu evolución, descubre patrones y recibe recomendaciones para mejorar.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/5',
    border: 'border-purple-500/10',
  },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-surface-dark">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-surface-dark/80 backdrop-blur-xl border-b border-surface-light">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-amber-glow to-amber-glow-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-glow/20">
              <span className="text-white font-bold text-sm">TM</span>
            </div>
            <span className="font-bold text-white text-lg">tokomatren</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/jc/tokomatren"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <NavLink
              to="/dashboard"
              className="bg-amber-glow hover:bg-amber-glow-600 text-white font-semibold py-2 px-5 rounded-lg transition-all duration-200 shadow-lg shadow-amber-glow/20 hover:shadow-amber-glow/30 text-sm"
            >
              Empezar
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-amber-glow/5 blur-3xl" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-light-sea-green/5 blur-3xl" />

        <div className="max-w-6xl mx-auto px-4 pt-20 pb-32 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-glow/10 border border-amber-glow/20 text-amber-glow text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              Tu tracker personal de fitness
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Transforma tu{' '}
              <span className="bg-gradient-to-r from-amber-glow to-amber-glow-600 bg-clip-text text-transparent">
                cuerpo
              </span>
              ,{' '}
              <span className="bg-gradient-to-r from-light-sea-green to-light-sea-green-400 bg-clip-text text-transparent">
                mente
              </span>
              {' '}y{' '}
              <span className="bg-gradient-to-r from-honey-bronze to-honey-bronze-400 bg-clip-text text-transparent">
                rendimiento
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Controla calorías, planifica entrenos, sigue tu peso y entrena en pareja.
              Todo en un solo lugar, gratis y sin complicaciones.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <NavLink
                to="/dashboard"
                className="bg-amber-glow hover:bg-amber-glow-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-xl shadow-amber-glow/20 hover:shadow-amber-glow/40 flex items-center gap-2 text-lg"
              >
                Comenzar ahora
                <ArrowRight className="w-5 h-5" />
              </NavLink>
              <NavLink
                to="/calories"
                className="text-gray-300 hover:text-white border border-surface-lighter hover:border-gray-500 py-3 px-8 rounded-xl transition-all duration-200 text-lg"
              >
                Ver demo
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Todo lo que necesitas
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Una plataforma completa para llevar tu fitness al siguiente nivel.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className={`${f.bg} ${f.border} border rounded-xl p-6 hover:scale-[1.02] transition-all duration-300`}
              >
                <div className={`w-10 h-10 ${f.bg} ${f.border} border rounded-lg flex items-center justify-center mb-4`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className={`font-semibold text-white text-lg mb-2`}>{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-surface to-surface-light border border-surface-lighter rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Listo para empezar?
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              No necesitas registro, no necesitas tarjeta. Solo tú y tus objetivos.
            </p>
            <NavLink
              to="/dashboard"
              className="inline-flex items-center gap-2 bg-amber-glow hover:bg-amber-glow-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-lg"
            >
              Ir al Dashboard
              <ChevronRight className="w-5 h-5" />
            </NavLink>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-light py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <div className="w-6 h-6 bg-gradient-to-br from-amber-glow to-amber-glow-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-[10px]">TM</span>
            </div>
            tokomatren &mdash; track your progress
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>Hecho con 🏋️ para toda la vida</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

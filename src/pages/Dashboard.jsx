import { useNavigate } from 'react-router-dom'

const quickLinks = [
  {
    path: '/journal',
    title: 'Check In',
    desc: 'Write about how you\'re feeling today',
    color: 'bg-sky-500',
    icon: '✍️',
  },
  {
    path: '/motivation',
    title: 'Get Motivated',
    desc: 'Receive a personalized motivational boost',
    color: 'bg-violet-500',
    icon: '⚡',
  },
  {
    path: '/recommendations',
    title: 'Wellness Tips',
    desc: 'Music, meditation & exercise suggestions',
    color: 'bg-emerald-500',
    icon: '🌿',
  },
  {
    path: '/chat',
    title: 'Talk It Out',
    desc: 'Chat with your AI wellness companion',
    color: 'bg-amber-500',
    icon: '💬',
  },
]

const tips = [
  'Take a 5-minute breathing break every hour.',
  'Drink a glass of water before every meeting.',
  'Step outside for natural light at least once today.',
  'Write down three things you\'re grateful for tonight.',
  'Stretch your neck and shoulders — stress lives there.',
]

const dailyTip = tips[new Date().getDay() % tips.length]

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Hero greeting */}
      <div className="bg-gradient-to-r from-sky-500 to-violet-600 rounded-2xl p-8 text-white shadow-lg">
        <p className="text-sky-100 text-sm font-medium mb-1">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <h2 className="text-3xl font-bold mb-2">How are you feeling today?</h2>
        <p className="text-sky-100 text-sm max-w-md">
          MindSpace uses AI to understand your emotions and offer personalised wellness support. Start by writing a journal entry.
        </p>
        <button
          onClick={() => navigate('/journal')}
          className="mt-5 bg-white text-sky-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-sky-50 transition-colors text-sm shadow"
        >
          Start Journal Entry →
        </button>
      </div>

      {/* Daily tip */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-6 py-4 flex items-start gap-3">
        <span className="text-2xl">💡</span>
        <div>
          <p className="text-amber-800 font-semibold text-sm">Daily Wellness Tip</p>
          <p className="text-amber-700 text-sm mt-0.5">{dailyTip}</p>
        </div>
      </div>

      {/* Quick-access cards */}
      <div>
        <h3 className="text-slate-700 font-semibold text-base mb-4">Quick Access</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {quickLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className="group text-left bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md transition-shadow flex items-start gap-4"
            >
              <div className={`${link.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow flex-shrink-0`}>
                {link.icon}
              </div>
              <div>
                <p className="font-semibold text-slate-800 group-hover:text-sky-600 transition-colors">
                  {link.title}
                </p>
                <p className="text-slate-500 text-sm mt-0.5">{link.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* About section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-800 mb-3">About MindSpace</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          {[
            { label: 'Emotions Tracked', value: '7', sub: 'HuggingFace NLP' },
            { label: 'AI Powered', value: '✓', sub: 'Google Gemini' },
            { label: 'Endpoints', value: '4', sub: 'FastAPI backend' },
          ].map((stat) => (
            <div key={stat.label} className="bg-slate-50 rounded-xl p-4">
              <p className="text-2xl font-bold text-sky-600">{stat.value}</p>
              <p className="text-slate-700 font-medium text-sm">{stat.label}</p>
              <p className="text-slate-400 text-xs mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

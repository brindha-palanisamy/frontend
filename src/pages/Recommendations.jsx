import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getRecommendation } from '../services/api'
import EmotionBadge from '../components/EmotionBadge'

const EMOTIONS = ['joy', 'happy', 'sadness', 'anger', 'fear', 'surprise', 'disgust', 'stress', 'neutral']

const categoryMeta = {
  music:      { icon: '🎵', label: 'Music', bg: 'bg-sky-50 border-sky-200', text: 'text-sky-700' },
  meditation: { icon: '🧘', label: 'Meditation', bg: 'bg-violet-50 border-violet-200', text: 'text-violet-700' },
  exercise:   { icon: '🏃', label: 'Exercise', bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-700' },
  breathing:  { icon: '💨', label: 'Breathing', bg: 'bg-amber-50 border-amber-200', text: 'text-amber-700' },
}

function RecommendationSection({ category, items }) {
  const meta = categoryMeta[category] ?? { icon: '📋', label: category, bg: 'bg-slate-50 border-slate-200', text: 'text-slate-700' }
  const list = Array.isArray(items) ? items : [items]

  return (
    <div className={`rounded-2xl border p-5 ${meta.bg} space-y-3`}>
      <div className="flex items-center gap-2">
        <span className="text-2xl">{meta.icon}</span>
        <span className={`font-semibold text-sm ${meta.text}`}>{meta.label}</span>
      </div>
      <ul className="space-y-2">
        {list.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
            <span className="mt-0.5 text-slate-400">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Recommendations() {
  const location = useLocation()
  const passedEmotion = location.state?.emotion ?? ''

  const [emotion, setEmotion] = useState(passedEmotion)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (passedEmotion) handleFetch(passedEmotion)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleFetch = async (emo) => {
    const target = emo ?? emotion
    if (!target) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const data = await getRecommendation(target)
      setResult(data)
    } catch (err) {
      setError(err.response?.data?.detail ?? 'Could not reach the backend. Is it running on port 8000?')
    } finally {
      setLoading(false)
    }
  }

  // Determine which keys to render — handles both flat and nested response shapes
  const sections = result
    ? Object.entries(result).filter(([k]) => k !== 'emotion' && k !== 'status')
    : []

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Wellness Recommendations</h2>
        <p className="text-slate-500 text-sm mt-1">
          Get personalised music, meditation, exercise and breathing suggestions based on your emotion.
        </p>
      </div>

      {/* Emotion selector */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <label className="block text-sm font-medium text-slate-700">Your current emotion</label>
        <div className="flex flex-wrap gap-2">
          {EMOTIONS.map((e) => (
            <button
              key={e}
              onClick={() => setEmotion(e)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border capitalize transition-colors ${
                emotion === e
                  ? 'bg-emerald-500 text-white border-emerald-500'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-300'
              }`}
            >
              {e}
            </button>
          ))}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700">
            ⚠️ {error}
          </div>
        )}

        <button
          onClick={() => handleFetch()}
          disabled={loading || !emotion}
          className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 disabled:cursor-not-allowed
            text-white font-semibold py-3 rounded-xl transition-colors text-sm shadow"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Loading…
            </span>
          ) : (
            'Get Recommendations'
          )}
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-slate-600 text-sm">Recommendations for</span>
            <EmotionBadge emotion={emotion} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sections.map(([category, items]) => (
              <RecommendationSection key={category} category={category} items={items} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

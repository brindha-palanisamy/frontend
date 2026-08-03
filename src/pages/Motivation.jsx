import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getMotivation } from '../services/api'
import EmotionBadge from '../components/EmotionBadge'

const EMOTIONS = ['joy', 'happy', 'sadness', 'anger', 'fear', 'surprise', 'disgust', 'stress', 'neutral']

export default function Motivation() {
  const location = useLocation()
  const passedEmotion = location.state?.emotion ?? ''

  const [emotion, setEmotion] = useState(passedEmotion)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Auto-fetch if navigated from Journal page with an emotion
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
      const data = await getMotivation(target)
      setResult(data)
    } catch (err) {
      setError(err.response?.data?.detail ?? 'Could not reach the backend. Is it running on port 8000?')
    } finally {
      setLoading(false)
    }
  }

  const cards = result
    ? [
        { label: 'Motivational Message', icon: '💬', content: result.motivational_message, bg: 'bg-sky-50 border-sky-200' },
        { label: 'Wellness Advice', icon: '🌱', content: result.wellness_advice, bg: 'bg-emerald-50 border-emerald-200' },
        { label: 'Affirmation', icon: '✨', content: result.affirmation, bg: 'bg-violet-50 border-violet-200' },
        { label: 'Daily Goal', icon: '🎯', content: result.daily_goal, bg: 'bg-amber-50 border-amber-200' },
      ]
    : []

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Motivation</h2>
        <p className="text-slate-500 text-sm mt-1">
          Select or confirm your emotion and get a personalised motivational boost powered by Gemini AI.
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
                  ? 'bg-sky-500 text-white border-sky-500'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-sky-300'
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
          className="w-full bg-violet-500 hover:bg-violet-600 disabled:bg-slate-300 disabled:cursor-not-allowed
            text-white font-semibold py-3 rounded-xl transition-colors text-sm shadow"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Generating…
            </span>
          ) : (
            'Generate Motivation'
          )}
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-slate-600 text-sm">Results for</span>
            <EmotionBadge emotion={emotion} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card) => (
              <div key={card.label} className={`rounded-2xl border p-5 ${card.bg} space-y-2`}>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{card.icon}</span>
                  <span className="text-sm font-semibold text-slate-700">{card.label}</span>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">{card.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

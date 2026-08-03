import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { detectEmotion } from '../services/api'
import EmotionBadge from '../components/EmotionBadge'

const CHAR_LIMIT = 1000

export default function Journal() {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const data = await detectEmotion(text.trim())
      setResult(data)
    } catch (err) {
      setError(err.response?.data?.detail ?? 'Could not reach the backend. Is it running on port 8000?')
    } finally {
      setLoading(false)
    }
  }

  const confidence = result?.confidence ? Math.round(result.confidence * 100) : null

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Journal Check-In</h2>
        <p className="text-slate-500 text-sm mt-1">
          Write freely about your day. Our AI will detect your current emotional state.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div>
          <label htmlFor="journal-text" className="block text-sm font-medium text-slate-700 mb-2">
            How are you feeling right now?
          </label>
          <textarea
            id="journal-text"
            rows={7}
            maxLength={CHAR_LIMIT}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. I had a really overwhelming day — back-to-back meetings, a tight deadline, and I barely had time to eat lunch..."
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 placeholder-slate-400
              focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent resize-none transition"
          />
          <p className="text-xs text-slate-400 text-right mt-1">{text.length} / {CHAR_LIMIT}</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700">
            ⚠️ {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !text.trim()}
          className="w-full bg-sky-500 hover:bg-sky-600 disabled:bg-slate-300 disabled:cursor-not-allowed
            text-white font-semibold py-3 rounded-xl transition-colors text-sm shadow"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Analysing…
            </span>
          ) : (
            'Detect My Emotion'
          )}
        </button>
      </form>

      {/* Result card */}
      {result && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
          <h3 className="font-semibold text-slate-800 text-base">Detection Result</h3>

          <div className="flex items-center justify-between flex-wrap gap-3">
            <EmotionBadge emotion={result.emotion} size="lg" />
            {confidence !== null && (
              <span className="text-slate-500 text-sm font-medium">{confidence}% confidence</span>
            )}
          </div>

          {/* Confidence bar */}
          {confidence !== null && (
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Confidence</span>
                <span>{confidence}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className="bg-sky-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${confidence}%` }}
                />
              </div>
            </div>
          )}

          {/* Raw label from model */}
          {result.raw_emotion && result.raw_emotion !== result.emotion && (
            <p className="text-xs text-slate-400">
              Model label: <span className="font-medium">{result.raw_emotion}</span>
            </p>
          )}

          {/* Next-step actions */}
          <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-100">
            <button
              onClick={() => navigate('/motivation', { state: { emotion: result.emotion } })}
              className="flex-1 min-w-[140px] bg-violet-50 hover:bg-violet-100 text-violet-700 font-medium
                text-sm py-2.5 px-4 rounded-xl transition-colors border border-violet-200"
            >
              ⚡ Get Motivation
            </button>
            <button
              onClick={() => navigate('/recommendations', { state: { emotion: result.emotion } })}
              className="flex-1 min-w-[140px] bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-medium
                text-sm py-2.5 px-4 rounded-xl transition-colors border border-emerald-200"
            >
              🌿 Get Recommendations
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

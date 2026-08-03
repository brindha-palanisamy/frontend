import { useState, useRef, useEffect } from 'react'
import { sendChatMessage } from '../services/api'

function Message({ msg }) {
  const isUser = msg.role === 'user'
  return (
    <div className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${
          isUser ? 'bg-sky-500 text-white' : 'bg-violet-100 text-violet-700'
        }`}
      >
        {isUser ? 'E' : '🤖'}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? 'bg-sky-500 text-white rounded-br-sm'
            : 'bg-white text-slate-700 border border-slate-200 rounded-bl-sm shadow-sm'
        }`}
      >
        {msg.content}
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2">
      <div className="w-8 h-8 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center text-sm flex-shrink-0">
        🤖
      </div>
      <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
        <span className="flex gap-1 items-center h-4">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </span>
      </div>
    </div>
  )
}

const WELCOME = {
  role: 'assistant',
  content: "Hi there 👋 I'm your MindSpace wellness companion. I'm here to listen, support, and help you navigate your day. How are you feeling right now?",
}

export default function Chat() {
  const [messages, setMessages] = useState([WELCOME])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = async (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || loading) return

    const userMsg = { role: 'user', content: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)
    setError(null)

    // Build history for the API — exclude the welcome message and current user msg
    const history = messages
      .filter((m) => m !== WELCOME)
      .map((m) => ({ role: m.role, content: m.content }))

    try {
      const data = await sendChatMessage(trimmed, history)
      const reply = data.response ?? data.message ?? data.reply ?? JSON.stringify(data)
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch (err) {
      setError(err.response?.data?.detail ?? 'Could not reach the backend. Is it running on port 8000?')
      // Remove the user message bubble so they can retry
      setMessages((prev) => prev.filter((m) => m !== userMsg))
      setInput(trimmed)
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleClear = () => {
    setMessages([WELCOME])
    setError(null)
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-9rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Wellness Chat</h2>
          <p className="text-slate-500 text-sm mt-0.5">Your AI companion — powered by Gemini</p>
        </div>
        <button
          onClick={handleClear}
          className="text-xs text-slate-400 hover:text-slate-600 border border-slate-200 px-3 py-1.5 rounded-lg transition-colors"
        >
          Clear chat
        </button>
      </div>

      {/* Message list */}
      <div className="flex-1 overflow-y-auto bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-4">
        {messages.map((msg, i) => (
          <Message key={i} msg={msg} />
        ))}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Error banner */}
      {error && (
        <div className="mt-2 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5 text-sm text-red-700 flex-shrink-0">
          ⚠️ {error}
        </div>
      )}

      {/* Input bar */}
      <form onSubmit={handleSend} className="mt-3 flex gap-2 flex-shrink-0">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message…"
          disabled={loading}
          className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 placeholder-slate-400
            focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition disabled:bg-slate-100"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-sky-500 hover:bg-sky-600 disabled:bg-slate-300 disabled:cursor-not-allowed
            text-white px-5 rounded-xl transition-colors shadow flex items-center gap-1.5 text-sm font-medium"
        >
          {loading ? (
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          ) : (
            <>
              Send
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </>
          )}
        </button>
      </form>
    </div>
  )
}

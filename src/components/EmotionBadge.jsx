const colorMap = {
  joy:      'bg-yellow-100 text-yellow-800 border-yellow-300',
  happy:    'bg-green-100 text-green-800 border-green-300',
  sadness:  'bg-blue-100 text-blue-800 border-blue-300',
  anger:    'bg-red-100 text-red-800 border-red-300',
  fear:     'bg-purple-100 text-purple-800 border-purple-300',
  surprise: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  disgust:  'bg-pink-100 text-pink-800 border-pink-300',
  stress:   'bg-orange-100 text-orange-800 border-orange-300',
  neutral:  'bg-slate-100 text-slate-700 border-slate-300',
}

const emojiMap = {
  joy:      '😄',
  happy:    '😊',
  sadness:  '😢',
  anger:    '😠',
  fear:     '😨',
  surprise: '😲',
  disgust:  '🤢',
  stress:   '😰',
  neutral:  '😐',
}

export default function EmotionBadge({ emotion, size = 'md' }) {
  const key = emotion?.toLowerCase() ?? 'neutral'
  const colors = colorMap[key] ?? colorMap.neutral
  const emoji = emojiMap[key] ?? '🤔'

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5 font-semibold',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium capitalize ${colors} ${sizeClasses[size]}`}
    >
      <span role="img" aria-label={key}>{emoji}</span>
      {key}
    </span>
  )
}

import { useState } from 'react'

function App() {
  const [prompt, setPrompt] = useState('')
  const [answer, setAnswer] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const message = prompt.trim()
    if (!message || loading) return

    setLoading(true)
    setError('')
    setAnswer('')
    try {
      const response = await fetch('/promt', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: message,
      })
      const text = await response.text()
      if (!response.ok) throw new Error(text || `Request failed (${response.status})`)
      setAnswer(text)
    } catch (requestError) {
      setError(requestError.message || 'Could not connect to the IT assistant.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 text-center">
          <div className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-300/20" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" className="size-7" stroke="currentColor" strokeWidth="1.7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 9h8M8 13h5m-8 7 2.2-3.3A8 8 0 1 1 20 14.5" />
            </svg>
          </div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">IT assistant</p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">What can I help you solve?</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">Ask a question about programming, hardware, networking, or other technology.</p>
        </header>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3 shadow-2xl shadow-black/20 sm:p-4">
          <label htmlFor="prompt" className="sr-only">Your IT question</label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            maxLength={400}
            rows={5}
            placeholder="Describe what you need help with..."
            className="w-full resize-y bg-transparent px-3 py-3 text-base leading-7 text-slate-100 outline-none placeholder:text-slate-500"
            disabled={loading}
          />
          <div className="flex flex-col gap-3 border-t border-slate-800 px-2 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-slate-500">{prompt.length}/400 characters</span>
            <button
              type="submit"
              disabled={!prompt.trim() || loading}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? <><span className="size-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950" />Thinking...</> : <>Send <span aria-hidden="true">→</span></>}
            </button>
          </div>
        </form>

        {error && <div role="alert" className="mt-5 rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">{error}</div>}
        {answer && (
          <section aria-live="polite" className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-7">
            <h2 className="mb-3 text-sm font-semibold text-cyan-300">Answer</h2>
            <p className="whitespace-pre-wrap text-sm leading-7 text-slate-200 sm:text-base">{answer}</p>
          </section>
        )}
      </div>
    </main>
  )
}

export default App

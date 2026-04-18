import { useState, useMemo, useCallback } from 'react'
import { Link, Outlet, useOutletContext, useLocation, useNavigate } from 'react-router-dom'
import useFetchAPI from '../../hooks/useFetchAPI'
import { isDemoMode, isDemoExhausted, incrementDemo, demoRemaining, clearDemoMode } from '../../utils/demo'
import {
  HiOutlineDocumentDuplicate,
  HiOutlineClipboardCopy,
  HiOutlineClock,
  HiOutlineDatabase,
  HiOutlineExclamationCircle,
} from 'react-icons/hi'

const TABS = ['params', 'headers', 'body', 'auth']

const METHOD_COLORS = {
  GET:    'text-green-400',
  POST:   'text-blue-400',
  PUT:    'text-yellow-400',
  PATCH:  'text-orange-400',
  DELETE: 'text-red-400',
}

function buildURL(base, params) {
  const baseURL = base.split('?')[0]
  const query = params
    .filter(p => p.key.trim())
    .map(p => `${encodeURIComponent(p.key)}=${encodeURIComponent(p.value)}`)
    .join('&')
  return query ? `${baseURL}?${query}` : baseURL
}

const Workspace = () => {
  const { setRecentRequests } = useOutletContext()
  const location = useLocation()
  const navigate = useNavigate()

  const [params,  setParams]  = useState([{ key: '', value: '' }])
  const [headers, setHeaders] = useState([{ key: '', value: '' }])
  const [apiURL,  setApiURL]  = useState('')
  const [method,  setMethod]  = useState('GET')
  const [body,    setBody]    = useState('{\n  "key": "value"\n}')
  const [type,    setType]    = useState('json')
  const [responseTab, setResponseTab] = useState('body')
  const [showDemoModal, setShowDemoModal] = useState(false)
  const [demoLeft, setDemoLeft] = useState(() => isDemoMode() ? demoRemaining() : null)

  const apiHeaders = useMemo(() => {
    const combined = {}
    headers.forEach(h => { if (h.key.trim()) combined[h.key] = h.value })
    return combined
  }, [headers])

  const { loading, response, sendRequest } = useFetchAPI()

  const handleSend = useCallback(() => {
    if (!apiURL.trim()) return
    if (isDemoExhausted()) { setShowDemoModal(true); return }
    const finalURL = buildURL(apiURL, params)
    sendRequest({ url: finalURL, method, headers: apiHeaders, body, type })
    if (isDemoMode()) {
      incrementDemo()
      setDemoLeft(demoRemaining())
    }
    setRecentRequests(prev => {
      const entry = { method, url: finalURL }
      const exists = prev.some(r => r.url === finalURL && r.method === method)
      return exists ? prev : [entry, ...prev].slice(0, 30)
    })
  }, [apiURL, params, method, apiHeaders, body, type, sendRequest, setRecentRequests])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); handleSend() }
  }

  const activeTab = TABS.find(t => location.pathname.includes(t)) || 'params'

  const handleSignIn = () => { clearDemoMode(); navigate('/') }

  return (
    <div className="relative flex flex-col h-full w-full overflow-hidden rounded-lg border border-slate-700/50 bg-slate-900">

      {/* ─── Demo Banner ─── */}
      {demoLeft !== null && (
        <div className={`flex items-center justify-between px-4 py-1.5 text-xs border-b ${
          demoLeft <= 2
            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
            : 'bg-blue-500/10 border-blue-500/20 text-blue-400'
        }`}>
          <span>
            Demo mode — <strong>{demoLeft}</strong> free request{demoLeft !== 1 ? 's' : ''} remaining
          </span>
          <button onClick={handleSignIn} className="underline hover:no-underline font-medium">
            Sign in for unlimited
          </button>
        </div>
      )}

      {/* ─── Demo Exhausted Modal ─── */}
      {showDemoModal && (
        <DemoModal onSignIn={handleSignIn} onClose={() => setShowDemoModal(false)} />
      )}

      {/* ─── URL Bar ─── */}
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-slate-700/60 bg-slate-800/40">
        <MethodSelect value={method} onChange={setMethod} />
        <input
          type="text"
          className="flex-1 min-w-0 bg-transparent outline-none text-sm text-slate-200 placeholder-slate-600 font-mono"
          placeholder="https://api.example.com/endpoint"
          value={apiURL}
          onChange={e => setApiURL(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={loading}
          className="shrink-0 px-4 py-1.5 rounded-md bg-blue-500 hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold transition-all flex items-center gap-2"
        >
          {loading ? <><Spinner /> Sending…</> : 'Send'}
        </button>
      </div>

      {/* ─── Request Tabs ─── */}
      <div className="flex items-center gap-1 px-3 pt-2 border-b border-slate-700/40 overflow-x-auto no-scrollbar">
        {TABS.map(tab => (
          <Link
            key={tab}
            to={`/dashboard/workspace/${tab}`}
            className={`px-3 py-1.5 text-xs font-medium uppercase tracking-wide rounded-t-md whitespace-nowrap border-b-2 transition-all ${
              activeTab === tab
                ? 'border-blue-500 text-blue-400 bg-blue-500/5'
                : 'border-transparent text-slate-500 hover:text-slate-300 hover:bg-slate-800/40'
            }`}
          >
            {tab}
            {tab === 'headers' && apiHeaders && Object.keys(apiHeaders).filter(k => k).length > 0 && (
              <span className="ml-1 bg-blue-500/20 text-blue-400 text-[10px] px-1 py-0.5 rounded-full">
                {Object.keys(apiHeaders).filter(k => k).length}
              </span>
            )}
          </Link>
        ))}
      </div>

      {/* ─── Request Tab Content ─── */}
      <div className="flex-none max-h-60 overflow-y-auto">
        <Outlet context={{ params, setParams, headers, setHeaders, body, setBody, type, setType }} />
      </div>

      {/* ─── Response Panel ─── */}
      <div className="flex-1 min-h-0 overflow-hidden border-t border-slate-700/60 flex flex-col">
        <ResponseBox
          responseDetail={response}
          loadingData={loading}
          responseTab={responseTab}
          setResponseTab={setResponseTab}
        />
      </div>

    </div>
  )
}

export default Workspace

/* ─────────────────── Sub-components ─────────────────── */

const MethodSelect = ({ value, onChange }) => (
  <select
    value={value}
    onChange={e => onChange(e.target.value)}
    className={`bg-slate-700/60 border border-slate-600 rounded-md px-2 py-1.5 text-xs font-bold outline-none cursor-pointer ${METHOD_COLORS[value] || 'text-slate-300'}`}
  >
    {['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'].map(m => (
      <option key={m} value={m}>{m}</option>
    ))}
  </select>
)

const Spinner = () => (
  <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
  </svg>
)

const ResponseBox = ({ responseDetail: r, loadingData, responseTab, setResponseTab }) => {
  const getStatusColor = (code) => {
    if (!code) return 'text-slate-500 bg-slate-700/30'
    if (code >= 200 && code < 300) return 'text-green-400 bg-green-400/10'
    if (code >= 300 && code < 400) return 'text-blue-400 bg-blue-400/10'
    if (code >= 400 && code < 500) return 'text-yellow-400 bg-yellow-400/10'
    return 'text-red-400 bg-red-400/10'
  }

  const formatJSON = (data) => {
    try { return JSON.stringify(data, null, 2) } catch { return String(data) }
  }

  const handleCopy = () => {
    const text = r?.data ? formatJSON(r.data) : ''
    navigator.clipboard.writeText(text).catch(() => {})
  }

  if (loadingData) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 text-slate-500">
        <Spinner />
        <p className="text-sm">Sending request…</p>
      </div>
    )
  }

  if (!r) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-2 text-slate-600 select-none">
        <HiOutlineDocumentDuplicate size={36} className="text-slate-700" />
        <p className="text-sm font-medium">Response will appear here</p>
        <p className="text-xs">Enter a URL and click Send</p>
      </div>
    )
  }

  const headerEntries = Object.entries(r.headers || {})

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* Status bar */}
      <div className="flex items-center gap-3 px-4 py-2 border-b border-slate-700/40 bg-slate-800/30 flex-wrap gap-y-1">
        <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${getStatusColor(r.statusDetails?.statusCode)}`}>
          {r.statusDetails?.statusCode ?? '—'} {r.statusDetails?.status}
        </span>
        <Chip icon={<HiOutlineClock size={11} />} label={`${r.time} ms`} />
        <Chip icon={<HiOutlineDatabase size={11} />} label={r.size} />
        {r.error && (
          <span className="flex items-center gap-1 text-xs text-red-400">
            <HiOutlineExclamationCircle size={12} /> {r.error}
          </span>
        )}
        <div className="flex-1" />
        <button onClick={handleCopy} className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-400 transition-all">
          <HiOutlineClipboardCopy size={13} /> Copy
        </button>
      </div>

      {/* Response content tabs */}
      <div className="flex gap-1 px-3 pt-1.5 border-b border-slate-700/30">
        {['body', 'headers'].map(t => (
          <button
            key={t}
            onClick={() => setResponseTab(t)}
            className={`px-3 py-1 text-xs font-medium capitalize rounded-t border-b-2 transition-all ${
              responseTab === t ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            {t}
            {t === 'headers' && headerEntries.length > 0 && (
              <span className="ml-1 text-[10px] text-slate-600">({headerEntries.length})</span>
            )}
          </button>
        ))}
      </div>

      {/* Body */}
      {responseTab === 'body' && (
        <div className="flex-1 overflow-auto p-4">
          {r.data !== null ? (
            <pre className="text-xs font-mono text-slate-300 whitespace-pre-wrap wrap-break-word leading-relaxed">
              {formatJSON(r.data)}
            </pre>
          ) : (
            <p className="text-sm text-slate-600 italic">Empty response body</p>
          )}
        </div>
      )}

      {/* Headers */}
      {responseTab === 'headers' && (
        <div className="flex-1 overflow-auto p-4">
          {headerEntries.length > 0 ? (
            <table className="w-full text-xs">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-700/40">
                  <th className="pb-2 pr-4 font-medium w-1/3">Name</th>
                  <th className="pb-2 font-medium">Value</th>
                </tr>
              </thead>
              <tbody>
                {headerEntries.map(([k, v]) => (
                  <tr key={k} className="border-b border-slate-800/60 hover:bg-slate-800/30">
                    <td className="py-1.5 pr-4 font-mono text-sky-400 font-medium">{k}</td>
                    <td className="py-1.5 font-mono text-slate-300 break-all">{String(v)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-sm text-slate-600 italic">No response headers</p>
          )}
        </div>
      )}

    </div>
  )
}

const Chip = ({ icon, label }) => (
  <span className="flex items-center gap-1 text-xs text-slate-400 bg-slate-700/40 px-2 py-0.5 rounded">
    {icon} {label}
  </span>
)

const DemoModal = ({ onSignIn, onClose }) => (
  <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl text-center">
      <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
        <HiOutlineExclamationCircle size={26} className="text-amber-400" />
      </div>
      <h2 className="text-white font-semibold text-lg mb-2">Demo limit reached</h2>
      <p className="text-slate-400 text-sm mb-6">
        You've used all your free demo requests. Sign in to get unlimited access.
      </p>
      <button
        onClick={onSignIn}
        className="w-full py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all mb-3"
      >
        Sign in
      </button>
      <button
        onClick={onClose}
        className="w-full py-2 text-sm text-slate-500 hover:text-slate-300 transition-all"
      >
        Dismiss
      </button>
    </div>
  </div>
)

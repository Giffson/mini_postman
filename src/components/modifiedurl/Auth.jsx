import React, { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { HiOutlineEye, HiOutlineEyeOff, HiOutlineShieldCheck, HiOutlineLockClosed } from 'react-icons/hi'

const AUTH_TYPES = ['None', 'Bearer Token', 'Basic Auth', 'API Key']

const Auth = () => {
  const { setHeaders } = useOutletContext()
  const [authType, setAuthType]   = useState('Bearer Token')
  const [token, setToken]         = useState('')
  const [username, setUsername]   = useState('')
  const [password, setPassword]   = useState('')
  const [apiKey, setApiKey]       = useState('')
  const [apiVal, setApiVal]       = useState('')
  const [apiIn, setApiIn]         = useState('header')
  const [showSecret, setShowSecret] = useState(false)
  const [applied, setApplied]     = useState(false)

  const applyAuth = () => {
    let newHeaders = {}
    if (authType === 'Bearer Token' && token) {
      newHeaders['Authorization'] = `Bearer ${token}`
    } else if (authType === 'Basic Auth' && username) {
      newHeaders['Authorization'] = `Basic ${btoa(`${username}:${password}`)}`
    } else if (authType === 'API Key' && apiKey && apiIn === 'header') {
      newHeaders[apiKey] = apiVal
    }
    setHeaders(prev => {
      const filtered = prev.filter(h => !['Authorization', apiKey].includes(h.key))
      const entries = Object.entries(newHeaders).map(([k, v]) => ({ key: k, value: v }))
      return [...filtered, ...entries]
    })
    setApplied(true)
    setTimeout(() => setApplied(false), 2000)
  }

  const clearAuth = () => {
    setToken(''); setUsername(''); setPassword(''); setApiKey(''); setApiVal('')
    setHeaders(prev => prev.filter(h => h.key !== 'Authorization'))
  }

  return (
    <div className="flex flex-col px-4 py-3 gap-4 overflow-y-auto flex-1 max-w-xl">

      {/* Auth type selector */}
      <div>
        <label className="block text-xs font-medium text-slate-400 uppercase tracking-wide mb-2">Auth Type</label>
        <div className="flex flex-wrap gap-2">
          {AUTH_TYPES.map(t => (
            <button
              key={t}
              type="button"
              onClick={() => { setAuthType(t); setApplied(false) }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all ${
                authType === t
                  ? 'bg-blue-500/20 border-blue-500/50 text-blue-400'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white hover:border-slate-600'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Fields */}
      {authType === 'None' && (
        <div className="flex items-center gap-3 rounded-lg bg-slate-800/50 border border-slate-700 px-4 py-3 text-sm text-slate-400">
          <HiOutlineShieldCheck className="text-slate-500 text-lg shrink-0" />
          No authentication will be sent with this request.
        </div>
      )}

      {authType === 'Bearer Token' && (
        <div className="flex flex-col gap-2">
          <label className="text-xs text-slate-400 font-medium">Token</label>
          <div className="relative">
            <input
              type={showSecret ? 'text' : 'password'}
              value={token}
              onChange={e => setToken(e.target.value)}
              placeholder="eyJhbGciOiJIUzI1NiIs..."
              className="w-full bg-slate-800 border border-slate-700 focus:border-blue-500/60 px-3 py-2 pr-10 rounded-md text-sm font-mono text-slate-300 outline-none placeholder-slate-600"
            />
            <button
              type="button"
              onClick={() => setShowSecret(p => !p)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
            >
              {showSecret ? <HiOutlineEyeOff size={16} /> : <HiOutlineEye size={16} />}
            </button>
          </div>
          <p className="text-xs text-slate-600">Will be sent as: <span className="font-mono text-slate-500">Authorization: Bearer {'<token>'}</span></p>
        </div>
      )}

      {authType === 'Basic Auth' && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-medium">Username</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="username"
              className="w-full bg-slate-800 border border-slate-700 focus:border-blue-500/60 px-3 py-2 rounded-md text-sm font-mono text-slate-300 outline-none placeholder-slate-600"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-medium">Password</label>
            <div className="relative">
              <input
                type={showSecret ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-800 border border-slate-700 focus:border-blue-500/60 px-3 py-2 pr-10 rounded-md text-sm font-mono text-slate-300 outline-none placeholder-slate-600"
              />
              <button type="button" onClick={() => setShowSecret(p => !p)} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                {showSecret ? <HiOutlineEyeOff size={16} /> : <HiOutlineEye size={16} />}
              </button>
            </div>
          </div>
          <p className="text-xs text-slate-600">Encoded as Base64 and sent as <span className="font-mono text-slate-500">Authorization: Basic {'<encoded>'}</span></p>
        </div>
      )}

      {authType === 'API Key' && (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-slate-400 font-medium">Key Name</label>
              <input
                type="text"
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                placeholder="X-API-Key"
                className="w-full bg-slate-800 border border-slate-700 focus:border-blue-500/60 px-3 py-2 rounded-md text-sm font-mono text-slate-300 outline-none placeholder-slate-600"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-slate-400 font-medium">Value</label>
              <input
                type={showSecret ? 'text' : 'password'}
                value={apiVal}
                onChange={e => setApiVal(e.target.value)}
                placeholder="sk-..."
                className="w-full bg-slate-800 border border-slate-700 focus:border-blue-500/60 px-3 py-2 rounded-md text-sm font-mono text-slate-300 outline-none placeholder-slate-600"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-slate-400 font-medium">Add to</label>
            <div className="flex gap-3">
              {['header', 'query'].map(opt => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="apiIn" value={opt} checked={apiIn === opt} onChange={() => setApiIn(opt)} className="accent-blue-500" />
                  <span className="text-sm text-slate-400 capitalize">{opt === 'query' ? 'Query Params' : 'Header'}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Action buttons */}
      {authType !== 'None' && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={applyAuth}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              applied ? 'bg-green-500/20 text-green-400 border border-green-500/40' : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            <HiOutlineLockClosed size={14} />
            {applied ? 'Applied!' : 'Apply Auth'}
          </button>
          <button
            type="button"
            onClick={clearAuth}
            className="px-4 py-2 rounded-md text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20 transition-all"
          >
            Clear
          </button>
        </div>
      )}

    </div>
  )
}

export default Auth

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HiOutlineLightningBolt, HiOutlineEye, HiOutlineEyeOff, HiOutlineArrowRight } from 'react-icons/hi'
import { setDemoMode, clearDemoMode, DEMO_LIMIT } from '../../utils/demo'

const Login = () => {
  const navigate = useNavigate()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('Please fill in all fields.'); return }
    setLoading(true)
    // Simulate auth — replace with real API call
    setTimeout(() => {
      setLoading(false)
      clearDemoMode()
      navigate('/dashboard/workspace/params')
    }, 800)
  }

  return (
    <div className="min-h-full bg-slate-900 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8 gap-3">
          <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <HiOutlineLightningBolt className="text-white text-2xl" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Mini<span className="text-blue-400">Postman</span>
            </h1>
            <p className="text-sm text-slate-400 mt-1">Developer API Client</p>
          </div>
        </div>

        {/* Card */}
        <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-8 backdrop-blur-sm shadow-xl">
          <h2 className="text-lg font-semibold text-white mb-6">Sign in to your workspace</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="dev@example.com"
                autoComplete="email"
                className="bg-slate-900 border border-slate-700 focus:border-blue-500/70 px-3 py-2.5 rounded-lg text-sm text-slate-200 outline-none placeholder-slate-600 transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500/70 px-3 py-2.5 pr-10 rounded-lg text-sm text-slate-200 outline-none placeholder-slate-600 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPw ? <HiOutlineEyeOff size={16} /> : <HiOutlineEye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex items-center justify-center gap-2 w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-lg transition-all"
            >
              {loading ? 'Signing in…' : <><span>Sign in</span><HiOutlineArrowRight /></>}
            </button>
          </form>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-700" />
            <span className="text-xs text-slate-600">or</span>
            <div className="flex-1 h-px bg-slate-700" />
          </div>

          <button
            type="button"
            onClick={() => { setDemoMode(); navigate('/dashboard/workspace/params') }}
            className="mt-4 w-full py-2.5 rounded-lg border border-slate-700 hover:border-slate-600 hover:bg-slate-700/40 text-sm text-slate-400 hover:text-slate-200 font-medium transition-all"
          >
            Try demo — {DEMO_LIMIT} free requests →
          </button>
        </div>

        <p className="text-center text-xs text-slate-600 mt-6">
          By signing in, you agree to our Terms of Service and Privacy Policy.
        </p>

      </div>
    </div>
  )
}

export default Login

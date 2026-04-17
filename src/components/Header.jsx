import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  HiOutlineSearch,
  HiOutlineCog,
  HiOutlineInformationCircle,
  HiOutlineUserCircle,
  HiOutlineX,
  HiOutlineLightningBolt,
  HiOutlineCollection,
  HiOutlineChip,
} from 'react-icons/hi'

const NAV_TABS = [
  { label: 'Workspace',    path: '/dashboard/workspace/params' },
  { label: 'Environments', path: '/dashboard/environments' },
  { label: 'Activity',     path: '/dashboard/activity' },
]

const SAMPLE_REQUESTS = [
  { method: 'GET',    label: 'JSONPlaceholder Posts',   url: 'https://jsonplaceholder.typicode.com/posts' },
  { method: 'GET',    label: 'Random User API',         url: 'https://randomuser.me/api/' },
  { method: 'POST',   label: 'ReqRes Create User',      url: 'https://reqres.in/api/users' },
  { method: 'GET',    label: 'Public APIs List',        url: 'https://api.publicapis.org/entries' },
  { method: 'DELETE', label: 'JSONPlaceholder Delete',  url: 'https://jsonplaceholder.typicode.com/posts/1' },
]

const Header = () => {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  const filtered = SAMPLE_REQUESTS.filter(r =>
    r.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.url.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const methodColor = (m) => {
    const map = { GET: 'text-green-400', POST: 'text-blue-400', PUT: 'text-yellow-400', PATCH: 'text-orange-400', DELETE: 'text-red-400' }
    return map[m] || 'text-slate-400'
  }

  return (
    <>
      <header className="bg-slate-900 border-b border-slate-700/60 z-40 relative">
        <div className="px-3 md:px-5 py-2.5 flex items-center gap-3">

          {/* Logo */}
          <Link to="/dashboard/workspace/params" className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 bg-blue-500 rounded-md flex items-center justify-center">
              <HiOutlineLightningBolt className="text-white text-sm" />
            </div>
            <span className="text-sm font-semibold text-white hidden sm:block tracking-tight">
              Mini<span className="text-blue-400">Postman</span>
            </span>
          </Link>

          {/* Nav Tabs - desktop */}
          <nav className="hidden md:flex items-center gap-1 ml-2">
            {NAV_TABS.map(tab => {
              const active = location.pathname.startsWith(tab.path.split('/').slice(0, 3).join('/'))
              return (
                <Link
                  key={tab.label}
                  to={tab.path}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                    active ? 'bg-blue-500/20 text-blue-400' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </Link>
              )
            })}
          </nav>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Desktop Search */}
          <div className="hidden sm:flex items-center gap-2 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-md w-[200px] lg:w-[260px]">
            <HiOutlineSearch className="text-slate-500 text-sm shrink-0" />
            <input
              className="bg-transparent outline-none text-xs text-slate-300 placeholder-slate-500 w-full"
              placeholder="Search requests..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Mobile search toggle */}
          <button
            className="sm:hidden p-1.5 rounded-md hover:bg-slate-800 text-slate-400"
            onClick={() => setMobileSearchOpen(true)}
          >
            <HiOutlineSearch className="text-lg" />
          </button>

          {/* Right icons */}
          <div className="flex items-center gap-1">
            <IconBtn icon={<HiOutlineCog />}               title="Settings" />
            <IconBtn icon={<HiOutlineInformationCircle />} title="Help" />
            <button
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-2 py-1.5 rounded-md text-xs text-slate-300 font-medium"
              onClick={() => navigate('/')}
            >
              <HiOutlineUserCircle className="text-base" />
              <span className="hidden lg:block">Dev User</span>
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Search Overlay */}
      {mobileSearchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm flex flex-col p-4 gap-3">
          <div className="flex items-center gap-2 bg-slate-800 border border-slate-700 px-3 py-2.5 rounded-lg">
            <HiOutlineSearch className="text-slate-400 text-base shrink-0" />
            <input
              autoFocus
              className="bg-transparent outline-none text-sm text-slate-200 placeholder-slate-500 flex-1"
              placeholder="Search requests..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <button onClick={() => { setMobileSearchOpen(false); setSearchQuery('') }} className="text-slate-400 hover:text-white">
              <HiOutlineX className="text-lg" />
            </button>
          </div>

          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide px-1">Recent / Sample Requests</p>
          <ul className="flex flex-col gap-2">
            {filtered.map((r, i) => (
              <li key={i}>
                <button
                  className="w-full flex items-center gap-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-2.5 rounded-lg text-left"
                  onClick={() => { setMobileSearchOpen(false); navigate('/dashboard/workspace/params') }}
                >
                  <span className={`text-xs font-bold font-mono ${methodColor(r.method)} w-14 shrink-0`}>{r.method}</span>
                  <div className="min-w-0">
                    <p className="text-sm text-slate-200 font-medium truncate">{r.label}</p>
                    <p className="text-xs text-slate-500 truncate font-mono">{r.url}</p>
                  </div>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="text-center text-slate-500 text-sm py-8">No requests found</li>
            )}
          </ul>
        </div>
      )}
    </>
  )
}

const IconBtn = ({ icon, title }) => (
  <button
    title={title}
    className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 text-lg"
  >
    {icon}
  </button>
)

export default Header

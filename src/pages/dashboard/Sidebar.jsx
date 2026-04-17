import React, { useState } from 'react'
import { HiOutlineFolder, HiOutlineClock, HiOutlineChevronRight, HiOutlinePlus, HiOutlineDotsVertical } from 'react-icons/hi'

const METHOD_COLORS = {
  GET:    'text-green-400 bg-green-400/10',
  POST:   'text-blue-400 bg-blue-400/10',
  PUT:    'text-yellow-400 bg-yellow-400/10',
  PATCH:  'text-orange-400 bg-orange-400/10',
  DELETE: 'text-red-400 bg-red-400/10',
}

const SAMPLE_COLLECTIONS = [
  {
    name: 'JSONPlaceholder',
    items: [
      { method: 'GET',    label: 'Get all posts',   url: 'https://jsonplaceholder.typicode.com/posts' },
      { method: 'GET',    label: 'Get post by ID',  url: 'https://jsonplaceholder.typicode.com/posts/1' },
      { method: 'POST',   label: 'Create post',     url: 'https://jsonplaceholder.typicode.com/posts' },
      { method: 'DELETE', label: 'Delete post',     url: 'https://jsonplaceholder.typicode.com/posts/1' },
    ]
  },
  {
    name: 'ReqRes',
    items: [
      { method: 'GET',  label: 'List users',    url: 'https://reqres.in/api/users' },
      { method: 'POST', label: 'Register user', url: 'https://reqres.in/api/register' },
      { method: 'POST', label: 'Login',         url: 'https://reqres.in/api/login' },
    ]
  }
]

const Sidebar = ({ recentRequests = [] }) => {
  const [tab, setTab] = useState('collections')
  const [openCollection, setOpenCollection] = useState('JSONPlaceholder')

  return (
    <aside className="hidden md:flex flex-col w-[220px] lg:w-[260px] shrink-0 bg-slate-800/50 border border-slate-700/50 rounded-lg overflow-hidden">

      {/* Tabs */}
      <div className="flex border-b border-slate-700/60">
        <TabBtn active={tab === 'collections'} onClick={() => setTab('collections')} icon={<HiOutlineFolder size={13} />} label="Collections" />
        <TabBtn active={tab === 'history'}     onClick={() => setTab('history')}     icon={<HiOutlineClock size={13} />}  label="History" />
      </div>

      {/* New Collection btn */}
      {tab === 'collections' && (
        <div className="px-2 pt-2">
          <button className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded-md text-xs text-slate-500 hover:text-blue-400 hover:bg-slate-700/50 border border-dashed border-slate-700 hover:border-blue-500/40 transition-all">
            <HiOutlinePlus size={12} /> New Collection
          </button>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto py-2 px-1">
        {tab === 'collections' && (
          <div className="flex flex-col gap-1">
            {SAMPLE_COLLECTIONS.map(col => (
              <div key={col.name}>
                <button
                  className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-slate-700/50 text-left group"
                  onClick={() => setOpenCollection(p => p === col.name ? null : col.name)}
                >
                  <HiOutlineChevronRight
                    size={12}
                    className={`text-slate-500 shrink-0 transition-transform ${openCollection === col.name ? 'rotate-90' : ''}`}
                  />
                  <HiOutlineFolder size={13} className="text-yellow-500/70 shrink-0" />
                  <span className="text-xs text-slate-300 font-medium truncate flex-1">{col.name}</span>
                  <span className="text-xs text-slate-600">{col.items.length}</span>
                </button>

                {openCollection === col.name && (
                  <div className="ml-5 flex flex-col gap-0.5 mb-1">
                    {col.items.map((item, i) => (
                      <button
                        key={i}
                        className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-slate-700/50 text-left w-full group"
                        title={item.url}
                      >
                        <span className={`text-[10px] font-bold font-mono px-1 py-0.5 rounded shrink-0 ${METHOD_COLORS[item.method] || 'text-slate-400 bg-slate-700'}`}>
                          {item.method.slice(0, 3)}
                        </span>
                        <span className="text-xs text-slate-400 truncate group-hover:text-slate-200">{item.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === 'history' && (
          <div className="flex flex-col gap-0.5">
            {recentRequests.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-600">
                <HiOutlineClock size={20} className="mx-auto mb-2 text-slate-700" />
                No requests yet
              </div>
            ) : (
              recentRequests.map((req, i) => (
                <button key={i} className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-slate-700/50 text-left w-full" title={req.url}>
                  <span className={`text-[10px] font-bold font-mono px-1 py-0.5 rounded shrink-0 ${METHOD_COLORS[req.method] || 'text-slate-400 bg-slate-700'}`}>
                    {req.method?.slice(0, 3)}
                  </span>
                  <span className="text-xs text-slate-400 truncate">{req.url}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

    </aside>
  )
}

const TabBtn = ({ active, onClick, icon, label }) => (
  <button
    className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium border-b-2 transition-all ${
      active ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-500 hover:text-slate-300'
    }`}
    onClick={onClick}
  >
    {icon}
    {label}
  </button>
)

export default Sidebar

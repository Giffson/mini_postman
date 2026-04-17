import React from 'react'
import { Link } from 'react-router-dom'
import { HiOutlineExclamationCircle } from 'react-icons/hi'

const NotFound = () => (
  <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-4">
    <HiOutlineExclamationCircle className="text-5xl text-slate-700" />
    <div>
      <h2 className="text-lg font-semibold text-slate-300">404 — Page not found</h2>
      <p className="text-sm text-slate-500 mt-1">This route doesn't exist in the app.</p>
    </div>
    <Link
      to="/dashboard/workspace/params"
      className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium transition-all"
    >
      Go to Workspace
    </Link>
  </div>
)

export default NotFound

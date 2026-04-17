import React, { useState } from 'react'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'

const Dashboard = () => {
  const [recentRequests, setRecentRequests] = useState([])

  return (
    <div className="flex gap-2 px-3 py-2 h-full overflow-hidden">
      <Sidebar recentRequests={recentRequests} />
      <div className="flex-1 min-w-0 overflow-hidden">
        <Outlet context={{ recentRequests, setRecentRequests }} />
      </div>
    </div>
  )
}

export default Dashboard

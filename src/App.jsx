import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/dashboard/Dashboard'
import Header from './components/Header'
import Workspace from './pages/dashboard/Workspace'
import Login from './pages/login/Login'
import Params from './components/modifiedurl/Params'
import Headers from './components/modifiedurl/Headers'
import Body from './components/modifiedurl/Body'
import Auth from './components/modifiedurl/Auth'
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <BrowserRouter basename='/mini_postman' >
      <div className='flex flex-col h-screen bg-slate-900 text-white overflow-hidden'>
        <Header />
        <div className='flex-1 overflow-hidden min-h-0'>
          <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/dashboard' element={<Dashboard />}>
              <Route index element={<Navigate to='workspace/params' replace />} />
              <Route path='workspace' element={<Workspace />}>
                <Route index element={<Navigate to='params' replace />} />
                <Route path='params'  element={<Params />} />
                <Route path='headers' element={<Headers />} />
                <Route path='body'    element={<Body />} />
                <Route path='auth'    element={<Auth />} />
              </Route>
            </Route>
            <Route path='*' element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App

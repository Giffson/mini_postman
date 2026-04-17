import React from 'react'
import { useOutletContext } from 'react-router-dom'
import Inputs from '../common/Inputs'

const Headers = () => {
  const { headers, setHeaders } = useOutletContext()
  return (
    <div className="overflow-y-auto flex-1">
      <Inputs data={headers} update={setHeaders} />
    </div>
  )
}

export default Headers

import React from 'react'
import { useOutletContext } from 'react-router-dom'
import Inputs from '../common/Inputs'

const Params = () => {
  const { params, setParams } = useOutletContext()
  return (
    <div className="overflow-y-auto flex-1">
      <Inputs data={params} update={setParams} />
    </div>
  )
}

export default Params

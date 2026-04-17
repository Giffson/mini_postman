import React from 'react'
import { HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi'

const Inputs = ({ data, update }) => {
  const handleChange = (index, field, value) => {
    const updated = data.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    )
    update(updated)
  }

  const handleAdd = () => {
    update([...data, { key: '', value: '' }])
  }

  const handleDelete = (itemIndex) => {
    if (data.length === 1) {
      update([{ key: '', value: '' }])
      return
    }
    update(data.filter((_, i) => i !== itemIndex))
  }

  return (
    <div className="flex flex-col gap-2 p-4">

      {/* Column headers */}
      <div className="grid grid-cols-[1fr_1fr_auto] gap-2 px-1 mb-1">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Key</span>
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Value</span>
        <span className="w-8" />
      </div>

      {data && data.map((item, index) => (
        <div className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center group" key={index}>
          <input
            type="text"
            value={item.key}
            name="key"
            className="bg-slate-800/60 hover:bg-slate-800 border border-slate-700 focus:border-blue-500/60 focus:bg-slate-800 px-3 py-1.5 outline-none rounded-md text-sm text-slate-300 font-mono placeholder-slate-600 transition-all"
            placeholder="key"
            onChange={(e) => handleChange(index, 'key', e.target.value)}
          />
          <input
            type="text"
            value={item.value}
            name="value"
            className="bg-slate-800/60 hover:bg-slate-800 border border-slate-700 focus:border-blue-500/60 focus:bg-slate-800 px-3 py-1.5 outline-none rounded-md text-sm text-slate-300 font-mono placeholder-slate-600 transition-all"
            placeholder="value"
            onChange={(e) => handleChange(index, 'value', e.target.value)}
          />
          <button
            type="button"
            onClick={() => handleDelete(index)}
            title="Remove"
            className="w-8 h-8 flex items-center justify-center rounded-md text-slate-600 hover:text-red-400 hover:bg-red-400/10 opacity-0 group-hover:opacity-100 transition-all"
          >
            <HiOutlineTrash size={15} />
          </button>
        </div>
      ))}

      <button
        type="button"
        className="mt-2 flex items-center gap-2 w-fit px-3 py-1.5 rounded-md border border-dashed border-slate-700 hover:border-blue-500/50 text-slate-500 hover:text-blue-400 text-xs font-medium transition-all"
        onClick={handleAdd}
      >
        <HiOutlinePlus size={14} />
        Add variable
      </button>

    </div>
  )
}

export default Inputs

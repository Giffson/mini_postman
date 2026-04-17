import React from 'react'
import { useOutletContext } from 'react-router-dom'
import CodeBox from '../common/CodeBox'

const TYPES = [
  { label: 'None',              value: 'none' },
  { label: 'JSON',              value: 'json' },
  { label: 'Form URL-encoded',  value: 'form' },
  { label: 'XML',               value: 'xml'  },
]

const DEFAULTS = {
  none: '',
  json: '{\n  "key": "value"\n}',
  form: 'key1=value1\nkey2=value2',
  xml:  '<root>\n  <key>value</key>\n</root>',
}

const Body = () => {
  const { type, setType, setBody } = useOutletContext()

  const handleTypeChange = (e) => {
    const val = e.target.value
    setType(val)
    setBody(DEFAULTS[val] ?? '')
  }

  return (
    <div className="flex flex-col px-4 py-2 overflow-y-auto flex-1">
      {/* Type selector */}
      <div className="flex flex-wrap items-center gap-4 mb-1">
        {TYPES.map(t => (
          <label key={t.value} className="flex items-center gap-2 cursor-pointer group">
            <input
              type="radio"
              name="bodyType"
              value={t.value}
              checked={type === t.value}
              onChange={handleTypeChange}
              className="accent-blue-500 w-3.5 h-3.5"
            />
            <span className={`text-sm font-medium ${type === t.value ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-200'}`}>
              {t.label}
            </span>
          </label>
        ))}
      </div>

      {type !== 'none' ? (
        <CodeBox />
      ) : (
        <div className="mt-4 rounded-lg border border-dashed border-slate-700 bg-slate-900/40 flex items-center justify-center min-h-[120px]">
          <p className="text-sm text-slate-600">No request body</p>
        </div>
      )}
    </div>
  )
}

export default Body

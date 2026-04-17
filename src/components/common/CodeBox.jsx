import React, { useRef, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import { HiOutlineClipboardCopy, HiOutlineRefresh } from 'react-icons/hi'

const CodeBox = () => {
  const { body, setBody } = useOutletContext()
  const textareaRef = useRef(null)

  const handleChange = (e) => setBody(e.target.value)

  const handleCopy = () => {
    navigator.clipboard.writeText(body).catch(() => {})
  }

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(body)
      setBody(JSON.stringify(parsed, null, 2))
    } catch {
      // Not JSON, leave as-is
    }
  }

  // Auto-resize
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
    }
  }, [body])

  const lineCount = (body || '').split('\n').length

  return (
    <div className="mt-3 rounded-lg border border-slate-700 overflow-hidden bg-slate-950">

      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-800 bg-slate-900/60">
        <span className="text-xs text-slate-500 font-mono">{lineCount} {lineCount === 1 ? 'line' : 'lines'}</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleFormat}
            title="Format / Prettify"
            className="flex items-center gap-1 px-2 py-1 rounded text-xs text-slate-400 hover:text-blue-400 hover:bg-slate-800 transition-all"
          >
            <HiOutlineRefresh size={12} />
            <span className="hidden sm:block">Format</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            title="Copy to clipboard"
            className="flex items-center gap-1 px-2 py-1 rounded text-xs text-slate-400 hover:text-blue-400 hover:bg-slate-800 transition-all"
          >
            <HiOutlineClipboardCopy size={12} />
            <span className="hidden sm:block">Copy</span>
          </button>
        </div>
      </div>

      {/* Editor area: line numbers + textarea */}
      <div className="flex min-h-[200px]">
        {/* Line numbers */}
        <div
          className="select-none px-3 py-3 text-right text-xs font-mono text-slate-700 bg-slate-950 border-r border-slate-800 min-w-[40px] leading-[1.625rem]"
          aria-hidden
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          id="codebox"
          className="flex-1 bg-transparent px-4 py-3 text-sm font-mono text-slate-300 placeholder-slate-700 outline-none resize-none leading-[1.625rem] min-h-[200px] w-full"
          placeholder="// Request body goes here"
          onChange={handleChange}
          value={body}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
        />
      </div>

    </div>
  )
}

export default CodeBox

import React, { useEffect, useState } from 'react'
import { usePage } from '@inertiajs/react'

type Flash = { type: string; message: string }

export default function Toaster() {
  const { props } = usePage()
  const flashProps = (props as any).flash || {}

  const [toasts, setToasts] = useState<Flash[]>([])
  const seen = React.useRef(new Set<string>())

  useEffect(() => {
    const candidates: Flash[] = []
    if (flashProps.success) candidates.push({ type: 'success', message: String(flashProps.success) })
    if (flashProps.error) candidates.push({ type: 'error', message: String(flashProps.error) })
    if (flashProps.info) candidates.push({ type: 'info', message: String(flashProps.info) })

    const newToasts = candidates.filter((c) => !seen.current.has(c.message))
    if (newToasts.length > 0) {
      newToasts.forEach((t) => seen.current.add(t.message))
      setToasts((t) => [...t, ...newToasts])
    }
  }, [flashProps.success, flashProps.error, flashProps.info])

  useEffect(() => {
    if (!toasts.length) return
    const timer = setTimeout(() => {
      setToasts((t) => t.slice(1))
    }, 4000)

    return () => clearTimeout(timer)
  }, [toasts])

  if (!toasts.length) return null

  return (
    <div className="fixed right-6 top-6 z-50 flex flex-col items-end gap-3">
      {toasts.map((t, i) => (
        <div
          key={i}
          className={`max-w-md w-full px-4 py-3 rounded shadow-md border ${
            t.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-800'
              : t.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-800'
              : 'bg-slate-50 border-slate-200 text-slate-800'
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  )
}

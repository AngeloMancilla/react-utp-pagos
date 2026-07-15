'use client'

import { FormEvent, useState } from 'react'
import { pagosApi } from '../api'
import type { Pago } from '../interface/Pago'

type PagoCreateFormProps = {
  onCreated: (pagos: Pago[]) => void
  onError: (message: string) => void
}

export function PagoCreateForm({ onCreated, onError }: PagoCreateFormProps) {
  const [estudianteId, setEstudianteId] = useState('')
  const [monto, setMonto] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await pagosApi.create({
        estudianteId: estudianteId.trim(),
        monto: Number(monto),
      })
      const data = await pagosApi.list()
      onCreated(data)
      setEstudianteId('')
      setMonto('')
    } catch {
      onError('No se pudo crear el pago (¿500 aleatorio o uuid inválido?)')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <label className="flex flex-1 flex-col gap-1 text-sm">
        Estudiante ID (uuid)
        <input
          className="rounded border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-600"
          placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
          value={estudianteId}
          onChange={(e) => setEstudianteId(e.target.value)}
          required
        />
      </label>
      <label className="flex w-full flex-col gap-1 text-sm sm:w-36">
        Monto
        <input
          className="rounded border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-600"
          type="number"
          min="0"
          step="0.01"
          placeholder="0.00"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          required
        />
      </label>
      <button
        type="submit"
        disabled={submitting}
        className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
      >
        {submitting ? 'Creando…' : 'Crear pago'}
      </button>
    </form>
  )
}

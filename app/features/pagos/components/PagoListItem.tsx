'use client'

import { useState } from 'react'
import { pagosApi } from '../api'
import type { EstadoPago, Pago } from '../interface/Pago'
import type { UpdatePagoDto } from '../dto/update-pago.dto'

const ESTADOS: EstadoPago[] = ['PENDIENTE', 'COMPLETADO', 'FALLIDO']

type PagoListItemProps = {
  pago: Pago
  onUpdated: (pagos: Pago[]) => void
  onDeleted: (id: string) => void
  onError: (message: string) => void
}

export function PagoListItem({ pago, onUpdated, onDeleted, onError }: PagoListItemProps) {
  const [estado, setEstado] = useState<EstadoPago>(pago.estado)
  const [monto, setMonto] = useState(String(pago.monto))
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  async function handleSave() {
    const body: UpdatePagoDto = {
      estado,
      monto: Number(monto),
    }
    setSaving(true)
    try {
      await pagosApi.update(pago.id, body)
      onUpdated(await pagosApi.list())
    } catch {
      onError('No se pudo actualizar el pago')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!confirm('¿Eliminar este pago?')) return
    setDeleting(true)
    try {
      await pagosApi.delete(pago.id)
      onDeleted(pago.id)
    } catch {
      onError('No se pudo eliminar el pago')
      setDeleting(false)
    }
  }

  const busy = saving || deleting

  return (
    <li className="flex flex-col gap-3 py-4 text-sm sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 flex-1">
        <p className="font-medium">
          {pago.estudiante.codigo} — {pago.estudiante.nombre} {pago.estudiante.apellido}
        </p>
        <p className="truncate text-xs text-zinc-500">{pago.estudiante.id}</p>
      </div>

      <div className="flex flex-wrap items-end gap-2">
        <label className="flex flex-col gap-1">
          <span className="text-xs text-zinc-500">Estado</span>
          <select
            className="rounded border border-zinc-300 bg-transparent px-2 py-1.5 dark:border-zinc-600"
            value={estado}
            onChange={(e) => setEstado(e.target.value as EstadoPago)}
            disabled={busy}
          >
            {ESTADOS.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs text-zinc-500">Monto</span>
          <input
            className="w-24 rounded border border-zinc-300 bg-transparent px-2 py-1.5 tabular-nums dark:border-zinc-600"
            type="number"
            min="0"
            step="0.01"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            disabled={busy}
          />
        </label>

        <button
          type="button"
          onClick={handleSave}
          disabled={busy}
          className="rounded bg-zinc-900 px-3 py-1.5 text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
        >
          {saving ? 'Guardando…' : 'Guardar'}
        </button>

        <button
          type="button"
          onClick={handleDelete}
          disabled={busy}
          className="rounded border border-red-300 px-3 py-1.5 text-red-700 disabled:opacity-50 dark:border-red-800 dark:text-red-400"
        >
          {deleting ? 'Eliminando…' : 'Eliminar'}
        </button>
      </div>
    </li>
  )
}

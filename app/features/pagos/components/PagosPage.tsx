'use client'

import { useEffect, useState } from 'react'
import { pagosApi } from '../api'
import type { Pago } from '../interface/Pago'
import { PagoCreateForm } from './PagoCreateForm'
import { PagoListItem } from './PagoListItem'

export default function PagosPage() {
  const [pagos, setPagos] = useState<Pago[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    pagosApi
      .list()
      .then(setPagos)
      .catch(() => setError('No se pudo cargar pagos'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="p-6">Cargando…</p>

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
      <h1 className="text-2xl font-semibold">Pagos</h1>

      <PagoCreateForm
        onCreated={(data) => {
          setError(null)
          setPagos(data)
        }}
        onError={setError}
      />

      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      {pagos.length === 0 ? (
        <p className="text-sm text-zinc-500">No hay pagos todavía.</p>
      ) : (
        <ul className="divide-y divide-zinc-200 dark:divide-zinc-700">
          {pagos.map((p) => (
            <PagoListItem
              key={`${p.id}-${p.estado}-${p.monto}`}
              pago={p}
              onUpdated={(data) => {
                setError(null)
                setPagos(data)
              }}
              onDeleted={(id) => {
                setError(null)
                setPagos((prev) => prev.filter((pago) => pago.id !== id))
              }}
              onError={setError}
            />
          ))}
        </ul>
      )}
    </main>
  )
}

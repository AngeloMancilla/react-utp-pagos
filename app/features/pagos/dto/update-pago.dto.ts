export type UpdatePagoDto = {
    estado?: 'PENDIENTE' | 'COMPLETADO' | 'FALLIDO'
    monto?: number
  }
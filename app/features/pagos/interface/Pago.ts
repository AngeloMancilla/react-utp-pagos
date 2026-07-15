export type EstadoPago = 'PENDIENTE' | 'COMPLETADO' | 'FALLIDO';

export interface Pago {
    id: string;
    monto: number;
    estado: EstadoPago;
    fecha_creacion: string;
    estudiante: {
      id: string;
      nombre: string;
      apellido: string;
      fecha_creacion: string;
      codigo: string;
    };
}
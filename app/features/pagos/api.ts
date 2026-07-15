import { api } from "../../shared/api/client";
import { CreatePagoDto } from "./dto/create-pago.dto";
import { UpdatePagoDto } from "./dto/update-pago.dto";
import { Pago } from "./interface/Pago";

export const pagosApi = {
    list: () => api.get<Pago[]>('/api/pagos').then(res => res.data),
    create: (data: CreatePagoDto) => api.post('/api/pagos', data).then(res => res.data),
    update: (id: string, data: UpdatePagoDto) => api.patch(`/api/pagos/${id}`, data).then(res => res.data),
    delete: (id: string) => api.delete(`/api/pagos/${id}`).then(res => res.data)
}
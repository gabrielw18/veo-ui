export type VehicleStatus = 'published' | 'pending' | 'draft' | 'sold'
export type VehicleTransmission = 'Manual' | 'Automático' | 'CVT'

export interface VehicleCardProps {
  id: string
  name: string
  year: number
  km: number
  price: number
  transmission: VehicleTransmission
  status: VehicleStatus
  portals?: number
  image?: string
  selected?: boolean
}

export interface VehicleCardEmits {
  (e: 'click', id: string): void
  (e: 'edit',  id: string): void
  (e: 'delete', id: string): void
}

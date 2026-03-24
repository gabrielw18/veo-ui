export type VehicleTransmission = 'Manual' | 'Automático' | 'CVT'
export type VehicleFuel        = 'Flex' | 'Gasolina' | 'Diesel' | 'Elétrico' | 'Híbrido'

export interface VehicleFormData {
  name:         string
  brand:        string
  model:        string
  year:         string
  color:        string
  km:           string
  price:        string
  transmission: VehicleTransmission | ''
  fuel:         VehicleFuel | ''
  plate:        string
  description:  string
}

export interface VehicleFormProps {
  initialData?: Partial<VehicleFormData>
  loading?: boolean
}

export interface VehicleFormEmits {
  (e: 'save', data: VehicleFormData): void
  (e: 'cancel'): void
}

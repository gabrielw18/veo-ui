<script setup lang="ts">
import { reactive } from 'vue'

import { VeoInput } from '@/components/forms/Input'
import { VeoSelect } from '@/components/forms/Select'
import { VeoTextarea } from '@/components/forms/Textarea'
import { VeoButton } from '@/components/primitives/Button'
import { VeoDivider } from '@/components/primitives/Divider'

import type { VehicleFormData, VehicleFormEmits, VehicleFormProps } from './VehicleForm.types'

const props = withDefaults(defineProps<VehicleFormProps>(), {
  loading: false,
})

const emit = defineEmits<VehicleFormEmits>()

const form = reactive<VehicleFormData>({
  name:         props.initialData?.name         ?? '',
  brand:        props.initialData?.brand        ?? '',
  model:        props.initialData?.model        ?? '',
  year:         props.initialData?.year         ?? '',
  color:        props.initialData?.color        ?? '',
  km:           props.initialData?.km           ?? '',
  price:        props.initialData?.price        ?? '',
  transmission: props.initialData?.transmission ?? '',
  fuel:         props.initialData?.fuel         ?? '',
  plate:        props.initialData?.plate        ?? '',
  description:  props.initialData?.description  ?? '',
})

const transmissionOptions = [
  { value: 'Manual',     label: 'Manual'     },
  { value: 'Automático', label: 'Automático' },
  { value: 'CVT',        label: 'CVT'        },
]

const fuelOptions = [
  { value: 'Flex',      label: 'Flex'      },
  { value: 'Gasolina',  label: 'Gasolina'  },
  { value: 'Diesel',    label: 'Diesel'    },
  { value: 'Elétrico',  label: 'Elétrico'  },
  { value: 'Híbrido',   label: 'Híbrido'   },
]

function handleSubmit() {
  emit('save', { ...form })
}
</script>

<template>
  <form class="veo-vehicle-form" @submit.prevent="handleSubmit">
    <!-- Identificação -->
    <section class="veo-vehicle-form__section">
      <h3 class="veo-vehicle-form__section-title">Identificação</h3>

      <div class="veo-vehicle-form__grid -two-col">
        <VeoInput
          v-model="form.brand"
          label="Marca"
          placeholder="Ex: Toyota"
        />
        <VeoInput
          v-model="form.model"
          label="Modelo"
          placeholder="Ex: Corolla XEi 2.0"
        />
      </div>

      <div class="veo-vehicle-form__grid -three-col">
        <VeoInput
          v-model="form.year"
          label="Ano"
          placeholder="2023"
          type="number"
        />
        <VeoInput
          v-model="form.color"
          label="Cor"
          placeholder="Branco Pérola"
        />
        <VeoInput
          v-model="form.plate"
          label="Placa"
          placeholder="ABC-1D23"
        />
      </div>
    </section>

    <VeoDivider />

    <!-- Dados técnicos -->
    <section class="veo-vehicle-form__section">
      <h3 class="veo-vehicle-form__section-title">Dados técnicos</h3>

      <div class="veo-vehicle-form__grid -two-col">
        <VeoSelect
          v-model="form.transmission"
          :options="transmissionOptions"
          label="Câmbio"
          placeholder="Selecione..."
        />
        <VeoSelect
          v-model="form.fuel"
          :options="fuelOptions"
          label="Combustível"
          placeholder="Selecione..."
        />
      </div>

      <div class="veo-vehicle-form__grid -two-col">
        <VeoInput
          v-model="form.km"
          label="Quilometragem"
          placeholder="34.500"
          trailing-text="km"
          type="number"
        />
        <VeoInput
          v-model="form.price"
          label="Preço"
          placeholder="148.900"
          leading-text="R$"
          type="number"
        />
      </div>
    </section>

    <VeoDivider />

    <!-- Descrição -->
    <section class="veo-vehicle-form__section">
      <h3 class="veo-vehicle-form__section-title">Descrição</h3>
      <VeoTextarea
        v-model="form.description"
        label="Descrição do veículo"
        placeholder="Descreva o estado de conservação, opcionais e histórico do veículo..."
        :rows="4"
        :maxlength="1000"
        show-count
      />
    </section>

    <!-- Actions -->
    <div class="veo-vehicle-form__actions">
      <VeoButton
        variant="ghost"
        label="Cancelar"
        type="button"
        @click="emit('cancel')"
      />
      <VeoButton
        variant="primary"
        label="Salvar veículo"
        type="submit"
        :loading="loading"
        leading-icon="CheckCircle"
      />
    </div>
  </form>
</template>

<style lang="scss">
.veo-vehicle-form {
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-6);

  &__section {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-4);
  }

  &__section-title {
    font-family: var(--veo-font-body);
    font-size: var(--veo-font-size-sm);
    font-weight: var(--veo-font-weight-semibold);
    color: var(--veo-text-secondary);
    margin: 0;
  }

  &__grid {
    display: grid;
    gap: var(--veo-space-3);

    &.-two-col   { grid-template-columns: repeat(2, 1fr); }
    &.-three-col { grid-template-columns: repeat(3, 1fr); }

    @media (max-width: 640px) {
      &.-two-col,
      &.-three-col { grid-template-columns: 1fr; }
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: var(--veo-space-2);
    padding-top: var(--veo-space-2);
  }
}
</style>

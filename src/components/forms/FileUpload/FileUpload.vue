<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId, watch } from 'vue'

import { VeoButton } from '@/components/primitives/Button'
import { VeoIcon } from '@/components/primitives/Icon'
import { useVeoLocale } from '@/locale'

import type { FileUploadEmits, FileUploadProps, FileUploadRejectDetail } from './FileUpload.types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<FileUploadProps>(), {
  modelValue:           () => [],
  state:                'default',
  multiple:             true,
  showHelperText:       true,
  showThumbs:           true,
  layout:               'list',
  showDropzoneActions:  true,
})

const emit = defineEmits<FileUploadEmits>()

const { t } = useVeoLocale()
const placeholderText = computed(() => props.placeholder ?? t('fileUpload.placeholder'))
const browseLabelText = computed(() => props.browseLabel ?? t('fileUpload.browseLabel'))
const addMoreLabelText = computed(() => props.addMoreLabel ?? t('fileUpload.addMoreLabel'))
const clearAllLabelText = computed(() => props.clearAllLabel ?? t('fileUpload.clearAllLabel'))

const autoId = useId()
const fieldId = computed(() => props.id ?? autoId)
const inputRef = ref<HTMLInputElement | null>(null)
const isDragging = ref(false)
const previewUrls = ref<Map<string, string>>(new Map())

const hasFiles = computed(() => (props.modelValue?.length ?? 0) > 0)
const isGrid = computed(() => props.layout === 'grid')
const canAddMore = computed(() => {
  if (props.disabled) return false
  if (!props.multiple && hasFiles.value) return false
  if (props.maxFiles != null && (props.modelValue?.length ?? 0) >= props.maxFiles) return false
  return true
})

const classList = computed(() => [
  'veo-file-upload',
  `-${props.state}`,
  props.disabled && '-disabled',
  isDragging.value && '-dragging',
  isGrid.value && '-grid',
  hasFiles.value && '-has-files',
].filter(Boolean))

const dropzoneClassList = computed(() => [
  'veo-file-upload__dropzone',
  isGrid.value && hasFiles.value && '-compact',
].filter(Boolean))

function fileKey(file: File): string {
  return `${file.name}-${file.size}-${file.lastModified}`
}

function isImage(file: File): boolean {
  return file.type.startsWith('image/')
}

function showFileThumb(file: File): boolean {
  return props.showThumbs && isImage(file)
}

function syncPreviewUrls(files: File[]) {
  const next = new Map<string, string>()
  const currentKeys = new Set<string>()

  for (const file of files) {
    const key = fileKey(file)
    currentKeys.add(key)
    if (showFileThumb(file)) {
      const existing = previewUrls.value.get(key)
      next.set(key, existing ?? URL.createObjectURL(file))
    }
  }

  for (const [key, url] of previewUrls.value) {
    if (!currentKeys.has(key)) URL.revokeObjectURL(url)
  }

  previewUrls.value = next
}

watch(
  () => [props.modelValue, props.showThumbs] as const,
  ([files]) => { syncPreviewUrls(files ?? []) },
  { immediate: true, deep: true },
)

onBeforeUnmount(() => {
  for (const url of previewUrls.value.values()) URL.revokeObjectURL(url)
})

function acceptsFile(file: File): boolean {
  if (!props.accept) return true
  const tokens = props.accept.split(',').map((t) => t.trim()).filter(Boolean)
  return tokens.some((token) => {
    if (token.startsWith('.')) return file.name.toLowerCase().endsWith(token.toLowerCase())
    if (token.endsWith('/*')) return file.type.startsWith(token.slice(0, -1))
    return file.type === token
  })
}

function emitReject(detail: FileUploadRejectDetail) {
  emit('reject', detail)
}

function addFiles(incoming: FileList | File[]) {
  if (props.disabled) return

  const list = Array.from(incoming)
  const current = [...(props.modelValue ?? [])]
  const next = [...current]

  for (const file of list) {
    if (!acceptsFile(file)) {
      emitReject({ file, reason: 'type' })
      continue
    }
    if (props.maxSize != null && file.size > props.maxSize) {
      emitReject({ file, reason: 'size' })
      continue
    }
    if (props.maxFiles != null && next.length >= props.maxFiles) {
      emitReject({ file, reason: 'limit' })
      emit('error', `Maximum of ${props.maxFiles} file(s) allowed`)
      break
    }
    if (!props.multiple && next.length >= 1) {
      next.splice(0, next.length)
    }
    next.push(file)
    if (!props.multiple) break
  }

  emit('update:modelValue', next)
}

function onInputChange(event: Event) {
  const input = event.target as HTMLInputElement
  if (input.files?.length) addFiles(input.files)
  input.value = ''
}

function openPicker(event?: Event) {
  event?.stopPropagation()
  if (!props.disabled && canAddMore.value) inputRef.value?.click()
}

function onDropzoneClick(event: MouseEvent) {
  const target = event.target as HTMLElement
  if (target.closest('[data-no-dropzone-click]')) return
  if (isGrid.value && hasFiles.value) return
  openPicker()
}

function onKeydown(event: KeyboardEvent) {
  if (props.disabled) return
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    openPicker()
  }
}

function onDragEnter(event: DragEvent) {
  event.preventDefault()
  if (!props.disabled && canAddMore.value) isDragging.value = true
}

function onDragLeave(event: DragEvent) {
  event.preventDefault()
  isDragging.value = false
}

function onDragOver(event: DragEvent) {
  event.preventDefault()
}

function onDrop(event: DragEvent) {
  event.preventDefault()
  isDragging.value = false
  if (props.disabled || !canAddMore.value || !event.dataTransfer?.files.length) return
  addFiles(event.dataTransfer.files)
}

function removeFile(index: number) {
  const next = [...(props.modelValue ?? [])]
  next.splice(index, 1)
  emit('update:modelValue', next)
}

function clearAll(event?: Event) {
  event?.stopPropagation()
  if (props.disabled) return
  emit('update:modelValue', [])
  emit('clear')
}

function previewUrl(file: File): string | undefined {
  return previewUrls.value.get(fileKey(file))
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const fileCountLabel = computed(() => {
  const count = props.modelValue?.length ?? 0
  const max = props.maxFiles
  if (max != null) return `${count} / ${max} files`
  return `${count} file${count === 1 ? '' : 's'}`
})
</script>

<template>
  <div :class="classList">
    <label
      v-if="label"
      :for="fieldId"
      class="veo-file-upload__label"
    >
      {{ label }}
    </label>

    <input
      :id="fieldId"
      ref="inputRef"
      type="file"
      class="veo-file-upload__input"
      :accept="accept"
      :multiple="multiple"
      :disabled="disabled"
      tabindex="-1"
      @change="onInputChange"
    />

    <div
      role="button"
      :class="dropzoneClassList"
      :aria-disabled="disabled ? 'true' : undefined"
      :tabindex="disabled ? -1 : 0"
      @click="onDropzoneClick"
      @keydown="onKeydown"
      @dragenter="onDragEnter"
      @dragleave="onDragLeave"
      @dragover="onDragOver"
      @drop="onDrop"
    >
      <!-- Grid gallery inside dropzone -->
      <template v-if="isGrid && hasFiles">
        <ul
          class="veo-file-upload__grid"
          data-no-dropzone-click
        >
          <li
            v-for="(file, index) in modelValue"
            :key="fileKey(file)"
            class="veo-file-upload__grid-item"
          >
            <div class="veo-file-upload__grid-preview">
              <img
                v-if="showFileThumb(file) && previewUrl(file)"
                :src="previewUrl(file)"
                :alt="file.name"
                class="veo-file-upload__grid-thumb"
              />
              <div
                v-else
                class="veo-file-upload__grid-fallback"
              >
                <VeoIcon icon="Document" :size="24" aria-hidden="true" />
              </div>

              <div class="veo-file-upload__grid-overlay">
                <button
                  type="button"
                  class="veo-file-upload__grid-remove"
                  :aria-label="`Remove ${file.name}`"
                  :disabled="disabled"
                  data-no-dropzone-click
                  @click.stop="removeFile(index)"
                >
                  <VeoIcon icon="TrashBinMinimalistic" :size="16" aria-hidden="true" />
                </button>
                <slot
                  name="file-actions"
                  :file="file"
                  :index="index"
                  :remove="() => removeFile(index)"
                ></slot>
              </div>
            </div>
            <span class="veo-file-upload__grid-name">{{ file.name }}</span>
          </li>

          <li
            v-if="canAddMore"
            class="veo-file-upload__grid-item -add"
          >
            <button
              type="button"
              class="veo-file-upload__grid-add"
              :aria-label="addMoreLabelText"
              data-no-dropzone-click
              @click.stop="openPicker"
            >
              <VeoIcon icon="AddCircle" :size="24" aria-hidden="true" />
              <span>{{ addMoreLabelText }}</span>
            </button>
          </li>
        </ul>

        <div
          v-if="showDropzoneActions || $slots['dropzone-actions']"
          class="veo-file-upload__dropzone-actions"
          data-no-dropzone-click
        >
          <span class="veo-file-upload__count">{{ fileCountLabel }}</span>
          <div class="veo-file-upload__dropzone-buttons">
            <slot
              name="dropzone-actions"
              :browse="openPicker"
              :clear-all="clearAll"
              :can-add-more="canAddMore"
              :has-files="hasFiles"
              :count="modelValue?.length ?? 0"
              :max-files="maxFiles"
            >
              <VeoButton
                v-if="canAddMore"
                variant="secondary"
                size="sm"
                :label="addMoreLabelText"
                leading-icon="AddCircle"
                :disabled="disabled"
                data-no-dropzone-click
                @click="openPicker"
              />
              <VeoButton
                v-if="hasFiles"
                variant="ghost"
                size="sm"
                :label="clearAllLabelText"
                leading-icon="TrashBinMinimalistic"
                :disabled="disabled"
                data-no-dropzone-click
                @click="clearAll"
              />
            </slot>
          </div>
        </div>
      </template>

      <!-- Empty dropzone (list or grid) -->
      <template v-else>
        <VeoIcon
          icon="Upload"
          :size="24"
          class="veo-file-upload__icon"
          aria-hidden="true"
        />
        <p class="veo-file-upload__text">{{ placeholderText }}</p>
        <p
          v-if="accept || maxSize || maxFiles"
          class="veo-file-upload__hint"
        >
          <template v-if="multiple">Multiple files allowed</template>
          <template v-if="multiple && (accept || maxSize || maxFiles)"> · </template>
          <template v-if="accept">{{ accept }}</template>
          <template v-if="accept && maxSize"> · </template>
          <template v-if="maxSize">Max {{ formatSize(maxSize) }}</template>
          <template v-if="(accept || maxSize) && maxFiles"> · </template>
          <template v-if="maxFiles">Up to {{ maxFiles }} files</template>
        </p>

        <div
          v-if="showDropzoneActions || $slots['dropzone-actions']"
          class="veo-file-upload__dropzone-actions -empty"
          data-no-dropzone-click
        >
          <slot
            name="dropzone-actions"
            :browse="openPicker"
            :clear-all="clearAll"
            :can-add-more="canAddMore"
            :has-files="hasFiles"
            :count="modelValue?.length ?? 0"
            :max-files="maxFiles"
          >
            <VeoButton
              variant="secondary"
              size="sm"
              :label="browseLabelText"
              leading-icon="Upload"
              :disabled="disabled"
              data-no-dropzone-click
              @click="openPicker"
            />
          </slot>
        </div>
      </template>
    </div>

    <!-- List layout: files below dropzone -->
    <ul
      v-if="!isGrid && modelValue?.length"
      class="veo-file-upload__list"
    >
      <li
        v-for="(file, index) in modelValue"
        :key="fileKey(file)"
        class="veo-file-upload__item"
      >
        <div class="veo-file-upload__preview">
          <img
            v-if="showFileThumb(file) && previewUrl(file)"
            :src="previewUrl(file)"
            :alt="file.name"
            class="veo-file-upload__thumb"
          />
          <VeoIcon
            v-else
            icon="Document"
            :size="20"
            aria-hidden="true"
          />
        </div>
        <div class="veo-file-upload__meta">
          <span class="veo-file-upload__name">{{ file.name }}</span>
          <span class="veo-file-upload__size">{{ formatSize(file.size) }}</span>
        </div>
        <div class="veo-file-upload__item-actions">
          <slot
            name="file-actions"
            :file="file"
            :index="index"
            :remove="() => removeFile(index)"
          ></slot>
          <button
            type="button"
            class="veo-file-upload__remove"
            :aria-label="`Remove ${file.name}`"
            :disabled="disabled"
            @click.stop="removeFile(index)"
          >
            <VeoIcon icon="CloseCircle" :size="18" aria-hidden="true" />
          </button>
        </div>
      </li>
    </ul>

    <div
      v-if="!isGrid && showDropzoneActions && hasFiles && multiple"
      class="veo-file-upload__list-actions"
    >
      <span class="veo-file-upload__count">{{ fileCountLabel }}</span>
      <div class="veo-file-upload__dropzone-buttons">
        <VeoButton
          v-if="canAddMore"
          variant="secondary"
          size="sm"
          :label="addMoreLabelText"
          leading-icon="AddCircle"
          :disabled="disabled"
          @click="openPicker"
        />
        <VeoButton
          variant="ghost"
          size="sm"
          :label="clearAllLabelText"
          leading-icon="TrashBinMinimalistic"
          :disabled="disabled"
          @click="clearAll"
        />
      </div>
    </div>

    <p
      v-if="showHelperText && helperText"
      class="veo-file-upload__helper"
    >
      {{ helperText }}
    </p>
  </div>
</template>

<style lang="scss">
.veo-file-upload {
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-2);

  &__label {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    cursor: pointer;
  }

  &__input {
    @include sr-only;
  }

  &__dropzone {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--veo-space-2);
    min-height: 120px;
    padding: var(--veo-space-6);
    border: 1px dashed var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: var(--veo-bg-surface);
    cursor: pointer;
    text-align: center;
    transition:
      border-color var(--veo-transition-fast),
      background-color var(--veo-transition-fast),
      box-shadow var(--veo-transition-fast);

    @include focus-visible-ring;

    &:hover:not(:disabled) {
      border-color: var(--veo-border-brand);
      background-color: var(--veo-bg-surface-2);
    }

    &.-compact {
      align-items: stretch;
      cursor: default;
      padding: var(--veo-space-4);
      gap: var(--veo-space-3);
    }
  }

  &__icon {
    color: var(--veo-text-secondary);
  }

  &__text {
    margin: 0;
    @include text-body;
    color: var(--veo-text-primary);
  }

  &__hint {
    margin: 0;
    @include text-body-small;
    color: var(--veo-text-muted);
  }

  &__dropzone-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--veo-space-3);
    width: 100%;
    padding-top: var(--veo-space-3);
    border-top: 1px solid var(--veo-border-default);

    &.-empty {
      justify-content: center;
      padding-top: var(--veo-space-2);
      border-top: none;
    }
  }

  &__dropzone-buttons {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--veo-space-2);
  }

  &__count {
    @include text-body-small;
    color: var(--veo-text-muted);
    white-space: nowrap;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
    gap: var(--veo-space-3);
    width: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__grid-item {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-1);
    min-width: 0;

    &.-add {
      display: flex;
      align-items: stretch;
    }
  }

  &__grid-preview {
    position: relative;
    aspect-ratio: 1;
    border-radius: var(--veo-radius-sm);
    overflow: hidden;
    border: 1px solid var(--veo-border-default);
    background-color: var(--veo-bg-surface-2);
  }

  &__grid-thumb {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__grid-fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    color: var(--veo-text-secondary);
  }

  &__grid-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: flex-start;
    justify-content: flex-end;
    gap: var(--veo-space-1);
    padding: var(--veo-space-1);
    background: linear-gradient(to bottom, color-mix(in srgb, var(--veo-text-primary) 35%, transparent), transparent 60%);
    opacity: 0;
    transition: opacity var(--veo-transition-fast);
  }

  &__grid-preview:hover &__grid-overlay,
  &__grid-preview:focus-within &__grid-overlay {
    opacity: 1;
  }

  &__grid-remove {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: var(--veo-space-1);
    border: none;
    border-radius: var(--veo-radius-xs);
    background-color: var(--veo-bg-surface);
    color: var(--veo-status-error);
    cursor: pointer;
    line-height: 0;
    transition: background-color var(--veo-transition-fast);

    @include focus-visible-ring;

    &:hover:not(:disabled) {
      background-color: color-mix(in srgb, var(--veo-status-error) 12%, var(--veo-bg-surface));
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.4;
    }
  }

  &__grid-name {
    @include text-body-small;
    color: var(--veo-text-secondary);
    @include truncate;
    text-align: center;
  }

  &__grid-add {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--veo-space-1);
    width: 100%;
    min-height: 96px;
    padding: var(--veo-space-3);
    border: 1px dashed var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: var(--veo-bg-surface-2);
    color: var(--veo-text-secondary);
    cursor: pointer;
    transition:
      border-color var(--veo-transition-fast),
      background-color var(--veo-transition-fast),
      color var(--veo-transition-fast);

    @include focus-visible-ring;

    span {
      @include text-body-small;
    }

    &:hover {
      border-color: var(--veo-border-brand);
      background-color: var(--veo-brand-subtle);
      color: var(--veo-brand-default);
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__list-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--veo-space-3);
  }

  &__item {
    display: flex;
    align-items: center;
    gap: var(--veo-space-3);
    padding: var(--veo-space-2) var(--veo-space-3);
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: var(--veo-bg-surface);
  }

  &__item-actions {
    display: flex;
    align-items: center;
    gap: var(--veo-space-1);
    flex-shrink: 0;
  }

  &__preview {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: var(--veo-space-10);
    height: var(--veo-space-10);
    border-radius: var(--veo-radius-xs);
    background-color: var(--veo-bg-surface-2);
    color: var(--veo-text-secondary);
    overflow: hidden;
  }

  &__thumb {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__meta {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-1);
  }

  &__name {
    @include text-body;
    color: var(--veo-text-primary);
    @include truncate;
  }

  &__size {
    @include text-body-small;
    color: var(--veo-text-muted);
  }

  &__remove {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    padding: 0;
    border: none;
    background: transparent;
    color: var(--veo-text-muted);
    cursor: pointer;
    line-height: 0;
    transition: color var(--veo-transition-fast);

    @include focus-visible-ring;

    &:hover:not(:disabled) {
      color: var(--veo-status-error);
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.4;
    }
  }

  &__helper {
    @include text-body-small;
    color: var(--veo-text-muted);
  }

  &.-dragging .veo-file-upload__dropzone {
    border-color: var(--veo-border-brand);
    background-color: var(--veo-brand-subtle);
  }

  &.-error {
    .veo-file-upload__dropzone {
      border-color: var(--veo-status-error);
    }

    .veo-file-upload__helper {
      color: var(--veo-status-error);
    }
  }

  &.-success {
    .veo-file-upload__dropzone {
      border-color: var(--veo-status-success);
    }

    .veo-file-upload__helper {
      color: var(--veo-status-success);
    }
  }

  &.-disabled {
    pointer-events: none;
    opacity: 0.6;

    .veo-file-upload__label {
      color: var(--veo-text-disabled);
    }
  }
}
</style>

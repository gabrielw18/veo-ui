# @veo/ui — Roadmap de Implementação

> Acompanha o progresso da implementação do design system.

---

## Camada 1 — Primitivos

| Status | Componente | Arquivo |
|--------|-----------|---------|
| ✅ | VeoIcon | `src/components/primitives/Icon/Icon.vue` |
| ✅ | VeoBadge | `src/components/primitives/Badge/Badge.vue` |
| ✅ | VeoInput | `src/components/forms/Input/Input.vue` |
| ✅ | VeoAvatar | `src/components/primitives/Avatar/Avatar.vue` |
| ✅ | VeoMenuSection | `src/components/ui/MenuSection/MenuSection.vue` |
| ✅ | VeoMenuItem | `src/components/ui/MenuItem/MenuItem.vue` |
| ✅ | VeoSubmenuItem | `src/components/ui/SubmenuItem/SubmenuItem.vue` |
| ✅ | VeoCarousel | `src/components/ui/Carousel/Carousel.vue` |
| ✅ | VeoIconBox | `src/components/primitives/IconBox/IconBox.vue` |
| ✅ | VeoSpinner | `src/components/primitives/Spinner/Spinner.vue` |
| ✅ | VeoButton | `src/components/primitives/Button/Button.vue` |
| ✅ | VeoDivider | `src/components/primitives/Divider/Divider.vue` |

---

## Camada 2 — Layout

| Status | Componente | Arquivo |
|--------|-----------|---------|
| ✅ | VeoCard | `src/components/layout/Card/Card.vue` |
| ✅ | VeoModal | `src/components/layout/Modal/Modal.vue` |
| ✅ | VeoDrawer | `src/components/layout/Drawer/Drawer.vue` |
| ✅ | VeoToast | `src/components/layout/Toast/Toast.vue` |
| ✅ | VeoTooltip | `src/components/layout/Tooltip/Tooltip.vue` |
| ✅ | VeoPopover | `src/components/layout/Popover/Popover.vue` |
| ✅ | VeoSidebar | `src/components/layout/Sidebar/Sidebar.vue` |
| ✅ | VeoTopbar | `src/components/layout/Topbar/Topbar.vue` |

### Composables necessários

| Status | Composable | Arquivo |
|--------|-----------|---------|
| ✅ | useFocusTrap | `src/composables/useFocusTrap.ts` |
| ✅ | useToast | `src/composables/useToast.ts` |
| ✅ | useClickOutside | `src/composables/useClickOutside.ts` |
| ✅ | useCarousel | `src/composables/useCarousel.ts` |

---

## Camada 3 — Formulários

| Status | Componente | Arquivo |
|--------|-----------|---------|
| ✅ | VeoToggle | `src/components/forms/Toggle/Toggle.vue` |
| ✅ | VeoCheckbox | `src/components/forms/Checkbox/Checkbox.vue` |
| ✅ | VeoSelect | `src/components/forms/Select/Select.vue` |
| ✅ | VeoTextarea | `src/components/forms/Textarea/Textarea.vue` |
| ✅ | VeoRadioGroup | `src/components/forms/RadioGroup/RadioGroup.vue` |
| ✅ | VeoDatePicker | `src/components/forms/DatePicker/DatePicker.vue` |
| ✅ | VeoFileUpload | `src/components/forms/FileUpload/FileUpload.vue` |
| ✅ | VeoColorPicker | `src/components/forms/ColorPicker/ColorPicker.vue` |

---

## Camada 4 — Data Display

| Status | Componente | Arquivo |
|--------|-----------|---------|
| ✅ | VeoSkeleton | `src/components/data/Skeleton/Skeleton.vue` |
| ✅ | VeoEmptyState | `src/components/data/EmptyState/EmptyState.vue` |
| ✅ | VeoPagination | `src/components/data/Pagination/Pagination.vue` |
| ✅ | VeoTable | `src/components/data/Table/Table.vue` |
| ✅ | VeoStatsCard | `src/components/data/StatsCard/StatsCard.vue` |
| ✅ | VeoKpiCard | `src/components/data/KpiCard/KpiCard.vue` |
| ✅ | VeoDataList | `src/components/data/DataList/DataList.vue` |
| ✅ | VeoTimeline | `src/components/data/Timeline/Timeline.vue` |

### Composables e patterns de dados

| Status | Item | Arquivo |
|--------|------|---------|
| ✅ | useTableState | `src/composables/useTableState.ts` |
| ✅ | VeoTableToolbar | `src/components/patterns/TableToolbar/TableToolbar.vue` |
| ✅ | Recipe DataTableWithFilters | `src/components/patterns/_recipes/DataTableWithFilters.stories.ts` |

---

## Padrões compostos (`patterns/`)

Componentes de composição vertical-agnóstica (slots + props mínimas). Domínio específico fica no app consumidor.

| Status | Componente | Arquivo |
|--------|-----------|---------|
| ✅ | VeoListingCard | `src/components/patterns/ListingCard/ListingCard.vue` |
| ✅ | VeoInquiryCard | `src/components/patterns/InquiryCard/InquiryCard.vue` |
| ✅ | VeoIntegrationCard | `src/components/patterns/IntegrationCard/IntegrationCard.vue` |
| ✅ | VeoThemeCard | `src/components/patterns/ThemeCard/ThemeCard.vue` |
| ✅ | VeoActivityTimeline | `src/components/patterns/ActivityTimeline/ActivityTimeline.vue` |
| ✅ | VeoIntegrationStatusRow | `src/components/patterns/IntegrationStatusRow/IntegrationStatusRow.vue` |
| ✅ | VeoMediaGallery | `src/components/patterns/MediaGallery/MediaGallery.vue` |
| ✅ | Receita SectionedForm | `src/components/patterns/_recipes/SectionedForm.stories.ts` (Storybook apenas) |
| ✅ | Recipe HeroSlider | `src/components/patterns/_recipes/HeroSlider.stories.ts` (Storybook apenas) |
| ✅ | Recipe ProductCarousel | `src/components/patterns/_recipes/ProductCarousel.stories.ts` (Storybook apenas) |

---

## Ordem de implementação (semanal)

```
Sprint 0: VeoSpinner → VeoButton → VeoDivider → VeoCard  (dependências base)
Sprint 1: VeoModal → VeoDrawer → VeoToast → VeoTooltip
Sprint 2: VeoToggle → VeoCheckbox → VeoSelect → VeoTextarea
Sprint 3: VeoTable → VeoPagination → VeoEmptyState → VeoSkeleton
Sprint 4: VeoStatsCard → VeoKpiCard → VeoDataList → VeoSidebar + VeoTopbar
Sprint 5: patterns (ListingCard → InquiryCard → Integration*) + recipes em Storybook
```

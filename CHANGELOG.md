# Changelog

## 0.2.0 — Design system vertical-agnóstico

### Breaking changes

- `src/components/product/` foi renomeado para `src/components/patterns/`.
- `VehicleCard` → `VeoListingCard` — nova API: `title`, `detailLines`, `price` como string opcional, `status` genérico (`active` \| `pending` \| `draft` \| `archived`), slots `#media`, `#meta`, `#badge`, `#footer`, `#actions`.
- `LeadCard` → `VeoInquiryCard` — prop `vehicle` removida; use `subtitle`. Canais fixos removidos; use `source` / `sourceLabel` / `sourceIcon` ou slot `#source`.
- `PortalCard` → `VeoIntegrationCard` — `slug` livre (`string`); `primaryStat` `{ value, label }` em vez de `activeListings`; textos de ação via `syncLabel` / `configureLabel`.
- `PortalStatusRow` → `VeoIntegrationStatusRow` — mesma linha de generalização; `primaryStat` opcional; eventos `sync` / `configure` passam `slug` opcional.
- `LeadTimeline` → `VeoActivityTimeline` — tipos `ActivityTimelineEvent`, `ActivityEventType`; autor opcional com prefixo configurável `authorPrefix`.
- `VeoVehicleForm` **removido** da API pública — substituído pela story `Recipes/SectionedForm` (composição com primitivos).

### Migração rápida

- Campos como ano, quilometragem, portais ou nomes de marketplaces devem ser expressos pelo app via `detailLines`, slots ou dados próprios.
- Importações: `@veo/ui` exporta `VeoListingCard`, `VeoInquiryCard`, `VeoIntegrationCard`, `VeoIntegrationStatusRow`, `VeoActivityTimeline`, `VeoThemeCard`.

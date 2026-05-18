export type ListingStatus = 'active' | 'pending' | 'draft' | 'archived'

export interface ListingCardMetaItem {
  label?: string
  value: string
  icon?: string
}

export interface ListingCardProps {
  id: string
  title: string
  image?: string
  imageAlt?: string
  /** When true, hides the media thumbnail area entirely. Status badge moves to the card body. */
  hideMedia?: boolean
  price?: string
  status?: ListingStatus
  statusLabel?: string
  /** Detail lines below the title (Storybook reserves `meta`). */
  detailLines?: ListingCardMetaItem[]
  selected?: boolean
  loading?: boolean
  editAriaLabel?: string
  deleteAriaLabel?: string
}

export interface ListingCardEmits {
  (e: 'click', id: string): void
  (e: 'edit', id: string): void
  (e: 'delete', id: string): void
}

export interface BreadcrumbItem {
  label: string
  to?: string | Record<string, unknown>
  href?: string
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  separator?: string
}

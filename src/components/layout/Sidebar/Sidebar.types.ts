export interface SidebarProps {
  collapsed?: boolean
}

export interface SidebarEmits {
  (e: 'update:collapsed', value: boolean): void
}

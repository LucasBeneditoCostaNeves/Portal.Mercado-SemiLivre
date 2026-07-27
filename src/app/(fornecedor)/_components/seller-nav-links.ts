import {
  BarChart3,
  ClipboardList,
  HelpCircle,
  LayoutDashboard,
  Package,
  Ticket,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type SellerNavLink = {
  href: string
  label: string
  icon: LucideIcon
}

export const SELLER_NAV_LINKS: SellerNavLink[] = [
  { href: '/fornecedor', label: 'Painel', icon: LayoutDashboard },
  { href: '/fornecedor/produtos', label: 'Produtos', icon: Package },
  { href: '/fornecedor/vendas', label: 'Vendas', icon: BarChart3 },
  { href: '/fornecedor/pedidos', label: 'Pedidos', icon: ClipboardList },
  { href: '/fornecedor/cupons', label: 'Cupons', icon: Ticket },
  { href: '/fornecedor/solicitacoes', label: 'Solicitações', icon: HelpCircle },
]

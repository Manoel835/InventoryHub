import {
  ArrowLeftRight,
  BarChart3,
  Box,
  Package,
  Settings,
  Tag,
  Truck,
  Users,
  Warehouse,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'

const mainNav = [
  { to: '/', label: 'Dashboard', icon: BarChart3, end: true },
  { to: '/products', label: 'Produtos', icon: Package },
  { to: '/categories', label: 'Categorias', icon: Tag },
  { to: '/inventory', label: 'Estoque', icon: Warehouse },
  { to: '/movements', label: 'Movimentações', icon: ArrowLeftRight },
  { to: '/suppliers', label: 'Fornecedores', icon: Truck },
  { to: '/reports', label: 'Relatórios', icon: BarChart3 },
]

const settingsNav = [
  { to: '/users', label: 'Usuários', icon: Users },
  { to: '/settings', label: 'Configurações', icon: Settings },
]

function NavSection({ title, items }: { title: string; items: typeof mainNav }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        {title}
      </span>
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary/15 text-primary'
                : 'text-slate-300 hover:bg-white/5 hover:text-white',
            )
          }
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </NavLink>
      ))}
    </div>
  )
}

export function Sidebar() {
  return (
    <aside className="hidden h-svh w-64 shrink-0 flex-col gap-6 overflow-y-auto bg-sidebar px-3 py-5 lg:flex">
      <div className="flex items-center gap-2 px-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Box className="h-5 w-5" />
        </span>
        <span className="text-lg font-semibold text-white">StockHub</span>
      </div>

      <nav className="flex flex-1 flex-col gap-6 overflow-y-auto">
        <NavSection title="Menu principal" items={mainNav} />
        <NavSection title="Configurações" items={settingsNav} />
      </nav>
    </aside>
  )
}

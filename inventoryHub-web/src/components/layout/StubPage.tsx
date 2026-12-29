import type { LucideIcon } from 'lucide-react'
import { Construction } from 'lucide-react'

interface StubPageProps {
  title: string
  description: string
  icon?: LucideIcon
}

export function StubPage({ title, description, icon: Icon = Construction }: StubPageProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card py-24 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-6 w-6" />
      </span>
      <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
      <p className="max-w-sm text-sm text-muted">{description}</p>
    </div>
  )
}

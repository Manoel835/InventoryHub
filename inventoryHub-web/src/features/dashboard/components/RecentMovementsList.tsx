import { ArrowDownLeft, ArrowUpRight, SlidersHorizontal } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { formatDateTime, formatNumber } from '@/utils/format'
import type { MovementResponseDTO } from '@/types/api'

const typeConfig = {
  ENTRADA: { label: 'Entrada', variant: 'success' as const, icon: ArrowDownLeft },
  SAIDA: { label: 'Saída', variant: 'destructive' as const, icon: ArrowUpRight },
  AJUSTE: { label: 'Ajuste', variant: 'warning' as const, icon: SlidersHorizontal },
}

export function RecentMovementsList({ movements }: { movements: MovementResponseDTO[] }) {
  if (movements.length === 0) {
    return <p className="py-8 text-center text-sm text-muted">Nenhuma movimentação registrada ainda.</p>
  }

  return (
    <ul className="flex flex-col divide-y divide-border">
      {movements.map((movement) => {
        const config = typeConfig[movement.type]
        return (
          <li key={movement.id} className="flex items-center justify-between gap-4 py-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                <config.icon className="h-4 w-4" />
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-slate-800">{movement.productName}</span>
                <span className="text-xs text-muted">
                  {movement.createdByName ?? 'Sistema'} · {formatDateTime(movement.createdAt)}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-700">{formatNumber(movement.quantity)} un.</span>
              <Badge variant={config.variant}>{config.label}</Badge>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

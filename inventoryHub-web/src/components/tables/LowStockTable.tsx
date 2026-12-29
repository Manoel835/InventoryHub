import { Badge } from '@/components/ui/badge'
import { formatNumber } from '@/utils/format'
import type { InventoryResponseDTO } from '@/types/api'

export function LowStockTable({ items }: { items: InventoryResponseDTO[] }) {
  if (items.length === 0) {
    return <p className="py-8 text-center text-sm text-muted">Nenhum produto com estoque baixo. 🎉</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border text-xs uppercase tracking-wide text-slate-400">
            <th className="py-2 font-medium">Produto</th>
            <th className="py-2 font-medium">Quantidade</th>
            <th className="py-2 font-medium">Mínimo</th>
            <th className="py-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-border last:border-0">
              <td className="py-2.5 font-medium text-slate-800">{item.productName}</td>
              <td className="py-2.5 text-slate-600">{formatNumber(item.quantity)}</td>
              <td className="py-2.5 text-slate-600">{formatNumber(item.minQuantity)}</td>
              <td className="py-2.5">
                {item.quantity === 0 ? (
                  <Badge variant="destructive">Sem estoque</Badge>
                ) : (
                  <Badge variant="warning">Estoque baixo</Badge>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

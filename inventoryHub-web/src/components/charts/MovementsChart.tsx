import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { MovementsSummaryDTO } from '@/types/api'

const COLORS: Record<string, string> = {
  Entradas: '#16A34A',
  Saídas: '#DC2626',
  Ajustes: '#F59E0B',
}

export function MovementsChart({ summary }: { summary: MovementsSummaryDTO }) {
  const data = [
    { label: 'Entradas', total: summary.totalsByType.ENTRADA ?? 0 },
    { label: 'Saídas', total: summary.totalsByType.SAIDA ?? 0 },
    { label: 'Ajustes', total: summary.totalsByType.AJUSTE ?? 0 },
  ]

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} barSize={56}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748B', fontSize: 12 }} allowDecimals={false} />
        <Tooltip
          cursor={{ fill: '#F8FAFC' }}
          contentStyle={{ borderRadius: 8, borderColor: '#E2E8F0', fontSize: 13 }}
        />
        <Bar dataKey="total" radius={[6, 6, 0, 0]} isAnimationActive={false}>
          {data.map((entry) => (
            <Cell key={entry.label} fill={COLORS[entry.label]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

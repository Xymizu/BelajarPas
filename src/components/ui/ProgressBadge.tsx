interface ProgressBadgeProps {
  current: number
  total: number
}

export function ProgressBadge({ current, total }: ProgressBadgeProps) {
  return (
    <div className="flex items-baseline gap-1.5 rounded-full bg-green-light px-4 py-1 text-ink">
      <span className="text-[26px] font-bold leading-none">{current}</span>
      <span className="text-sm font-medium">dari {total}</span>
    </div>
  )
}

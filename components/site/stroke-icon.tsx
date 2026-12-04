type StrokeIconProps = {
  d: string
  className?: string
}

export function StrokeIcon({ d, className }: StrokeIconProps) {
  return (
    <svg aria-hidden="true" focusable="false" className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
    </svg>
  )
}

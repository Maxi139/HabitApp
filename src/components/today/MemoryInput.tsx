import { ClayTextarea } from '@/components/ui/ClayTextarea'

type Props = {
  value: string
  onChange: (v: string) => void
  disabled?: boolean
}

export function MemoryInput({ value, onChange, disabled }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-display text-lg text-clay-ink dark:text-clay-dark-ink">
        Beste Erinnerung des Tages ✨
      </label>
      <ClayTextarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Was wirst du von heute in Erinnerung behalten?"
        rows={4}
        disabled={disabled}
        className={disabled ? 'opacity-70 cursor-default' : ''}
        maxLength={500}
      />
      <span className="text-xs text-clay-ink/40 dark:text-clay-dark-ink/40 text-right">
        {value.length}/500
      </span>
    </div>
  )
}

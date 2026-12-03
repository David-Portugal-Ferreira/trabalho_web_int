import type { ChangeEvent } from 'react'

export interface ContactFieldConfig {
  name: string
  label: string
  type: 'text' | 'email' | 'textarea'
  rows?: number
  required?: boolean
}

interface FormFieldProps extends ContactFieldConfig {
  value: string
  onChange: (name: string, value: string) => void
}

const INPUT_CLASS = 'rounded-xl bg-white p-3.5 text-base text-ink'

export default function FormField({
  name,
  label,
  type,
  rows = 4,
  required,
  value,
  onChange,
}: FormFieldProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(name, e.target.value)
  }

  return (
    <label className="flex flex-col gap-2 text-sm">
      {label}
      {type === 'textarea' ? (
        <textarea
          name={name}
          rows={rows}
          required={required}
          value={value}
          onChange={handleChange}
          className={INPUT_CLASS}
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          value={value}
          onChange={handleChange}
          className={INPUT_CLASS}
        />
      )}
    </label>
  )
}

import { Fragment, useState, type FormEvent } from 'react'
import SectionHeading from './SectionHeading'
import FormField, { type ContactFieldConfig } from './FormField'

interface ContactSectionProps {
  id?: string
  title: string
  details: string[]
  fields: ContactFieldConfig[]
  submitLabel: string
  onSubmit?: (values: Record<string, string>) => void
}

function buildInitialValues(fields: ContactFieldConfig[]) {
  return Object.fromEntries(fields.map(f => [f.name, '']))
}

export default function ContactSection({
  id = 'contactos',
  title,
  details,
  fields,
  submitLabel,
  onSubmit,
}: ContactSectionProps) {
  const [values, setValues] = useState<Record<string, string>>(() => buildInitialValues(fields))

  const handleFieldChange = (name: string, value: string) => {
    setValues(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSubmit?.(values)
  }

  return (
    <section
      id={id}
      className="flex flex-wrap gap-16 bg-navy-800 px-[6vw] py-28 text-white"
    >
      <div className="flex flex-1 basis-80 flex-col gap-5">
        <SectionHeading>{title}</SectionHeading>
        <div className="leading-8 opacity-90">
          {details.map((line, index) => (
            <Fragment key={line}>
              {index > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </div>
      </div>
      <form className="flex flex-1 basis-96 flex-col gap-4" onSubmit={handleSubmit}>
        {fields.map(field => (
          <FormField
            key={field.name}
            {...field}
            value={values[field.name] ?? ''}
            onChange={handleFieldChange}
          />
        ))}
        <button className="min-h-12 self-start rounded-full bg-gold px-8 font-semibold text-navy-800">
          {submitLabel}
        </button>
      </form>
    </section>
  )
}

"use client"

import { Field, FieldLabel } from "@/components/shadcn/ui/field"
import { Input } from "@/components/shadcn/ui/input"

interface Props extends React.ComponentProps<"input"> {
  name: string
  label?: string
}

export const InputField = ({ name, label, ...props }: Props) => {
  return (
    <Field>
      {label ? <FieldLabel htmlFor={name}>{label}</FieldLabel> : null}
      <div className="relative">
        <Input
          id={name}
          autoComplete={`new-${name}`}
          {...props}
        />
      </div>
    </Field>
  )
}

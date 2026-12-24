"use client"

import { useState } from "react"
import { IconEyeKey } from "@tabler/icons-react"
import { Field, FieldLabel } from "@/components/shadcn/ui/field"
import { Input } from "@/components/shadcn/ui/input"

interface Props extends React.ComponentProps<"input"> {
  name: string
  label?: string
  rightLabel?: React.ReactNode
}

export const PasswordField = ({ name, label, rightLabel, ...props }: Props) => {
  const [show, setShow] = useState(false)

  return (
    <Field>
      {label ? (
        <div className="flex items-center">
          <FieldLabel htmlFor={name}>{label}</FieldLabel>
          {rightLabel}
        </div>
      ) : null}
      <div className="relative">
        <Input
          id={name}
          type={show ? "text" : "password"}
          autoComplete={`new-${name}`}
          {...props}
        />
        <i
          onClick={() => setShow((p) => !p)}
          title={show ? "Hide" : "Show"}
          className="absolute top-2 right-4 cursor-pointer"
        >
          <IconEyeKey size={20} className="text-muted-foreground" />
        </i>
      </div>
    </Field>
  )
}

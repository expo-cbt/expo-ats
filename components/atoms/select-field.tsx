"use client"

import { Field, FieldLabel } from "@/components/shadcn/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shadcn/ui/select"

interface Props extends React.ComponentProps<"select"> {
  name: string
  label?: string
  placeholder?: string
  onChangeText?: (value: string, label?: string) => void
  data?: { label: string; value: string }[]
}

export const SelectField = ({
  name,
  label,
  placeholder = "Choose one",
  onChangeText = () => undefined,
  data = [],
  ...props
}: Props) => {
  const handleChange = (value: string | null) => {
    const option = data.find((item) => item.value === value)
    onChangeText(value ?? "", option?.label ?? "")
  }

  return (
    <Field>
      {label ? <FieldLabel htmlFor={name}>{label}</FieldLabel> : null}
      <div className="relative">
        <Select
          items={data}
          id={name}
          value={String(props.value)}
          defaultValue={String(props.defaultValue)}
          onValueChange={handleChange}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {[{ label: placeholder, value: null }, ...data].map(
                ({ label, value }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                )
              )}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </Field>
  )
}

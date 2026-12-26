import { z } from "zod"

export interface FormSchema {
  username: string
  password: string
}

export const mockValues: FormSchema = {
  username: "UNIBEN/2026/ILS8OW",
  password: "UNIBEN/2026/ILS8OW",
}

export const initValues: FormSchema = {
  username: "",
  password: "",
}

export const validateFormData = (formData: FormSchema) => {
  const pattern = /^UNIBEN\/(\d{4})\/[A-Z0-9]{1,6}$/i
  const schema = z
    .string()
    .trim()
    .regex(pattern)
    .refine((value) => {
      const year = Number(value.split("/")[1])
      return year >= 1970 && year <= new Date().getFullYear()
    })

  const result = schema.safeParse(formData.username)

  return (
    result.success &&
    formData.username.toLocaleUpperCase() ==
      formData.password.toLocaleUpperCase()
  )
}

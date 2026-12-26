import { z } from "zod"

export const mockValues = {
  username: "UNIBEN/2026/ILS8OW",
  password: "UNIBEN/2026/ILS8OW",
}

export const initValues = {
  username: "",
  password: "",
}

export const validateFormData = (username: string) => {
  const pattern = /^UNIBEN\/(\d{4})\/[A-Z0-9]{1,6}$/i
  const schema = z
    .string()
    .trim()
    .regex(pattern)
    .refine((value) => {
      const year = Number(value.split("/")[1])
      return year >= 1970 && year <= new Date().getFullYear()
    })
  return schema.safeParse(username)
}
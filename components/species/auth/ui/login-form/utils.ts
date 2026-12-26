import { z } from "zod"

const mockValues = {
  username: "UNIBEN/2026/ILS8OW",
  password: "UNIBEN/2026/ILS8OW",
}

const initValues = {
  username: "",
  password: "",
}

const validate = (username: string) => {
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

export const loginFormUtil = {
  mockValues,
  initValues,
  validate,
}

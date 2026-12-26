import { z } from "zod"

export const mockValues = {
  email: "etugbeh@outlook.com",
}

export const initValues = {
  email: "",
}

export const validateFormData = (email: string) => {
  const schema = z.email()
  return schema.safeParse(email)
}

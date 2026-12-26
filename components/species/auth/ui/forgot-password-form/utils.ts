import { z } from "zod"

export interface FormSchema {
  email: string
}

export const mockValues = {
  email: "etugbeh@outlook.com",
}

export const initValues = {
  email: "",
}

export const validateFormData = (formData: FormSchema) => {
  const schema = z.email()
  const result = schema.safeParse(formData.email)
  return result.success
}

export interface FormSchema {
  staffType: string
  level: string
  step: string
}

export const mockValues: FormSchema = {
  staffType: "4",
  level: "7",
  step: "2",
}

export const initValues: FormSchema = {
  staffType: "",
  level: "",
  step: "",
}

export const validateFormData = (formData: FormSchema) => {
  const result =
    /^([1-4])$/.test(formData.staffType) &&
    /^([1-9]|1[0-5])$/.test(formData.level) &&
    /^([1-9]|1[0-5])$/.test(formData.step)

  return result
}

export const salaryBaseMatrix = []
export const salaryAllowanceMatrix = []
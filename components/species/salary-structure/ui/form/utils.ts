export interface FormSchema {
  staffType: string
  staffTypeText?: string
  grade: string
  step: string
}

export const mockValues: FormSchema = {
  staffType: "4",
  staffTypeText: "Senior Non-academic",
  grade: "7",
  step: "2",
}

export const initValues: FormSchema = {
  staffType: "",
  grade: "",
  step: "",
}

export const validateFormData = (formData: FormSchema) => {
  const result =
    /^([1-4])$/.test(formData.staffType) &&
    /^([1-9]|1[0-5])$/.test(formData.grade) &&
    /^([1-9]|1[0-5])$/.test(formData.step)

  return result
}

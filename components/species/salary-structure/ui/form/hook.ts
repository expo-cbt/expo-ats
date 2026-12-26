import { SubmitEvent, useState } from "react"
import { sleep } from "@/utils"
import { MOCK } from "@/constants/MOCK"
//
import { FormSchema, initValues, mockValues, validateFormData } from "./utils"

const defaultValues = MOCK.salaryStructure.formData ? mockValues : initValues

export function useLoginForm() {
  const [formData, setFormData] = useState<FormSchema>(defaultValues)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const mutateFormData = (args: Partial<FormSchema>) => {
    setFormData((p) => ({ ...p, ...args }))
  }

  const handleSubmit = async (ev: SubmitEvent<HTMLFormElement>) => {
    ev.preventDefault()
    setError("")
    setLoading(true)
    await sleep(2)

    const valid = validateFormData(formData)

    if (!valid) {
      setError("Invalid input details, please try again.")
      setLoading(false)
      return
    }

    setFormData(initValues)
    setLoading(false)
  }

  return { formData, loading, error, setError, mutateFormData, handleSubmit }
}

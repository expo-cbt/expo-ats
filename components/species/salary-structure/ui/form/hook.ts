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
  const [showTable, setShowTable] = useState(false)

  const mutateFormData = (args: Partial<FormSchema>) => {
    setFormData((p) => ({ ...p, ...args }))
  }

  const handleReset = () => {
    setFormData(initValues)
    setLoading(false)
    setError("")
    setShowTable(false)
  }

  const handleSubmit = async (ev: SubmitEvent<HTMLFormElement>) => {
    ev.preventDefault()
    setLoading(true)
    setError("")
    await sleep(2)

    const valid = validateFormData(formData)

    if (!valid) {
      setLoading(false)
      setError("Invalid input details, please try again.")
      return
    }

    setShowTable(true)
  }

  return {
    formData,
    loading,
    error,
    setError,
    showTable,
    mutateFormData,
    handleReset,
    handleSubmit,
  }
}

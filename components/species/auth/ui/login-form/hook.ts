import { SubmitEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { sleep } from "@/utils"
import { PATH } from "@/constants/PATH"
import { MOCK } from "@/constants/MOCK"
//
import { FormSchema, initValues, mockValues, validateFormData } from "./utils"

const defaultValues = MOCK.auth.formData ? mockValues : initValues

export function useLoginForm() {
  const router = useRouter()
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
      setError("Invalid log in details, please try again.")
      setLoading(false)
      return
    }

    setFormData(initValues)
    router.push(PATH.salaryStructure)
    setLoading(false)
  }

  return { formData, loading, error, setError, mutateFormData, handleSubmit }
}

import { SubmitEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { sleep } from "@/utils"
import { PATH } from "@/constants/PATH"
import { MOCK } from "@/constants/MOCK"
//
import { mockValues, initValues, validateFormData } from "./utils"

const defaultValues = MOCK.auth.formData ? mockValues : initValues

export function useForgotPasswordForm() {
  const router = useRouter()
  const [formData, setFormData] = useState(defaultValues)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const mutateFormData = (args: Partial<typeof formData>) => {
    setFormData((p) => ({ ...p, ...args }))
  }

  const handleSubmit = async (ev: SubmitEvent<HTMLFormElement>) => {
    ev.preventDefault()
    setLoading(true)
    await sleep(2)

    const val = validateFormData(formData.email)

    if (!val.success) {
      setError("Invalid email, please try again.")
      setLoading(false)
      return
    }

    setFormData(initValues)
    router.push(PATH.login)
    setLoading(false)
  }

  return { formData, loading, error, setError, mutateFormData, handleSubmit }
}

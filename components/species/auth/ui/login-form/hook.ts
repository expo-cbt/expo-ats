import { SubmitEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { sleep } from "@/utils"
import { PATH } from "@/constants/PATH"
import { MOCK } from "@/constants/MOCK"
//
import { initValues, mockValues, validateFormData } from "./utils"

const defaultValues = MOCK.auth.formData ? mockValues : initValues

export function useLoginForm() {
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

    const val = validateFormData(formData.username)

    if (
      !val.success ||
      formData.username.toLocaleUpperCase() !==
        formData.password.toLocaleUpperCase()
    ) {
      setError("Invalid log in details, please try again.")
      setLoading(false)
      return
    }

    setFormData(initValues)
    router.replace(PATH.login)
    setLoading(false)
  }

  return { formData, loading, error, setError, mutateFormData, handleSubmit }
}

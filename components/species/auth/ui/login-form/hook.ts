import { SubmitEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { sleep } from "@/utils"
import { PATH } from "@/constants/PATH"
import { MOCK } from "@/constants/MOCK"
//
import { loginFormUtil } from "./utils"

const defaultValues = MOCK.auth.formData
  ? loginFormUtil.mockValues
  : loginFormUtil.initValues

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
    await sleep(1)

    const val = loginFormUtil.validate(formData.username)

    if (!val.success || formData.username !== formData.password) {
      setError("Invalid log in details, please try again.")
      setLoading(false)
      return
    }

    setFormData(loginFormUtil.initValues)
    router.replace(PATH.login)
    setLoading(false)
  }

  return { formData, loading, error, setError, mutateFormData, handleSubmit }
}

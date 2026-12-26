"use client"

import Link from "next/link"
import { FormHeader } from "../form-header"
import { Field, FieldGroup } from "@/components/shadcn/ui/field"
import { InputField } from "@/components/atoms/input-field"
import { Button } from "@/components/shadcn/ui/button"
import { SpinnerAlt } from "@/components/shadcn/ui/spinner"
import { PATH } from "@/constants/PATH"
//
import { useForgotPasswordForm } from "./hook"

export function ForgotPasswordForm() {
  const { formData, loading, error, setError, mutateFormData, handleSubmit } =
    useForgotPasswordForm()

  return (
    <form className="px-5 py-20 sm:px-10" onSubmit={handleSubmit}>
      <FieldGroup>
        <FormHeader
          h1="Forgot password"
          p="Password reset link will be sent to your email"
          error={error}
          setError={setError}
        />
        <InputField
          name="email"
          type="email"
          label="Email"
          placeholder="person@uniben.edu"
          value={formData.email}
          onChange={(ev) => mutateFormData({ email: ev.target.value })}
          required
        />
        <Field>
          <Button type="submit">
            {loading && <SpinnerAlt />}
            Send Email
          </Button>
        </Field>
        <Link href={PATH.login} className="app-link mx-auto">
          Back to log in
        </Link>
      </FieldGroup>
    </form>
  )
}

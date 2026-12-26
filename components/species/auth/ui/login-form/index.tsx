"use client"

import Link from "next/link"
import { FormHeader } from "../form-header"
import { Field, FieldGroup } from "@/components/shadcn/ui/field"
import { InputField } from "@/components/atoms/input-field"
import { PasswordField } from "@/components/atoms/password-field"
import { Button } from "@/components/shadcn/ui/button"
import { SpinnerAlt } from "@/components/shadcn/ui/spinner"
import { PATH } from "@/constants/PATH"
//
import { useLoginForm } from "./hook"

export function LoginForm() {
  const { formData, loading, error, setError, mutateFormData, handleSubmit } =
    useLoginForm()

  return (
    <form className="px-5 py-20 sm:px-10" onSubmit={handleSubmit}>
      <FieldGroup>
        <FormHeader
          h1="Welcome back"
          p="Sign in to continue your application process"
          error={error}
          setError={setError}
        />
        <InputField
          name="username"
          type="search"
          label="Username"
          placeholder="UNIBEN/2026/ILS8OW"
          value={formData.username}
          onChange={(ev) => mutateFormData({ username: ev.target.value })}
          required
        />
        <PasswordField
          name="password"
          label="Password"
          placeholder="**** ****"
          value={formData.password}
          onChange={(ev) => mutateFormData({ password: ev.target.value })}
          required
          rightLabel={
            <Link
              href={PATH.forgotPassword}
              className="ml-auto text-sm text-primary underline-offset-2 hover:underline"
            >
              Forgot password?
            </Link>
          }
        />
        <Field>
          <Button type="submit">
            {loading && <SpinnerAlt />}
            Sign in
          </Button>
        </Field>
      </FieldGroup>
    </form>
  )
}

"use client"

import Link from "next/link"
import { XIcon } from "lucide-react"
import { SpinnerAlt } from "@/components/shadcn/ui/spinner"
import { Field, FieldGroup } from "@/components/shadcn/ui/field"
import { Button } from "@/components/shadcn/ui/button"
import { InputField } from "@/components/atoms/input-field"
import { PasswordField } from "@/components/atoms/password-field"
// 
import { useLoginForm } from "./hook"

export function LoginForm() {
  const { formData, loading, error, setError, mutateFormData, handleSubmit } =
    useLoginForm()

  return (
    <form className="px-5 py-20 sm:px-10" onSubmit={handleSubmit}>
      <FieldGroup>
        <div className="flex-col gap-2">
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="text-balance_ text-muted-foreground">
            Sign in to continue your application process
          </p>
          {error ? (
            <p className="flex-cb rounded bg-destructive/5 px-4 py-2 text-sm text-destructive">
              {error}
              <i
                onClick={() => setError("")}
                className="cursor-pointer"
                title="Close"
              >
                <XIcon size={14} />
              </i>
            </p>
          ) : null}
        </div>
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
              href="#"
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

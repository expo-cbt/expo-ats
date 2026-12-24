import Link from "next/link"
import { Field, FieldGroup } from "@/components/shadcn/ui/field"
import { Button } from "@/components/shadcn/ui/button"
import { InputField } from "@/components/atoms/input-field"
import { PasswordField } from "@/components/atoms/password-field"

export function LoginForm() {
  return (
    <form className="px-5 py-20 sm:px-10">
      <FieldGroup>
        <div className="flex-col gap-2">
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="text-balance_ text-muted-foreground">
            Sign in to continue your application process
          </p>
        </div>
        <InputField
          name="username"
          type="search"
          label="Username"
          placeholder="UNIBEN/2026/ILS8OW"
          required
        />
        <PasswordField
          name="password"
          label="Password"
          placeholder="**** ****"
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
          <Button type="submit">Sign in</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}

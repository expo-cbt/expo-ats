import Link from "next/link"
import { IconEyeKey } from "@tabler/icons-react"
import { Field, FieldGroup, FieldLabel } from "@/components/shadcn/ui/field"
import { Input } from "@/components/shadcn/ui/input"
import { Button } from "@/components/shadcn/ui/button"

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
        <Field>
          <FieldLabel htmlFor="username">Username</FieldLabel>
          <Input
            id="username"
            type="search"
            placeholder="UNIBEN/2026/ILS8OW"
            required
          />
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Link
              href="#"
              className="ml-auto text-sm text-primary underline-offset-2 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="password"
              type="password"
              placeholder="**** ****"
              required
            />
            <i className="absolute top-2.5 right-4">
              <IconEyeKey size={20} className="text-muted-foreground"/>
            </i>
          </div>
        </Field>
        <Field>
          <Button type="submit">Sign in</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}

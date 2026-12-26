import { AuthContainer } from "@/components/species/auth/ui/auth-container"
import { LoginForm } from "@/components/species/auth/ui/login-form"

export default function HomePage() {
  return (
    <AuthContainer>
      <LoginForm />
    </AuthContainer>
  )
}

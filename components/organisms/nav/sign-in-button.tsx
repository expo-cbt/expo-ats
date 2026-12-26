"use client"

import { useRouter } from "next/navigation"
import { LogInIcon } from "lucide-react"
import { Button } from "../../shadcn/ui/button"
import { PATH } from "@/constants/PATH"

export const SignInButton = () => {
  const router = useRouter()

  return (
    <div className="flex-cx gap-4">
      <Button
        variant="outline"
        onClick={() => router.push(PATH.login)}
        className="border-primary px-4 text-primary hover:bg-primary/10"
      >
        <LogInIcon size={20} className="text-accent_" />
        Sign in
      </Button>
    </div>
  )
}

import { type Metadata } from "next"

import { Card, CardContent } from "@/components/shadcn/ui/card"
import { LoginForm } from "@/components/species/auth/ui/login-form"
import { PATH } from "@/constants/PATH"

export const metadata: Metadata = {
  title: "Salary Structure",
  alternates: { canonical: PATH.salaryStructure },
}

export default function SalaryStructurePage() {
  return (
    <main className="flex-col-cc min-h-[512px] flex-1 sm:min-h-[85vh] sm:bg-muted">
      <div className="w-full max-w-sm md:max-w-4xl">
        <Card className="overflow-hidden p-0">
          <CardContent className="grid p-0 sm:grid-cols-2">
            <LoginForm />
            <div className="relative hidden bg-muted md:block">
              <img
                src="/cover.jpg"
                alt=""
                className="absolute inset-0 size-full object-cover object-[-60px_center]"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

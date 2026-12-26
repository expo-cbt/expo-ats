import { type Metadata } from "next"

import { Card, CardContent } from "@/components/shadcn/ui/card"
import { SalaryStructureForm } from "@/components/species/salary-structure/ui/form"
import { PATH } from "@/constants/PATH"

export const metadata: Metadata = {
  title: "Salary Structure",
  alternates: { canonical: PATH.salaryStructure },
}

export default function SalaryStructurePage() {
  return (
    <main className="flex-col-cc min-h-[512px] flex-1 sm:min-h-[85vh] sm:bg-muted">
      <div className="w-full max-w-sm sm:max-w-2xl">
        <Card className="overflow-hidden p-0">
          <CardContent className="p-0">
            <SalaryStructureForm />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

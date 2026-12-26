import { XIcon } from "lucide-react"
import { Field, FieldGroup } from "@/components/shadcn/ui/field"
import { Button } from "@/components/shadcn/ui/button"
import { moneyFormat } from "@/utils"
import { FormSchema } from "./form/utils"
import { NA, NAIRA } from "@/constants"
import { CONTISS_II_2024 } from "@/constants/CONTISS_II_2024"
import { CONTTA_2026 } from "@/constants/CONTTA_2026"

interface Props {
  data: FormSchema
  onClose: () => void
}

export const SalaryStructureTable = ({ data, onClose }: Props) => {
  const gradeIndex = Number(data.grade) - 1
  const stepIndex = Number(data.step) - 1

  const salaries = CONTISS_II_2024[gradeIndex] || []
  const salary = salaries[stepIndex] || 0

  const allowances = CONTTA_2026[gradeIndex] || []
  const allowance = allowances[stepIndex] || 0

  return (
    <FieldGroup className="mt-4">
      <div className="overflow-hidden rounded-lg border border-primary bg-primary/5 px-0 py-6 relative">
        <i onClick={onClose} className="cursor-pointer text-destructive absolute right-4 top-4 " title="Close">
          <XIcon size={14} />
        </i>
        <table className="w-full">
          <tbody className="[&>tr>td]:border-b [&>tr>td]:px-4 [&>tr>td]:py-1.5 [&>tr>th]:px-2 [&>tr>th]:text-right [&>tr>th]:whitespace-nowrap">
            <tr>
              <th>Staff Type</th>
              <td colSpan={2}>{data.staffTypeText || NA}</td>
            </tr>
            <tr>
              <th>Grade</th>
              <td colSpan={2}>{data.grade || NA}</td>
            </tr>
            <tr>
              <th>Step</th>
              <td colSpan={2}>{data.step || NA}</td>
            </tr>
            <tr className="font-semibold whitespace-nowrap">
              <td></td>
              <td>{NAIRA} per Annum</td>
              <td>{NAIRA} per Month</td>
            </tr>
            <tr>
              <th>Base Salary</th>
              <td>{moneyFormat(salary)}</td>
              <td>{moneyFormat(salary / 12, 2)}</td>
            </tr>
            <tr>
              <th>Allowances</th>
              <td>{moneyFormat(allowance)}</td>
              <td>{moneyFormat(allowance / 12, 2)}</td>
            </tr>
            <tr>
              <th>Gross Salary</th>
              <td>{moneyFormat(salary + allowance)}</td>
              <td>{moneyFormat((salary + allowance) / 12, 2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Field>
        <Button onClick={onClose}>Cancel</Button>
      </Field>
    </FieldGroup>
  )
}

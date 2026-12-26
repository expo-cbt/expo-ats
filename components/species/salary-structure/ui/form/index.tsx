"use client"

import { FormHeader } from "@/components/species/auth/ui/form-header"
import { Field, FieldGroup } from "@/components/shadcn/ui/field"
import { InputField } from "@/components/atoms/input-field"
import { SelectField } from "@/components/atoms/select-field"
import { Button } from "@/components/shadcn/ui/button"
import { SpinnerAlt } from "@/components/shadcn/ui/spinner"
//
import { useLoginForm } from "./hook"
import { SalaryStructureTable } from "../table"

export function SalaryStructureForm() {
  const {
    formData,
    loading,
    error,
    setError,
    showTable,
    mutateFormData,
    handleReset,
    handleSubmit,
  } = useLoginForm()

  return (
    <form className="px-5 py-20 sm:px-10" onSubmit={handleSubmit}>
      <FormHeader
        h1="Salary Structure"
        p="Calculate your <b>Salary</b> + <b>Allowances</b> based on CONUASS/CONTISS Grade and Step"
        error={error}
        setError={setError}
      />

      {showTable ? (
        <SalaryStructureTable data={formData} onClose={handleReset} />
      ) : (
        <FieldGroup className="mt-4">
          <SelectField
            name="staffType"
            label="Staff Type"
            value={formData.staffType}
            onChangeText={(staffType, staffTypeText) =>
              mutateFormData({ staffType, staffTypeText })
            }
            data={[
              { label: "Junior", value: "1" },
              { label: "Academic", value: "2" },
              { label: "Non-academic", value: "3" },
              { label: "Senior Non-academic", value: "4" },
            ]}
            required
          />
          <InputField
            name="grade"
            type="number"
            label="Grade (*CONUASS/CONTISS)"
            value={formData.grade}
            onChange={(ev) => mutateFormData({ grade: ev.target.value })}
            min={1}
            max={15}
            required
          />
          <InputField
            name="step"
            type="number"
            label="Step"
            value={formData.step}
            onChange={(ev) => mutateFormData({ step: ev.target.value })}
            min={1}
            max={15}
            required
          />
          <Field>
            <Button type="submit">
              {loading && <SpinnerAlt />}
              Calculate
            </Button>
          </Field>
        </FieldGroup>
      )}
    </form>
  )
}

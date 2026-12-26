import { Dispatch, SetStateAction } from "react"
import { XIcon } from "lucide-react"

interface Props {
  h1?: string
  p?: string
  error?: string
  setError?: Dispatch<SetStateAction<string>>
}

export const FormHeader = ({ h1, p, error, setError }: Props) => {
  return (
    <div className="flex-col gap-2">
      {h1 ? <h1 className="text-2xl font-bold">{h1}</h1> : null}
      {p ? (
        <p
          className="text-balance_ text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: p }}
        />
      ) : null}
      {error ? (
        <p className="flex-cb mt-2 rounded bg-destructive/5 px-4 py-2 text-sm text-destructive">
          {error}
          <i
            onClick={() => setError?.("")}
            className="cursor-pointer"
            title="Close"
          >
            <XIcon size={14} />
          </i>
        </p>
      ) : null}
    </div>
  )
}

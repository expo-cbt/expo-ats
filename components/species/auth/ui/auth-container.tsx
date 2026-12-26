import { PropsWithChildren } from "react"
import { Card, CardContent } from "@/components/shadcn/ui/card"

export const AuthContainer = ({ children }: PropsWithChildren) => {
  return (
    <main className="flex-col-cc min-h-[512px] flex-1 sm:min-h-[85vh] sm:bg-muted">
      <div className="w-full max-w-sm md:max-w-4xl">
        <Card className="overflow-hidden p-0">
          <CardContent className="grid p-0 sm:grid-cols-2 min-h-[480px]">
            {children}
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
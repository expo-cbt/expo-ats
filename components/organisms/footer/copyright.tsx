import { IconHeartFilled } from "@tabler/icons-react"
import { APP } from "@/constants/APP"

export const Copyright = () => {
  return (
    <div className="mt-8 flex flex-col gap-4 border-t border-muted-foreground px-2 py-4 sm:flex-row sm:items-center sm:justify-between">
      <address className="debug_ sm:text-center">
        Copyright &copy; 2026 {APP.tenant.name}, P.M.B. 1154
      </address>
      <div className="flex-cx gap-2">
        <IconHeartFilled size={16} className="text-app-pink" />
        CRPU/ICTU &bull; Build {process.env.NEXT_PUBLIC_BUILD}
      </div>
    </div>
  )
}

import { ArrowUpRightIcon } from "lucide-react"
import { Logo } from "../logo"
import { Drawer } from "./drawer"
import { APP } from "@/constants/APP"

export const Header = () => {
  return (
    <div>
      <header className="flex-cx min-h-[60px] bg-primary py-2 text-primary-foreground">
        <div className="flex-cb app-container">
          <Logo />
          <div className="mq-sm-show">
            <a
              href={APP.tenant.website}
              target="_blank"
              className="flex-cx gap-1 underline-offset-4 hover:underline"
            >
              University website
              <ArrowUpRightIcon size={20} className="text-app-yellow" />
            </a>
          </div>
          <Drawer />
        </div>
      </header>
    </div>
  )
}

import { Disclaimer } from "./disclaimer"
import { LinkList } from "./link-list"
import { Copyright } from "./copyright"
import { MENU_FOOTER } from "@/constants/MENU"

export const Footer = () => {
  return (
    <footer className="bg-foreground pt-16 pb-4 text-sm leading-[24px] text-chart-1">
      <div className="app-container-lg _[&>div]:border">
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-0">
          <Disclaimer />
          <LinkList heading="Resources" data={MENU_FOOTER.primary}  />
          <LinkList heading="Developers" data={MENU_FOOTER.secondary} />
        </div>
        <Copyright />
      </div>
    </footer>
  )
}

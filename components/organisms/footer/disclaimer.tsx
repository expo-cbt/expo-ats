import { Logo } from "@/components/logo"
import { APP } from "@/constants/APP"

export const Disclaimer = () => {
  return (
    <section className="space-y-4">
      <Logo />
      <p className="mt-6">{APP.description}</p>
      <p>
        For enquiries:{" "}
        <a href={`mailto:${APP.tenant.email}`} className="text-app-pink">
          {APP.tenant.email}
        </a>
      </p>
    </section>
  )
}

import Link from "next/link"
import { cn } from "cn"
import { Copyright } from "./copyright"
import { Disclaimer } from "./disclaimer"

const data = {
  primary: [
    "Privacy Policy",
    "Data Privacy",
    "Compliance",
    "Ask Efosa&trade;",
    "API Docs",
    "Resources",
    "Submit Ticket",
    "Report Fraud",
    "Knowledgebase",
    "Vacancies",
    "Doc Verification",
    "Track Status",
    "Calendar",
    "Directions",
    "Credentials",
  ],
  secondary: [],
}

export const Footer = () => {
  return (
    <footer className="bg-foreground pt-16 pb-4 text-sm leading-[24px] text-chart-1">
      <div className="app-container _[&>div]:border">
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-0">
          <Disclaimer />
          <section className="sm:mx-auto">
            <strong className="text-white">Recruitment</strong>
            <ol className="mt-4 flex-col gap-3.5">
              {["Sign in", "Reset password", "Submit ticket"].map((v, i) => (
                <li key={v}>
                  <Link
                    href={`#${v.toLowerCase().replaceAll(" ", "-")}`}
                    className={cn("", i < 1 && "")}
                  >
                    {v}
                  </Link>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <strong className="text-white">Account</strong>
            <ol className="mt-4 flex-col gap-3.5">
              {["Register", "Log in", "Forgot password"].map((v, i) => (
                <li key={v}>
                  <a
                    href={`#${v.toLowerCase().replaceAll(" ", "-")}`}
                    className={cn("", i < 1 && "")}
                  >
                    {v}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <Copyright />
      </div>
    </footer>
  )
}

import Link from "next/link"
import { Button } from "../shadcn/ui/button"

const links = ["Home", "Vacancies", "How to Apply", "FAQs", "API Docs"]

export const Nav = () => {
  return (
    <div className="hidden sm:block">
      <nav className="flex-cx border">
        <div className="flex-cb app-container">
          <ul className="flex-cx text-sm_">
            {links.map((v, i) => (
              <li key={v}>
                <Link
                  href={`#${v.toLowerCase().replaceAll(" ", "-")}`}
                  className="_uppercase block px-4 py-4 font-medium hover:bg-primary/10 hover:text-primary"
                >
                  {v}
                </Link>
              </li>
            ))}
          </ul>

          <Button
            className="border-primary px-4 text-primary hover:bg-primary/10"
            variant="outline"
          >
            Sign in
          </Button>
        </div>
      </nav>
    </div>
  )
}

import Link from "next/link"
import { LogInIcon } from "lucide-react"
import { Button } from "../shadcn/ui/button"
import { MENU } from "@/constants/MENU"

export const Nav = () => {
  return (
    <div className="hidden sm:block">
      <nav className="flex-cx border">
        <div className="flex-cb app-container">
          <ul className="flex-cx text-sm font-semibold">
            {MENU.primary.map(({ label }, i) => (
              <li key={i}>
                <Link
                  href={`#${label.toLowerCase().replaceAll(" ", "-")}`}
                  className="block px-4 py-4 hover:bg-primary/5 hover:text-primary border-b-2 border-transparent hover:border-primary"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex-cx gap-4">
            <Button
              className="border-primary px-4 text-primary hover:bg-primary/10"
              variant="outline"
            >
              <LogInIcon size={20} className="text-accent_" />
              Sign in
            </Button>
          </div>
        </div>
      </nav>
    </div>
  )
}

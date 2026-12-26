import Link from "next/link"
import { SignInButton } from "./sign-in-button"
import { MENU } from "@/constants/MENU"

export const Nav = () => {
  return (
    <div className="hidden sm:block">
      <nav className="flex-cx border">
        <div className="flex-cb app-container">
          <ul className="flex-cx text-sm font-semibold">
            {MENU.primary.map(({ label, path }, i) => (
              <li key={i}>
                <Link
                  href={path}
                  className="block border-b-2 border-transparent px-4 py-4 hover:border-primary hover:bg-primary/5 hover:text-primary"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <SignInButton />
        </div>
      </nav>
    </div>
  )
}

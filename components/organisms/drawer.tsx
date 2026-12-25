"use client"

import Link from "next/link"
import { MenuIcon } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/shadcn/ui/dropdown-menu"
import { MENU } from "@/constants/MENU"

export const Drawer = () => {
  return (
    <div className="mq-sm-hide">
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="Open menu">
          <MenuIcon size={36} strokeWidth={1.5} />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="mt-6 -ml-1.5 w-screen rounded-none bg-primary text-primary-foreground p-0"
          // className="_w-full mt-4"
        >
          {MENU.primary.map(({ label, path }, i) => (
            <DropdownMenuItem key={i} className="debug_ rounded-none p-0">
              <Link href={path} className="debug_ h-[44px] px-5 w-full flex-cx">{label}</Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

import { Header } from "@/components/organisms/header"
import { Nav } from "@/components/organisms/nav"
import { Footer } from "@/components/organisms/footer"

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="min-h-svh flex-col">
      <Header />
      <Nav />
      {children}
      <Footer />
    </div>
  )
}

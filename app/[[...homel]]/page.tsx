import { Card, CardContent } from "@/components/shadcn/ui/card"
import { Footer } from "@/components/organisms/footer"
import { Header } from "@/components/organisms/header"
import { Nav } from "@/components/organisms/nav"
import { LoginForm } from "@/components/species/auth/ui/login-form"

export default function HomePage() {
  return (
    <div className="min-h-svh flex-col">
      <Header />
      <Nav />
      <main className="flex-col-cc min-h-[512px] sm:min-h-[85vh] flex-1 sm:bg-muted">
        <div className="w-full max-w-sm md:max-w-4xl">
          <Card className="overflow-hidden p-0">
            <CardContent className="grid p-0 sm:grid-cols-2">
              <LoginForm />
              <div className="relative hidden bg-muted md:block">
                <img
                  src="/cover.jpg"
                  alt=""
                  className="absolute inset-0 size-full object-cover object-[-60px_center]"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}

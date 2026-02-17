import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#b8cdb4] px-4">

      {/* Título principal */}
      <h1 className="text-5xl md:text-7xl font-extrabold text-red-700 tracking-wide text-center drop-shadow-md mb-12">
        Next.js 15 App de test
      </h1>

      {/* Logo / Centro */}
      <div className="flex flex-col items-center mb-12 text-center">
        <div className="text-2xl font-semibold">
          CIPFP AUSIÀS MARCH
        </div>
        <p className="text-muted-foreground text-sm mt-2">
          Centre Integrat Públic<br />
          de Formació Professional
        </p>
      </div>

      {/* Botones */}
      <div className="flex flex-wrap gap-4 justify-center">

        <Link href="/sign-in">
          <Button variant="outline">Login</Button>
        </Link>

        <Link href="/sign-up">
          <Button variant="outline">Register</Button>
        </Link>

        <Link href="/profile">
          <Button variant="outline">Profile</Button>
        </Link>

        <Link href="/products">
          <Button variant="outline">Products</Button>
        </Link>

      </div>
    </main>
  )
}

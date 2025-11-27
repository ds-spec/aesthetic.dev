import Link from "next/link"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Terminal } from "lucide-react"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-6xl mx-auto flex h-14 items-center px-4 md:px-0">
        <Link href="/" className="mr-6 flex items-center space-x-2 group">
          <div className="p-1 rounded bg-muted group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <Terminal className="h-4 w-4" />
          </div>
          <span className="font-mono font-bold text-sm tracking-tight">
            ui.playground
          </span>
        </Link>
        <nav className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Search will go here */}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  )
}

import { Gallery } from "@/components/gallery/gallery"
import RetroGrid from "@/registry/magic-ui/retro-grid"
import { Terminal } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Hero Section */}
      <div className="relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden border-b bg-background">
        <div className="z-10 text-center px-4 space-y-6 max-w-3xl">
           <div className="inline-flex items-center gap-2 rounded border bg-muted/50 px-3 py-1 text-xs font-mono text-muted-foreground backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <span>v1.0.0 initialized</span>
           </div>
           
           <h1 className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-foreground to-muted-foreground/50 bg-clip-text text-center text-5xl font-bold leading-none tracking-tighter text-transparent md:text-7xl font-mono">
             ui.playground
           </h1>
           
           <p className="text-lg text-muted-foreground max-w-xl mx-auto">
             A curated collection of <span className="text-foreground font-medium">copy-paste</span> animated components for your next project.
           </p>

           <div className="flex items-center justify-center gap-4 pt-4">
              <div className="h-10 px-4 flex items-center gap-2 rounded-md border bg-background text-sm font-mono text-muted-foreground">
                <Terminal className="h-4 w-4" />
                <span>npm install framer-motion clsx tailwind-merge</span>
              </div>
           </div>
        </div>
        
        <RetroGrid className="opacity-50" />
      </div>

      {/* Gallery Section */}
      <div className="container max-w-6xl py-16 mx-auto">
         <div className="flex items-center gap-2 mb-8 px-4 md:px-0">
            <div className="h-4 w-1 bg-primary rounded-full"></div>
            <h2 className="text-xl font-mono font-bold">/components</h2>
         </div>
         <Gallery />
      </div>
    </main>
  )
}

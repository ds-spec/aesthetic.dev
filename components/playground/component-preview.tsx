"use client"

import * as React from "react"
import { ComponentItem } from "@/lib/registry"
import { Check, Copy, Monitor, Smartphone, Tablet } from "lucide-react"
import { cn } from "@/lib/utils"

interface ComponentPreviewProps {
  component: ComponentItem
  highlightedCode: string
}

export function ComponentPreview({ component, highlightedCode }: ComponentPreviewProps) {
  const [activeTab, setActiveTab] = React.useState<"preview" | "code">("preview")
  const [device, setDevice] = React.useState<"desktop" | "tablet" | "mobile">("desktop")
  const [key, setKey] = React.useState(0) // To force re-render for animation restart

  const Preview = component.preview

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // Toast would go here
  }

  return (
    <div className="flex flex-col space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 rounded-lg border bg-muted p-1">
          <button
            onClick={() => setActiveTab("preview")}
            className={cn(
              "px-3 py-1.5 text-sm font-medium rounded-md transition-all",
              activeTab === "preview" ? "bg-background text-foreground shadow" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Preview
          </button>
          <button
            onClick={() => setActiveTab("code")}
            className={cn(
              "px-3 py-1.5 text-sm font-medium rounded-md transition-all",
              activeTab === "code" ? "bg-background text-foreground shadow" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Code
          </button>
        </div>
        
        {activeTab === "preview" && (
          <div className="flex items-center space-x-2">
            <button onClick={() => setKey(k => k + 1)} className="text-sm text-muted-foreground hover:text-foreground px-2">
              Restart
            </button>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center space-x-1 border rounded-md p-1 bg-background">
              <button onClick={() => setDevice("desktop")} className={cn("p-1 rounded hover:bg-muted", device === "desktop" && "bg-muted text-primary")}>
                <Monitor className="h-4 w-4" />
              </button>
              <button onClick={() => setDevice("tablet")} className={cn("p-1 rounded hover:bg-muted", device === "tablet" && "bg-muted text-primary")}>
                <Tablet className="h-4 w-4" />
              </button>
              <button onClick={() => setDevice("mobile")} className={cn("p-1 rounded hover:bg-muted", device === "mobile" && "bg-muted text-primary")}>
                <Smartphone className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
        
        {activeTab === "code" && (
          <button
            onClick={() => copyToClipboard(component.code)}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2"
          >
            <Copy className="mr-2 h-4 w-4" />
            Copy Code
          </button>
        )}
      </div>

      <div className="relative rounded-xl border bg-background shadow-sm min-h-[400px] overflow-hidden">
        {activeTab === "preview" ? (
          <div className={cn(
            "flex items-center justify-center p-10 min-h-[400px] bg-dot-pattern transition-all mx-auto",
            device === "mobile" ? "max-w-[375px] border-x" : device === "tablet" ? "max-w-[768px] border-x" : "w-full"
          )}>
            <div key={key} className="w-full flex justify-center">
              <Preview />
            </div>
          </div>
        ) : (
          <div className="relative max-h-[600px] overflow-auto p-4 text-sm">
             <div dangerouslySetInnerHTML={{ __html: highlightedCode }} />
          </div>
        )}
      </div>

      {/* Attribution / Dependencies */}
      <div className="grid gap-6 md:grid-cols-2">
         <div className="rounded-lg border p-4 space-y-3">
            <h3 className="font-semibold">Attribution</h3>
            <div className="text-sm space-y-2">
               <div className="flex justify-between">
                 <span className="text-muted-foreground">Source</span>
                 <a href={component.source.originalUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                   {component.source.source}
                 </a>
               </div>
               <div className="flex justify-between">
                 <span className="text-muted-foreground">Author</span>
                 <span>{component.source.author}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-muted-foreground">License</span>
                 <span>{component.source.license}</span>
               </div>
            </div>
         </div>
         <div className="rounded-lg border p-4 space-y-3">
            <div className="flex items-center justify-between">
               <h3 className="font-semibold">Installation</h3>
               <button 
                 onClick={() => copyToClipboard(`npm install ${component.dependencies.join(" ")}`)}
                 className="text-xs text-muted-foreground hover:text-foreground flex items-center"
               >
                 <Copy className="mr-1 h-3 w-3" /> Copy
               </button>
            </div>
            <div className="rounded-md bg-muted p-3 font-mono text-xs overflow-x-auto">
               npm install {component.dependencies.join(" ")}
            </div>
         </div>
      </div>
    </div>
  )
}


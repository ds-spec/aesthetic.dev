import { components } from "@/lib/registry"
import { notFound } from "next/navigation"
import { Metadata } from "next"
import { ComponentPreview } from "@/components/playground/component-preview"
import { codeToHtml } from "shiki"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const component = components.find((c) => c.slug === slug)
  if (!component) {
    return {
      title: "Component Not Found",
    }
  }
  return {
    title: `${component.name} - UI Playground`,
    description: component.description,
  }
}

export async function generateStaticParams() {
  return components.map((component) => ({
    slug: component.slug,
  }))
}

export default async function ComponentPage({ params }: PageProps) {
  const { slug } = await params
  const component = components.find((c) => c.slug === slug)

  if (!component) {
    notFound()
  }

  const highlightedCode = await codeToHtml(component.code, {
    lang: "tsx",
    theme: "github-dark-dimmed"
  })

  return (
    <div className="container py-10 max-w-5xl">
      <div className="flex flex-col space-y-4 mb-8">
        <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground capitalize">{component.category} /</span>
            <span className="text-sm text-muted-foreground capitalize">{component.intensity}</span>
        </div>
        <h1 className="text-3xl font-bold">{component.name}</h1>
        <p className="text-muted-foreground text-lg">{component.description}</p>
      </div>
      
      <ComponentPreview component={component} highlightedCode={highlightedCode} />
    </div>
  )
}

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

const NAV_ITEMS = [
  { label: "Cost", href: "#cost" },
  { label: "Time", href: "#time" },
  { label: "Robotics", href: "#robotics" },
  { label: "Energy", href: "#energy" },
  { label: "Scale", href: "#scale" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-border/40 bg-background/70 py-3 backdrop-blur-xl"
          : "border-b border-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-full bg-primary/15">
            <div className="size-3 rounded-full bg-primary" />
          </div>
          <span className="font-serif text-lg tracking-tight text-foreground">
            HyperScale
          </span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button
          variant="default"
          size="sm"
          className="rounded-full"
          onClick={() =>
            document
              .getElementById("scale")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          The Future
        </Button>
      </div>
    </header>
  )
}

import { Monitor } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useSessionStore } from '@/stores/sessionStore'

interface FooterProps {
  className?: string
}

export function Footer({ className }: FooterProps) {
  const [version, setVersion] = useState<string>('')
  const activeSessionCount = useSessionStore((s) => s.activeSessionCount)

  useEffect(() => {
    const fetchVersion = async () => {
      try {
        const response = await fetch('/auth/app-info')
        const data = await response.json()
        if (data.status === 'success') {
          setVersion(data.version)
        }
      } catch (error) {}
    }

    fetchVersion()
  }, [])

  return (
    <footer className={cn('mt-auto border-t bg-muted/30', className)}>
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span>Copyright © 2026</span>
            <span className="hidden md:inline">|</span>
            <a
              href="https://tradexconnects.com"
              className="text-primary hover:underline font-medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              tradexconnects.com
            </a>
          </div>

          <span className="hidden md:inline">|</span>

          <span className="text-center">
            Multi-Account Trading & Copy Trading Platform
          </span>

          {version && (
            <>
              <span className="hidden md:inline">|</span>
              <Badge variant="secondary" className="gap-1">
                <span className="opacity-75">v</span>
                <span>1.0.1</span>
              </Badge>
            </>
          )}

          {activeSessionCount > 0 && (
            <>
              <span className="hidden md:inline">|</span>
              <Badge variant="outline" className="gap-1">
                <Monitor className="h-3 w-3" />
                <span>
                  {activeSessionCount} {activeSessionCount === 1 ? 'session' : 'sessions'}
                </span>
              </Badge>
            </>
          )}
        </div>

        {/* Footer Links */}
        <div className="flex justify-center gap-2 mt-4">
          <Button variant="ghost" size="icon" asChild className="h-8 w-8">
            <a
              href="https://tradexconnects.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website"
              title="TradexConnects"
            >
              <Monitor className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </footer>
  )
}
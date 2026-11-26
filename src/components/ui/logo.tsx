import { SITE } from '@/config/site'
import { cn } from '@/lib/utils'

/* The site logo: a neutral mark plus SITE.name. Replace the mark with the user's own logo if they have one. */
export const LogoIcon = ({ className }: { className?: string; uniColor?: boolean }) => (
    <svg
        className={cn('text-primary size-6', className)}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
    >
        <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="6"
            fill="currentColor"
        />
        <path
            d="M7 15.5 12 8l5 7.5"
            stroke="rgb(var(--primary-foreground))"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export const Logo = ({ className }: { className?: string; uniColor?: boolean }) => (
    <span className={cn('text-foreground flex items-center gap-2', className)}>
        <LogoIcon />
        <span className="text-lg font-semibold tracking-tight">{SITE.name}</span>
    </span>
)

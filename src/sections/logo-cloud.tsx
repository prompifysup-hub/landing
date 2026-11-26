import { PARTNERS } from '@/config/site'

/* "Trusted by" strip: partner or client NAMES as text (never other companies' logos). */
export default function LogoCloud() {
    if (PARTNERS.names.length === 0) return null
    return (
        <section className="bg-background py-16">
            <div className="mx-auto max-w-5xl px-6">
                <p className="text-muted-foreground text-center text-sm">{PARTNERS.title}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
                    {PARTNERS.names.map((name) => (
                        <span
                            key={name}
                            className="text-muted-foreground text-xl font-semibold tracking-tight"
                        >
                            {name}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}

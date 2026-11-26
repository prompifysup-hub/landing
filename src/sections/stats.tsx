import { STATS } from '@/config/site'

export default function StatsSection() {
    return (
        <section className="py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="font-heading text-muted-foreground max-w-4xl text-balance text-4xl tracking-tight lg:text-5xl">
                    <span className="text-foreground">{STATS.title}</span> {STATS.subtitle}
                </h2>
                <div className="mt-32 grid gap-12 md:grid-cols-3 xl:mt-44">
                    {STATS.items.map((item) => (
                        <div
                            key={item.label}
                            className="space-y-3 border-t pt-6"
                        >
                            <div className="text-5xl font-semibold tracking-tight">{item.value}</div>
                            <p className="text-muted-foreground">{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

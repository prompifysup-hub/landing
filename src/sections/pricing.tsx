import Link from '@/components/link'
import { Button } from '@/components/ui/button'
import { PRICING } from '@/config/site'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

export default function Pricing() {
    return (
        <section
            id="pricing"
            className="scroll-mt-24 py-16 md:py-20"
        >
            <div className="mx-auto max-w-7xl px-6">
                <div className="max-w-md space-y-6">
                    <h2 className="font-heading text-muted-foreground text-balance text-4xl tracking-tight lg:text-5xl">
                        <span className="text-foreground">{PRICING.title}</span> <br /> {PRICING.subtitle}
                    </h2>
                </div>
                <div
                    className={cn(
                        'mt-12 grid gap-6 border *:p-[calc(var(--card-padding,1rem)*2)] max-lg:mx-auto max-lg:max-w-sm lg:mt-20',
                        PRICING.plans.length === 2 ? 'lg:grid-cols-2' : PRICING.plans.length >= 3 ? 'lg:grid-cols-3' : ''
                    )}
                >
                    {PRICING.plans.map((plan, index) => (
                        <div
                            key={plan.name}
                            className={cn(
                                'relative flex flex-col gap-8',
                                index < PRICING.plans.length - 1 && 'max-lg:border-b lg:border-r',
                                plan.popular && 'bg-card shadow-xl'
                            )}
                        >
                            {plan.popular && (
                                <div className="bg-highlight text-highlight-foreground absolute right-0 top-0 w-fit -translate-y-px translate-x-px rounded-bl-[var(--radius-badge)] px-3 py-1 text-xs font-medium">
                                    {PRICING.popularLabel}
                                </div>
                            )}
                            <div>
                                <p className="text-lg font-medium">{plan.name}</p>
                                <p className="text-muted-foreground text-lg font-medium">{plan.for}</p>
                                <div className="my-8 block text-4xl font-medium tracking-tight">
                                    {plan.price} <span className="text-muted-foreground text-lg">{PRICING.period}</span>
                                </div>
                                <Button
                                    asChild
                                    variant={plan.popular ? 'default' : 'outline'}
                                    className="w-full"
                                >
                                    <Link href={plan.cta.href}>{plan.cta.label}</Link>
                                </Button>
                            </div>
                            <ul className="text-muted-foreground list-outside space-y-3">
                                {plan.features.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-center gap-3"
                                    >
                                        <Check className="text-muted-foreground size-3" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

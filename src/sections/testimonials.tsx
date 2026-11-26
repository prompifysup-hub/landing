import { TESTIMONIALS } from '@/config/site'

/* Two quote cards: the first in the brand's second colour (with an optional photo), the second in the accent. */
const initials = (name: string) =>
    name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)

export default function Testimonials() {
    const [first, second] = TESTIMONIALS.items
    return (
        <section
            id="testimonials"
            className="scroll-mt-24 py-16 md:py-20"
        >
            <div className="mx-auto max-w-7xl space-y-8 px-6 md:space-y-16">
                <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-12">
                    <h2 className="font-heading text-balance text-4xl tracking-tight lg:text-5xl">{TESTIMONIALS.title}</h2>
                </div>

                <div className="grid gap-3 lg:grid-cols-5">
                    {first && (
                        <div className="bg-brand-secondary text-brand-secondary-foreground after:border-foreground/10 relative overflow-hidden rounded-xl p-[calc(var(--card-padding,1rem)*2)] after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:border lg:col-span-3 lg:row-span-2">
                            {first.image && (
                                <img
                                    src={first.image}
                                    alt=""
                                    className="mask-l-from-foreground absolute inset-0 ml-auto h-full w-2/3 object-cover"
                                />
                            )}

                            <div className="min-h-100 relative flex flex-col justify-between">
                                <p className="max-w-lg text-3xl">“{first.quote}”</p>

                                <div className="grid grid-cols-[auto_1fr] items-center gap-4">
                                    <div className="bg-brand-secondary-foreground/10 flex size-10 items-center justify-center rounded-full text-sm font-medium">{initials(first.name)}</div>
                                    <div className="border-brand-secondary-foreground/15 border-l pl-4">
                                        <p className="text-sm font-medium">{first.name}</p>
                                        <span className="text-brand-secondary-foreground/65 block text-sm">{first.role}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {second && (
                        <div className="bg-highlight text-highlight-foreground inset-ring inset-ring-foreground/10 min-h-100 relative grid gap-8 overflow-hidden rounded-xl p-[calc(var(--card-padding,1rem)*2)] lg:col-span-2 lg:row-span-2 lg:grid-rows-subgrid">
                            <p className="relative max-w-lg text-balance text-3xl">“{second.quote}”</p>

                            <div className="relative grid grid-cols-[auto_1fr] items-center gap-4 self-end">
                                <div className="bg-highlight-foreground/10 flex size-10 items-center justify-center rounded-full text-sm font-medium">{initials(second.name)}</div>
                                <div className="border-highlight-foreground/15 border-l pl-4">
                                    <p className="text-sm font-medium">{second.name}</p>
                                    <span className="text-highlight-foreground/65 block text-sm">{second.role}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

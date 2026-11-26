import { Card } from '@/components/ui/card'
import Image from '@/components/image'
import { FEATURES } from '@/config/site'

export default function Features() {
    const { main, side } = FEATURES
    return (
        <section
            id="features"
            className="scroll-mt-24 py-16 md:py-20"
        >
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="font-heading text-muted-foreground max-w-4xl text-balance text-4xl tracking-tight">
                    <span className="text-foreground">{FEATURES.title}</span> <br /> {FEATURES.subtitle}
                </h2>
                <div className="mt-8 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <Card className="aspect-3/2 after:border-foreground/5 relative overflow-hidden ring-0 after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:border">
                            <div className="relative z-10 max-w-md p-[calc(var(--card-padding,1rem)*2)]">
                                <p className="text-foreground/75 text-balance text-lg">
                                    <span className="text-foreground font-medium">{main.title} </span> {main.text}
                                </p>
                            </div>

                            <Image
                                src={main.image}
                                alt={main.alt}
                                width={800}
                                height={800}
                                className="absolute inset-0 size-full object-cover object-[50%_85%] opacity-50"
                            />
                        </Card>
                    </div>

                    <Card className="bg-brand-secondary text-brand-secondary-foreground relative h-full min-h-96 overflow-hidden">
                        <div className="relative z-10 max-w-sm p-[calc(var(--card-padding,1rem)*2)]">
                            <p className="text-brand-secondary-foreground/75 text-balance text-lg">
                                <span className="text-brand-secondary-foreground font-medium">{side.title} </span> {side.text}
                            </p>
                        </div>
                        <div
                            aria-hidden
                            className="absolute inset-x-8 bottom-0 mx-auto h-2/3 overflow-hidden rounded-t-3xl shadow-xl ring ring-black/10"
                        >
                            <img
                                src={side.image}
                                alt={side.alt}
                                className="size-full object-cover"
                            />
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    )
}

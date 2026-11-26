import Image from '@/components/image'
import Link from '@/components/link'
import { Button } from '@/components/ui/button'
import { HERO } from '@/config/site'
import { HeroHeader } from '@/sections/header'
import { Star } from 'lucide-react'

export default function HeroSection() {
    return (
        <>
            <HeroHeader />
            <main id="top">
                <section className="pb-24 pt-40 md:pt-56">
                    <div className="relative mx-auto max-w-7xl px-6">
                        <h1 className="font-heading text-balance text-center text-4xl tracking-tight">
                            {HERO.title} <br /> <span className="text-muted-foreground">{HERO.subtitle}</span>
                        </h1>
                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <Button
                                asChild
                                size="lg"
                            >
                                <Link href={HERO.primary.href}>{HERO.primary.label}</Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                            >
                                <Link href={HERO.secondary.href}>{HERO.secondary.label}</Link>
                            </Button>
                        </div>
                        <div className="sm:aspect-3/2 relative mx-auto mt-10 aspect-square max-w-4xl overflow-hidden">
                            <Image
                                src={HERO.image.src}
                                alt={HERO.image.alt}
                                width={1280}
                                height={1000}
                                className="mask-x-from-80% mask-y-from-80% size-full object-cover max-sm:scale-150 dark:mix-blend-lighten"
                            />
                        </div>
                    </div>
                    {HERO.rating && (
                        <div className="mt-12 flex flex-col items-center gap-3">
                            <div
                                className="flex gap-1"
                                aria-hidden
                            >
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <Star
                                        key={index}
                                        className="fill-highlight-strong text-highlight-strong size-5"
                                    />
                                ))}
                            </div>
                            <p className="text-muted-foreground text-center text-lg">
                                <span className="text-foreground font-medium">{HERO.rating.score}</span> {HERO.rating.text}
                            </p>
                        </div>
                    )}
                </section>
            </main>
        </>
    )
}

import { Button } from '@/components/ui/button'
import Link from '@/components/link'
import { CTA } from '@/config/site'

export default function CallToAction() {
    return (
        <section className="py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <div className="flex items-center justify-center gap-6 max-lg:flex-col max-lg:text-center lg:items-end lg:justify-between">
                    <h2 className="font-heading max-w-4xl text-balance text-5xl tracking-tight xl:text-6xl">{CTA.title}</h2>
                    <Button
                        asChild
                        size="lg"
                    >
                        <Link href={CTA.button.href}>{CTA.button.label}</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}

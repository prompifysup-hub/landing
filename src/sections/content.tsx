import { ABOUT, type IconName } from '@/config/site'
import { Check, Clock, Heart, Leaf, Shield, Sparkles, Star, Target, Users, Zap, type LucideIcon } from 'lucide-react'

const ICONS: Record<IconName, LucideIcon> = {
    zap: Zap,
    shield: Shield,
    heart: Heart,
    clock: Clock,
    sparkles: Sparkles,
    users: Users,
    leaf: Leaf,
    star: Star,
    check: Check,
    target: Target,
}

export default function ContentSection() {
    return (
        <section
            id="about"
            className="scroll-mt-24 py-16 md:py-20"
        >
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-12">
                    <h2 className="font-heading max-w-md text-balance text-4xl tracking-tight lg:text-5xl">{ABOUT.title}</h2>
                    <div className="space-y-6 lg:space-y-12">
                        <p className="text-muted-foreground text-balance text-lg">{ABOUT.text}</p>
                        <div className="grid gap-4 pt-6 sm:grid-cols-2">
                            {ABOUT.points.map((point) => {
                                const Icon = ICONS[point.icon] ?? Check
                                return (
                                    <p
                                        key={point.title}
                                        className="text-muted-foreground text-balance text-lg"
                                    >
                                        <span className="text-foreground font-medium">
                                            <Icon className="inline size-4 -translate-y-0.5" /> {point.title}
                                        </span>{' '}
                                        {point.text}
                                    </p>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Link from '@/components/link'
import { FAQ } from '@/config/site'

export default function FAQs() {
    return (
        <section
            id="faq"
            className="scroll-mt-24 py-16 md:py-24"
        >
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-12 md:grid-cols-2 md:gap-6">
                    <h2 className="font-heading text-foreground max-w-sm text-balance text-4xl tracking-tight">{FAQ.title}</h2>

                    <div>
                        <Accordion
                            type="single"
                            collapsible
                            className="w-full"
                        >
                            {FAQ.items.map((item, index) => (
                                <AccordionItem
                                    key={item.question}
                                    value={`item-${index}`}
                                    className="border-dashed"
                                >
                                    <AccordionTrigger className="cursor-pointer text-base hover:no-underline">{item.question}</AccordionTrigger>
                                    <AccordionContent>
                                        <p className="text-muted-foreground text-base">{item.answer}</p>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>

                        <p className="text-muted-foreground mt-6">
                            {FAQ.more.text}{' '}
                            <Link
                                href={FAQ.more.link.href}
                                className="text-primary font-medium hover:underline"
                            >
                                {FAQ.more.link.label}
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

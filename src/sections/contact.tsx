/*
 * Contact form: saves the visitor's details to the `leads` table (src/lib/leads.ts) and thanks them.
 * Every "Contact us" / "Get Started" button on the page links here (#contact).
 */
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { saveLead } from '@/lib/leads'
import { CONTACT, SITE } from '@/config/site'
import { CheckCircle2, Mail, Phone } from 'lucide-react'

type Fields = { name: string; email: string; phone: string; message: string }
const EMPTY: Fields = { name: '', email: '', phone: '', message: '' }

const T = CONTACT.form

const inputClass =
    'bg-background w-full rounded-[var(--radius)] border px-[var(--control-padding-x,0.75rem)] py-[var(--control-padding-y,0.5rem)] text-base outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 aria-invalid:border-destructive'

export default function Contact() {
    const [fields, setFields] = useState<Fields>(EMPTY)
    const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

    const set = (key: keyof Fields) => (event: { target: { value: string } }) => setFields((f) => ({ ...f, [key]: event.target.value }))

    const validate = () => {
        const next: typeof errors = {}
        if (!fields.name.trim()) next.name = T.errors.name
        if (!/^\S+@\S+\.\S+$/.test(fields.email.trim())) next.email = T.errors.email
        if (!fields.message.trim()) next.message = T.errors.message
        setErrors(next)
        return Object.keys(next).length === 0
    }

    const submit = async (event: FormEvent) => {
        event.preventDefault()
        if (!validate()) return
        setStatus('sending')
        try {
            await saveLead({
                name: fields.name.trim(),
                email: fields.email.trim(),
                phone: fields.phone.trim() || undefined,
                message: fields.message.trim(),
                source: 'contact form',
            })
            setStatus('sent')
            setFields(EMPTY)
        } catch {
            setStatus('error')
        }
    }

    return (
        <section
            id="contact"
            className="scroll-mt-24 py-16 md:py-20"
        >
            <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
                <div>
                    <h2 className="font-heading text-muted-foreground max-w-md text-balance text-4xl tracking-tight lg:text-5xl">
                        <span className="text-foreground">{CONTACT.title}</span> {CONTACT.subtitle}
                    </h2>
                    <div className="text-muted-foreground mt-8 space-y-3 text-lg">
                        <a
                            href={`mailto:${SITE.email}`}
                            className="hover:text-foreground flex items-center gap-3"
                        >
                            <Mail className="size-5" /> {SITE.email}
                        </a>
                        <a
                            href={`tel:${SITE.phone.replace(/\s/g, '')}`}
                            className="hover:text-foreground flex items-center gap-3"
                        >
                            <Phone className="size-5" /> {SITE.phone}
                        </a>
                    </div>
                </div>

                {status === 'sent' ? (
                    <div
                        role="status"
                        className="bg-card flex flex-col items-start gap-4 rounded-xl border p-[calc(var(--card-padding,1rem)*2)]"
                    >
                        <CheckCircle2 className="text-highlight-strong size-8" />
                        <p className="text-2xl font-medium tracking-tight">{T.thanksTitle}</p>
                        <p className="text-muted-foreground">{T.thanksText}</p>
                        <Button
                            variant="outline"
                            onClick={() => setStatus('idle')}
                        >
                            {T.again}
                        </Button>
                    </div>
                ) : (
                    <form
                        noValidate
                        onSubmit={submit}
                        className="bg-card space-y-5 rounded-xl border p-[calc(var(--card-padding,1rem)*2)]"
                    >
                        <Field
                            label={T.name}
                            error={errors.name}
                        >
                            <input
                                name="name"
                                autoComplete="name"
                                value={fields.name}
                                onChange={set('name')}
                                aria-invalid={!!errors.name}
                                className={inputClass}
                            />
                        </Field>
                        <Field
                            label={T.email}
                            error={errors.email}
                        >
                            <input
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={fields.email}
                                onChange={set('email')}
                                aria-invalid={!!errors.email}
                                className={inputClass}
                            />
                        </Field>
                        <Field label={T.phone}>
                            <input
                                name="phone"
                                type="tel"
                                autoComplete="tel"
                                value={fields.phone}
                                onChange={set('phone')}
                                className={inputClass}
                            />
                        </Field>
                        <Field
                            label={T.message}
                            error={errors.message}
                        >
                            <textarea
                                name="message"
                                rows={4}
                                value={fields.message}
                                onChange={set('message')}
                                aria-invalid={!!errors.message}
                                className={inputClass}
                            />
                        </Field>
                        {status === 'error' && (
                            <p
                                role="alert"
                                className="text-destructive text-sm"
                            >
                                {T.failed}
                            </p>
                        )}
                        <Button
                            type="submit"
                            size="lg"
                            disabled={status === 'sending'}
                        >
                            {status === 'sending' ? T.sending : T.submit}
                        </Button>
                    </form>
                )}
            </div>
        </section>
    )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
    return (
        <label className="block space-y-2">
            <span className="text-sm font-medium">{label}</span>
            {children}
            {error && <span className="text-destructive block text-sm">{error}</span>}
        </label>
    )
}

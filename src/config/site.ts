/*
 * SITE CONTENT — every word, photo, price and link on the page. Rewrite this file for the user's
 * business; the sections in src/sections only lay it out. The look is in src/theme.css, the order of
 * sections in src/App.tsx (remove a section there, not here).
 *
 * Links: use a section id that exists (#features, #about, #pricing, #testimonials, #faq, #contact),
 * mailto:, tel: or a full https:// URL — never "#".
 * Photos: Unsplash URLs (https://images.unsplash.com/photo-…?w=1200&auto=format&fit=crop) that fit
 * the business. Testimonials: made-up people only, never real names or photos of real people.
 */

export type Link = { label: string; href: string }

/** Identity and contact details (header, footer, contact section, browser tab). */
export const SITE = {
    name: 'Nestwise',
    title: 'Nestwise — family money, finally organized',
    description: 'Plan budgets, bills and savings together as a family.',
    email: 'hello@nestwise.app',
    phone: '+1 555 555 0123',
}

/** Header menu (keep it short: 3–5 links) and its button. */
export const NAV: Link[] = [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
]
export const NAV_BUTTON: Link = { label: 'Contact us', href: '#contact' }

export const HERO = {
    title: 'Family money, finally organized.',
    subtitle: 'Plan budgets, bills and savings together',
    primary: { label: 'Contact us', href: '#contact' } as Link,
    secondary: { label: 'See what we offer', href: '#features' } as Link,
    image: {
        src: 'https://images.unsplash.com/photo-1600856209923-34372e319a5d?q=80&w=1289&auto=format&fit=crop',
        alt: 'A phone showing a budget on a dark background',
    },
    /** Set to null to hide the stars line (only show a rating the business can back up). */
    rating: { score: '4.9 out of 5', text: 'from over 200 reviews' } as { score: string; text: string } | null,
}

/** Partner or client names, shown as text (never other companies' logos). Empty list = hidden. */
export const PARTNERS = {
    title: 'Trusted by families and the people who help them',
    names: ['Brightside Credit Union', 'Harbor Financial Coaching', 'Greenleaf Schools', 'Lumen Parents Network'],
}

export const FEATURES = {
    title: 'Everything in one place.',
    subtitle: 'Bills, budgets and goals the whole family can see.',
    main: {
        title: 'Shared budgets.',
        text: 'Set a monthly plan together and see what is left in every category at a glance.',
        image: 'https://images.unsplash.com/photo-1630893795974-f4e2fa294391?q=80&w=1600&auto=format&fit=crop',
        alt: 'A hand checking a smartwatch',
    },
    side: {
        title: 'Bill reminders.',
        text: 'Get a nudge before every due date, so nothing is paid late again.',
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop',
        alt: 'Bills and a calculator on a desk',
    },
}

/** Icons available for the points: zap, shield, heart, clock, sparkles, users, leaf, star, check, target. */
export type IconName = 'zap' | 'shield' | 'heart' | 'clock' | 'sparkles' | 'users' | 'leaf' | 'star' | 'check' | 'target'

export const ABOUT = {
    title: 'Money talks that take ten minutes, not all evening.',
    text: 'Nestwise brings every account, bill and savings goal into one calm view, so partners and teenagers can make decisions together instead of chasing spreadsheets.',
    points: [
        { icon: 'clock' as IconName, title: 'Quick.', text: 'Set up your first budget in one evening.' },
        { icon: 'shield' as IconName, title: 'Private.', text: 'Your data stays yours: we never sell it.' },
    ],
}

export const STATS = {
    title: 'Families save more when they plan together.',
    subtitle: 'Here is what that looks like.',
    items: [
        { value: '12,000+', label: 'Families planning together' },
        { value: '$310', label: 'Average saved in the first month' },
        { value: '4.9 / 5', label: 'Average rating' },
    ],
}

export const PRICING = {
    title: 'Start free.',
    subtitle: 'Upgrade when your family grows.',
    period: '/mo',
    popularLabel: 'Popular',
    plans: [
        {
            name: 'Starter',
            for: 'For couples getting started',
            price: '$0',
            features: ['One shared budget', 'Bill reminders', 'Email support'],
            cta: { label: 'Get started', href: '#contact' } as Link,
            popular: false,
        },
        {
            name: 'Family',
            for: 'For busy households',
            price: '$6',
            features: ['Unlimited budgets', 'Savings goals', 'Up to 6 family members', 'Monthly report', 'Priority support'],
            cta: { label: 'Get started', href: '#contact' } as Link,
            popular: true,
        },
        {
            name: 'Plus',
            for: 'For families with a lot going on',
            price: '$12',
            features: ['Everything in Family', 'Shared expense splitting', 'Custom categories', 'One-to-one onboarding call'],
            cta: { label: 'Talk to us', href: '#contact' } as Link,
            popular: false,
        },
    ],
}

export const TESTIMONIALS = {
    title: 'Loved by thousands of families',
    items: [
        {
            quote: 'We finally see every bill and every goal in one place. Our monthly money talk takes ten minutes now.',
            name: 'Maria Lopez',
            role: 'Mother of three',
            image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1200&auto=format&fit=crop',
        },
        {
            quote: 'Setting up our budget took one evening. Saving for the summer trip is actually fun.',
            name: 'Daniel Okafor',
            role: 'Saving for a house',
            image: '',
        },
    ],
}

export const FAQ = {
    title: 'Frequently asked questions',
    items: [
        { question: 'Is Nestwise really free to start?', answer: 'Yes. The Starter plan is free for as long as you like. Upgrade only when you need more budgets or family members.' },
        { question: 'Can my partner and kids join?', answer: 'Yes. Invite family members by email; you decide what each person can see and change.' },
        { question: 'Do you connect to my bank?', answer: 'You can add accounts by hand or import a statement file. Your bank login details are never stored.' },
        { question: 'Can I cancel at any time?', answer: 'Yes. Cancel in two clicks; your plan stays active until the end of the month you paid for.' },
        { question: 'Where is my data kept?', answer: 'In encrypted storage. We never sell or share your data, and you can export or delete it at any time.' },
    ],
    more: { text: "Can't find what you're looking for?", link: { label: 'Ask us directly', href: '#contact' } as Link },
}

export const CTA = {
    title: 'Ready to plan together?',
    button: { label: 'Get started', href: '#contact' } as Link,
}

export const CONTACT = {
    title: "Let's talk.",
    subtitle: 'We usually reply within a day.',
    form: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone (optional)',
        message: 'Message',
        submit: 'Send message',
        sending: 'Sending…',
        errors: {
            name: 'Please enter your name.',
            email: 'Please enter a valid email address.',
            message: 'Please write a short message.',
        },
        failed: 'Sorry, your message could not be sent. Please try again or email us directly.',
        thanksTitle: 'Thank you! Your message is on its way.',
        thanksText: 'We will get back to you at the email address you gave us.',
        again: 'Send another message',
    },
}

export const FOOTER = {
    groups: [
        { name: 'Explore', links: [...NAV] },
        {
            name: 'Company',
            links: [
                { label: 'About', href: '#about' },
                { label: 'Contact', href: '#contact' },
            ],
        },
        {
            name: 'Get in touch',
            links: [
                { label: SITE.email, href: `mailto:${SITE.email}` },
                { label: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, '')}` },
            ],
        },
    ] as { name: string; links: Link[] }[],
    rights: 'All rights reserved.',
}

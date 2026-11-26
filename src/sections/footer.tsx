import Link from '@/components/link'
import { Logo } from '@/components/ui/logo'
import { FOOTER, SITE } from '@/config/site'

export default function Footer() {
    return (
        <footer>
            <div className="mx-auto max-w-7xl space-y-16 px-6 pb-6 pt-32">
                <div className="grid grid-cols-2 gap-x-3 gap-y-12 sm:grid-cols-4 lg:grid-cols-6">
                    <div className="col-span-full lg:col-span-3">
                        <Link
                            href="#top"
                            aria-label="go to the top"
                        >
                            <Logo />
                        </Link>
                    </div>
                    {FOOTER.groups.map((group) => (
                        <div key={group.name}>
                            <span className="text-foreground text-sm">{group.name}</span>
                            <ul className="mt-4 list-inside space-y-4">
                                {group.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="hover:text-primary text-muted-foreground text-sm duration-150"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-24 border-t pt-6">
                    <span className="text-muted-foreground block text-sm">
                        &copy; {new Date().getFullYear()} {SITE.name}. {FOOTER.rights}
                    </span>
                </div>
            </div>
        </footer>
    )
}

import Link from 'next/link'
//import { Instagram, Linkedin, Mail } from 'lucide-react'
import data from '@/lib/data.json'
import NewsletterForm from '@/components/newsletter-form'
import Image from 'next/image'

export default function Footer() {
  const { footer, site, nav } = data


  return (
    <footer className="bg-secondary border-t border-border mt-0">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link href="/" className="flex flex-col leading-none">
              <span className="font-serif text-2xl text-foreground">{site.name}</span>
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-0.5">{site.tagline}</span>
            </Link>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed max-w-xs">
              {footer.mission}
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Instagram"
              >
                <Image src="/images/instagram.svg" alt="Instagram" width={24} height={24} />
              </a>
              {/* <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >

                <Image src="/images/linkedin.svg" alt="LinkedIn" width={24} height={24} />
              </a> */}
              <a
                href={"mailto:" + site.email}
                className="w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Email"
              >
                <Image src="/images/Email.svg" alt="Email" width={24} height={24} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footer.links).map(([group, links]) => (
            <div key={group} className="flex flex-col gap-4">
              <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-foreground">{group}</h4>
              <ul className="flex flex-col gap-3">
                {links.map((link, key) => (
                  <li key={key}>
                    <Link
                      href={link.href}
                      className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          {/* <div className="flex flex-col gap-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-foreground">Newsletter</h4>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed">
              Insights for founders on presence, mindset, and connection.
            </p>
            <NewsletterForm />
          </div> */}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Connecxions Wellness Club. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="#" className="disabled font-sans text-xs text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="disabled font-sans text-xs text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

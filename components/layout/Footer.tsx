import Link from 'next/link'

const footerLinks = {
  Practice: [
    { label: 'Restorative Yoga', href: '#services' },
    { label: 'Sound Healing', href: '#services' },
    { label: 'Cycling', href: '#services' },
    { label: 'Events', href: '#events' },
    { label: 'Private Sessions', href: '#services' },
  ],
  Grounded: [
    { label: 'Enter the World', href: '/world/ocean' },
    { label: 'Ocean Shore', href: '/world/ocean' },
    { label: 'Rainforest', href: '/world/rainforest' },
    { label: 'Memberships', href: '#services' },
    { label: 'Our Story', href: '#about' },
  ],
  Connect: [
    { label: 'The Still Newsletter', href: '#newsletter' },
    { label: 'Instagram', href: 'https://instagram.com/stillspokewellness' },
    { label: 'TikTok', href: 'https://tiktok.com/@stillspoke' },
    { label: 'Facebook', href: 'https://facebook.com/stillspokewellness' },
    { label: 'Contact', href: 'mailto:hello@stillspokewellness.com' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Accessibility', href: '/accessibility' },
    { label: 'Cookie Settings', href: '#cookies' },
  ],
}

export function Footer() {
  return (
    <footer className="relative border-t border-moss/20 bg-soil" role="contentinfo">
      <div className="section-container py-20">
        {/* Logo + tagline */}
        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4" aria-label="StillSpoke Wellness">
              <div className="w-8 h-8">
                <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <circle cx="18" cy="18" r="17" stroke="#c4902a" strokeWidth="1.5" />
                  <path d="M18 6C18 6 12 12 12 18C12 24 18 30 18 30C18 30 24 24 24 18C24 12 18 6 18 6Z" fill="#5c7a51" opacity="0.8" />
                  <circle cx="18" cy="18" r="3" fill="#c4902a" />
                </svg>
              </div>
              <div>
                <span className="font-display text-lg text-cream font-light block leading-none">
                  StillSpoke
                </span>
                <span className="font-body text-xs text-stone tracking-[0.15em] uppercase">
                  Wellness
                </span>
              </div>
            </Link>
            <p className="font-body text-sm text-stone leading-relaxed mt-4 max-w-xs">
              A parasympathetic sanctuary. Trauma-informed, nature-rooted.
              Your nervous system belongs here.
            </p>
            <p className="font-display text-sm text-sage italic mt-4">
              &ldquo;Grounding is not a fix. It&rsquo;s a return.&rdquo;
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="lg:col-span-1">
              <h3 className="font-body text-xs text-ochre tracking-[0.25em] uppercase mb-4">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-body text-sm text-stone hover:text-cream transition-colors"
                      {...(link.href.startsWith('http')
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-16 pt-8 border-t border-moss/15">
          <p className="font-body text-xs text-stone/60 text-center md:text-left">
            © {new Date().getFullYear()} StillSpoke Wellness LLC. All rights reserved.
            All original content, brand identity, and the Grounded World metaverse
            concept are proprietary intellectual property.
          </p>
          <div className="flex items-center gap-2 text-stone/40">
            <span className="font-body text-xs">Made with</span>
            <span className="text-ochre/60 text-sm">🌿</span>
            <span className="font-body text-xs">and deep care</span>
          </div>
        </div>

        {/* Payment methods note */}
        <p className="font-body text-xs text-stone/40 text-center mt-4">
          Accepts Visa · Mastercard · Amex · Apple Pay · Google Pay · ETH · USDC
        </p>
      </div>
    </footer>
  )
}

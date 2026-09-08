import Link from "next/link";
import { EnvelopeSimple, InstagramLogo, LinkedinLogo, XLogo } from "@phosphor-icons/react/dist/ssr";
import { COMPANY_LINKS, LEGAL_LINKS, NAVIGATION_GROUPS } from "@/lib/navigation";

const SOCIAL_LINKS = [
  { label: "Flowst on X", href: "https://x.com/useflowst", Icon: XLogo },
  { label: "Flowst on Instagram", href: "https://www.instagram.com/useflowst/", Icon: InstagramLogo },
  { label: "Flowst on LinkedIn", href: "https://www.linkedin.com/company/useflowst/", Icon: LinkedinLogo },
] as const;

export function Footer() {
  return (
    <footer className="site-footer marketing-container">
      <div className="site-footer__brand">
        <Link href="/" className="site-logo" aria-label="Flowst home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/brand/flowst-mark-blue.png" alt="Flowst Logo" />
          <span>Flowst</span>
        </Link>
        <p>Preparing the next generation for an AI-embedded future with personalized, immersive & adaptive learning </p>
        <p>Flowst is built by the SILT Institute, an emerging research-led organization dedicated to improving how people learn. </p>
      </div>
      <div className="site-footer__links">
        {NAVIGATION_GROUPS.map((group) => (
          <div key={group.label}>
            <h2>{group.label}</h2>
            {group.items.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </div>
        ))}
        <div>
          <h2>Company</h2>
          {COMPANY_LINKS.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          {LEGAL_LINKS.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Flowst by SILT Institute. All rights reserved.</span>
        <div className="site-footer__contact">
          <a className="site-footer__email" href="mailto:info@useflowst.com">
            <EnvelopeSimple size={18} weight="regular" aria-hidden="true" />
            <span>info@useflowst.com</span>
          </a>
          <nav className="site-footer__socials" aria-label="Flowst social links">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                <Icon size={18} weight="regular" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
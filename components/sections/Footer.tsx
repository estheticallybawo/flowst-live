import Link from "next/link";
import {
  InstagramLogo,
  LinkedinLogo,
  WhatsappLogo,
  XLogo,
  YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";
import { NotifyButton } from "@/components/marketing/Actions";
import { LEGAL_LINKS } from "@/lib/navigation";
import { STUDIOS_CHANNEL } from "@/lib/studios";

const FOOTER_LINKS = [
  { label: "Features", href: "/sitemap#sitemap-features" },
  { label: "Intelligence", href: "/#intelligence" },
  { label: "Flowst Studios", href: "/#flowst-studios" },
  { label: "About Us", href: "/#about-flowst" },
  { label: "Support", href: "/#support" },
] as const;

const SOCIAL_LINKS = [
  { label: "YouTube", href: STUDIOS_CHANNEL.url, Icon: YoutubeLogo },
  { label: "Instagram", href: "https://www.instagram.com/use_flowst/", Icon: InstagramLogo },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/useflowst/", Icon: LinkedinLogo },
  { label: "X", href: "https://x.com/useflowst", Icon: XLogo },
  { label: "WhatsApp", href: "https://wa.me/message/REEVGMHHR6XOJ1", Icon: WhatsappLogo },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="site-footer marketing-container">
      <div className="site-footer__top">
        <div className="site-footer__lead">
          <Link href="/" className="site-logo" aria-label="Flowst home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/brand/flowst-mark-white.png" alt="" />
            <span>Flowst</span>
          </Link>
          <p className="site-footer__kicker">
            Helping students learn thoughtfully in a world shaped by AI.
          </p>
          <div className="site-footer__contact-stack">
            <a className="site-footer__email" href="mailto:info@useflowst.com">
              info@useflowst.com
            </a>
            <nav className="site-footer__socials" aria-label="Social media">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  href={href}
                  key={label}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                >
                  <Icon size={15} weight="regular" aria-hidden="true" />
                  <span>{label}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="site-footer__cta">
          <h2>Stay updated</h2>
          <p>Be the first to know when we launch</p>
          <NotifyButton source="useflowst.com/footer" label="Join the launch list" />
        </div>
      </div>

      <nav className="site-footer__directory" aria-label="Footer navigation">
        {FOOTER_LINKS.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
        <hr className="site-footer__line"/>
      <div className="site-footer__wordmark" aria-label="Flowst by SILT. All rights reserved.">
        <span>FLOWST</span>
          <small>Built by <a href="https://silt-institute.com" target="_blank" rel="noreferrer">SILT</a></small>
      </div>

      <div className="site-footer__bottom">
        <span>© {year} Flowst by <a href="https://silt-institute.com" target="_blank" rel="noreferrer">SILT</a>. All rights reserved.</span>
        <div className="site-footer__legal">
          <Link href="/sitemap">Sitemap</Link>
          {LEGAL_LINKS.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

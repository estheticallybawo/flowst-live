import { PARTNERS } from "@/lib/partners";

export function PartnerCommunity() {
  if (PARTNERS.length === 0) return null;

  return (
    <section
      id="our-partners"
      className="partnership-partner-band marketing-container"
      aria-labelledby="our-partners-title"
    >
      <div className="partnership-partner-band__inner">
        <div className="partnership-partner-band__context">
          <h2 id="our-partners-title">Working together.</h2>
          <p>Meet our partners, supporting the Flowst vision.</p>
        </div>
        <div className="partnership-partner-band__logos">
          {PARTNERS.map((partner) => {
            const name = partner.name || partner.location || partner.category;
            const identity = <>
              {partner.logoSrc && partner.name ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={partner.logoSrc} alt={`${partner.name} logo`} width={400} height={400} loading="lazy" />
              ) : null}
              <span className="partnership-partner-mark__label">
                <small>{partner.category}</small>
                <strong>{name}</strong>
                {partner.website ? <span className="partnership-partner-mark__website">{new URL(partner.website).hostname}<span aria-hidden="true"> ↗</span></span> : null}
              </span>
            </>;

            return partner.website ? (
              <a
                className="partnership-partner-mark"
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit the website for ${name} (opens in a new tab)`}
                key={partner.id}
              >
                {identity}
              </a>
            ) : (
              <div className="partnership-partner-mark" key={partner.id}>{identity}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement, Eyebrow } from "@/components/marketing/Primitives";
import { AGENTS } from "@/lib/agents";

export const metadata: Metadata = {
  title: "Flowst Agents | Six connected roles",
  description: "Meet Misu, Kyla, Amina, Neo, Nyles, and Kai, the six agents shaping one connected Flowst learning experience.",
};

const collaborationSteps = [
  { name: "Misu", action: "Prepare" },
  { name: "Kyla", action: "Clarify" },
  { name: "Amina", action: "Teach" },
  { name: "Neo", action: "Visualize" },
  { name: "Nyles", action: "Build" },
  { name: "Kai", action: "Interpret" },
] as const;

export default function AgentsPage() {
  return (
    <SiteShell>
      <section className="agents-hero marketing-container">
        <h1>Six agents. One <strong>connected</strong> learning experience.</h1>
        <p>Each agent has a specific job and uses only the context needed for that job. People remain in control of the learning experience.</p>
        <p id="agent-workspaces">Dedicated spaces for working with individual guides will be introduced progressively within Flowst. These profiles explain the guides’ roles; Canvas, Projects, and Airs are coming soon.</p>
        <nav className="agents-hero__pagination" aria-label="Jump to a Flowst agent">
          {AGENTS.map((agent, index) => (
            <a href={`#agent-${agent.id}`} key={agent.id} aria-label={`Meet ${agent.name}, ${agent.role}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
            </a>
          ))}
        </nav>
      </section>

      <section className="agents-roster marketing-container" aria-labelledby="agents-roster-title">
        <aside className="agents-roster__rail">
          <Eyebrow>The roster</Eyebrow>
          <h2 id="agents-roster-title">Specialists, not interchangeable personalities.</h2>
          <ol>
            {AGENTS.map((agent, index) => (
              <li key={agent.id}>
                <a href={`#agent-${agent.id}`} aria-label={`Jump to ${agent.name}`}>
                  {String(index + 1).padStart(2, "0")}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="agents-roster__profiles">
          {AGENTS.map((agent, index) => (
            <article className="agent-showcase" id={`agent-${agent.id}`} key={agent.id} data-agent={agent.id}>
              <div className="agent-showcase__copy">
                <div className="agent-showcase__meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{agent.role}</span>
                </div>
                <h3>{agent.name}</h3>
                <p>{agent.summary}</p>
                <dl className="agent-showcase__details">
                  <div>
                    <dt>Place in the journey</dt>
                    <dd>{agent.world}</dd>
                  </div>
                  <div>
                    <dt>Responsibility</dt>
                    <dd>{agent.contextLabel}</dd>
                  </div>
                </dl>
                <Link href={`/agents/${agent.id}`} className="agent-showcase__link">
                  Meet {agent.name}<span aria-hidden="true">View profile</span>
                </Link>
              </div>
              <Link href={`/agents/${agent.id}`} className="agent-showcase__portrait" aria-label={`Open ${agent.name}'s profile`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={agent.assets.portrait} alt={`${agent.name}, ${agent.role}`} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="agents-collaboration marketing-container" aria-labelledby="agents-collaboration-title">
        <Eyebrow>How they collaborate</Eyebrow>
        <h2 id="agents-collaboration-title">Context moves. Authority stays clear.</h2>
        <p>Misu prepares the route. Kyla clarifies the core concept. Amina teaches through dialogue. Neo makes relationships visible. Nyles turns ideas into projects. Kai turns activity into useful evidence.</p>
        <div className="agents-collaboration__path" aria-label="The connected agent sequence">
          {collaborationSteps.map((step, index) => (
            <span key={step.name}>
              <i>{String(index + 1).padStart(2, "0")}</i>
              <small>{step.name}</small>
              <strong>{step.action}</strong>
            </span>
          ))}
        </div>
      </section>

      <ClosingStatement title="People keep the important authority." copy="Agents can support the work. Teachers govern School experiences, learners retain choice, and consequential decisions remain human." source="useflowst.com/agents" secondaryHref="/how-flowst-adapts" secondaryLabel="See how Flowst adapts" />
    </SiteShell>
  );
}

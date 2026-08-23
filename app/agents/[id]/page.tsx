import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AgentProfileView } from "@/components/agents/AgentProfileView";
import { SiteShell } from "@/components/marketing/SiteShell";
import { getAgentById, getAgentStaticParams } from "@/lib/agents";

interface AgentPageProps { params: Promise<{ id: string }>; }
export const dynamicParams = false;
export function generateStaticParams() { return getAgentStaticParams(); }
export async function generateMetadata({ params }: AgentPageProps): Promise<Metadata> {
  const agent = getAgentById((await params).id);
  if (!agent) return {};
  const title = `${agent.name} ,  ${agent.role} | Flowst`;
  return { title, description: agent.summary, openGraph: { title, description: agent.summary, images: [{ url: agent.assets.avatar, alt: `${agent.name}, ${agent.role}` }] } };
}
export default async function AgentPage({ params }: AgentPageProps) {
  const agent = getAgentById((await params).id);
  if (!agent) notFound();
  return <SiteShell><div className="agent-profile" data-agent={agent.id}><AgentProfileView agent={agent} /></div></SiteShell>;
}

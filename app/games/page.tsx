import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ProductEditorialLayout, type ProductEditorialChapter } from "@/components/marketing/ProductEditorial";
import { ClosingStatement } from "@/components/marketing/Primitives";

export const metadata: Metadata = { title: "Flowst Games | Shared learning made fun", description: "Turn learning into a fun activity that can become a shared experience." };

const chapters = [
  {
    id: "games-context",
    eyebrow: "Learning in public spaces",
    title: "A shared activity, not another assignment.",
    copy: "Flowst Games is designed for the moments when a table, room, classroom, or venue wants something playful that still exercises real thinking.",
    points: ["Fast QR entry", "Challenges for different ages and contexts", "Solo, group, and venue formats"],
  },
  {
    id: "games-experience",
    eyebrow: "The experience",
    title: "Simple to enter. Rich enough to replay.",
    copy: "The format gets out of the way quickly, then gives players meaningful reasons to think and collaborate.",
    steps: [
      { title: "Play anywhere", copy: "Bring a challenge into homes, restaurants, schools, events, and community spaces." },
      { title: "Join in seconds", copy: "Scan a QR code, choose an alias, and enter without a complicated setup." },
      { title: "Choose a challenge", copy: "Play with memory, logic, language, mathematics, strategy, or pattern recognition." },
      { title: "Play your way", copy: "Use individual, team, table, venue, or public-screen formats." },
      { title: "Compete visibly", copy: "Take part in local, venue, seasonal, or global leaderboards." },
    ],
  },
  {
    id: "games-privacy",
    eyebrow: "Public play, private learning",
    title: "A leaderboard never needs a learner's academic record.",
    copy: "Only aliases, game scores, earned badges, and rankings a player chooses can become public. School and Home evidence stay separate.",
    points: ["Use a public alias", "Share only selected game results", "Keep academic records outside the public game"],
  },
] satisfies readonly ProductEditorialChapter[];

export default function GamesPage() {
  return (
    <SiteShell>
      <ProductEditorialLayout
        product="games"
        productName="Flowst Games"
        title="Turn learning into"
        accent="shared fun."
        intro="Quick-to-join challenges that make thinking something people can enjoy together."
        image="/assets/products/flowst-games.png"
        imageAlt="Teams solving a shared learning challenge together in a warm community venue"
        imageLabel="Thinking becomes social"
        railEyebrow="Inside Games"
        railTitle="Public energy. Private boundaries."
        chapters={chapters}
      />

      <ClosingStatement title="Bring Flowst Games to your community." copy="Venues, schools, event organizers, and community partners can tell us where shared learning play could belong." source="useflowst.com/games-closing" secondaryHref="/support/contact?reason=games-partnership" secondaryLabel="Discuss a Games partnership" />
    </SiteShell>
  );
}
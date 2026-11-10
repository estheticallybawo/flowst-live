import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement, Eyebrow, LinkArrow } from "@/components/marketing/Primitives";
import { ARTICLES, getArticleBySlug } from "@/lib/articles";

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: `${article.title} | The Flowst Experience`,
    description: article.excerpt,
    authors: [{ name: article.author.name }],
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: "2026-11-10",
      authors: [article.author.name],
    },
  };
}

function ArticleOneContent() {
  return (
    <>
      <p className="article-lead">
        Can the race to Artificial Super Intelligence (ASI) produce a psychological and
        subconscious ceiling for human intelligence, cognitive development, and human potential?
      </p>

      <p className="article-lead-answer">
        Without a lot of fuss, my answer is <strong>yes</strong>. And the real question is
        what we are going to do about it.
      </p>

      <p>
        When I sit down to think about the direction of technology, education, and human
        capability, this is the question I keep returning to. Everywhere we look, the tech
        world is in an all-out sprint toward Artificial Super Intelligence. We are told that
        machines will soon surpass human cognition in virtually every domain.
      </p>

      <p>
        The idea of Artificial Super Intelligence can absolutely create a devastating
        psychological ceiling that paralyzes human potential before we even begin to explore it.
        By framing a machine as the ultimate, inevitable apex of intelligence, we risk tricking
        humanity into a state of learned helplessness. If people believe a digital &ldquo;god&rdquo; is
        coming that will instantly out-think, out-create, and out-discover them, the natural,
        logical, and psychological response will simply be to stop trying.
      </p>

      <blockquote className="article-pullquote">
        &ldquo;Why struggle to climb a mountain when a machine can teleport to the top?&rdquo;
      </blockquote>

      <p>
        This psychological ceiling does not operate in the abstract. It works through a few very
        specific, dangerous mechanisms—mechanisms that are already shaping how young people view
        their own minds and their place in the world.
      </p>

      <h2>Here is how the idea of ASI suffocates human imagination:</h2>

      <section className="article-pillar">
        <span className="article-pillar__number">01</span>
        <div>
          <h3>The Death of the &ldquo;Struggle&rdquo; (The Easy Out)</h3>
          <p>
            Creativity and instinct are like muscles; they only grow when they hit resistance.
            When an AI can generate an essay, a piece of art, or a line of code in three seconds,
            we stop pushing through the uncomfortable &ldquo;creative block.&rdquo;
          </p>
          <p>
            Yet anyone who has built anything meaningful knows that the creative block is where
            the alchemy happens. That tension is exactly where the subconscious cooks up its
            most brilliant, unpredictable breakthroughs. When we outsource the struggle, we stop
            reaching into our deep internal reservoir.
          </p>
        </div>
      </section>

      <section className="article-pillar">
        <span className="article-pillar__number">02</span>
        <div>
          <h3>The Colonization of the Future</h3>
          <p>
            Listen closely to how tech leaders talk about ASI. The future is almost always framed
            as something the machine will build for us: <em>ASI will cure diseases. ASI will solve
            climate change. ASI will write the next symphony.</em>
          </p>
          <p>
            This colonizes the imagination of young people. It tells them they are merely passive
            passengers in human history, rather than active creators of it. It quietly replaces a
            sense of human destiny with a creeping sense of human obsolescence.
          </p>
        </div>
      </section>

      <section className="article-pillar">
        <span className="article-pillar__number">03</span>
        <div>
          <h3>Redefining &ldquo;Worth&rdquo; as &ldquo;Efficiency&rdquo;</h3>
          <p>
            Computers have taught us to view intelligence through the lens of speed, throughput,
            and productivity. Because humans are slow, chaotic, and messy, we end up feeling
            inferior under this psychological ceiling.
          </p>
          <p>
            We forget that a slow, deeply felt human insight—born from lived experience, empathy,
            doubt, and joy—can hold infinitely more profound wisdom than a billion hyper-optimized,
            statistically probable AI outputs.
          </p>
        </div>
      </section>

      <hr className="article-post__divider" />

      <h2>Why our work with Flowst is so urgent</h2>

      <p>
        This is why our work with Flowst is so important and urgent to me. Our goal is to reach
        young people <strong>before that psychological ceiling hardens</strong>.
      </p>

      <p>
        We are intentionally designing Flowst to shatter this illusion. We do not want an AI tool
        that replaces human thinking or rushes to hand out effortless answers. We want an
        environment that induces flow state—one that lets young people see their capabilities
        grow side by side with artificial intelligence, helping them recognize what they are
        capable of, connect ideas across disciplines, and embrace, with care, the messiness and
        rich process of the human experience.
      </p>

      <p>
        The future of AI-native building isn’t about surrendering our agency to a machine. It’s
        about raising the ceiling on what’s possible when humans and technology collaborate.
      </p>

      <div className="article-closing-callout">
        <p className="article-closing-question">
          So what do you think? And what are you going to do about it?
        </p>
        <p className="article-closing-motto">Because it takes a village…</p>
      </div>
    </>
  );
}

function ArticleTwoContent() {
  return (
    <>
      <p className="article-lead">
        When conversations around AI in education come up, I notice a familiar panic in the room.
        Nearly every debate boils down to one persistent line of thought:
      </p>

      <p className="article-lead-answer">
        <em>&ldquo;It serves answers, so students won’t have or develop a deeper understanding or retention.&rdquo;</em>
      </p>

      <p>
        And while that concern is as valid as it gets, I want to shift our attention to a very
        different perspective on what is actually unfolding.
      </p>

      <p>
        I don’t come to this conversation purely as a technologist or an armchair critic. Over the
        past few years, I have committed my life to learning across traditional academic walls and
        demanding online programs. Between completing a degree, a diploma, and earning over 10
        professional certifications—almost always with no weekends off—I have lived on the front
        lines of being a student in our modern era.
      </p>

      <p>
        I know what it feels like to absorb information, and I know what it takes to actually build
        understanding. And that experience gives me a perspective that I believe is worth taking seriously:
      </p>

      <blockquote className="article-pullquote">
        AI is not the problem. It is simply doing what our education system has done for generations:
        broadcasting content downward, and hoping the student figures out the rest.
      </blockquote>

      <h2>The &ldquo;Hope and Judge&rdquo; model</h2>

      <p>
        Why do I say this? Because in its current implementation, AI serves the exact same purpose
        that our education systems have served for decades—in the very same monotonous, content-consumption
        style that places one authority at the center as the sole source of truth.
      </p>

      <p>
        For generations, the educational playbook has followed an identical loop:
      </p>

      <section className="article-pillar">
        <span className="article-pillar__number">01</span>
        <div>
          <h3>Broadcast the information</h3>
          <p>
            Deliver lectures, slides, textbooks, and notes in a single standardized format, treating
            every student as an identical receptacle for data.
          </p>
        </div>
      </section>

      <section className="article-pillar">
        <span className="article-pillar__number">02</span>
        <div>
          <h3>&ldquo;Hope&rdquo; the student figures it out</h3>
          <p>
            Hope the receiver figures out the hard part on their own—how to apply the knowledge,
            where it connects to other fields, and whether they truly comprehend the core concept.
          </p>
        </div>
      </section>

      <section className="article-pillar">
        <span className="article-pillar__number">03</span>
        <div>
          <h3>Judge and reward on recall</h3>
          <p>
            Months later, administer an exam to test how accurately they can regurgitate what was
            served—assigning a permanent score with zero consideration for their unique cognitive
            wiring, learning pace, or individual needs.
          </p>
        </div>
      </section>

      <hr className="article-post__divider" />

      <h2>The gap AI is actually exposing</h2>

      <p>
        What we are failing to see is that AI didn’t break education. AI is simply{" "}
        <strong>exposing a gap in the existing system</strong> that was always there.
      </p>

      <p>
        The real reason AI creates such panic for educators is that it can now replicate that
        entire broadcast layer in three seconds. If our definition of teaching is merely delivering
        facts and testing short-term memory, then a machine can undoubtedly do it faster.
      </p>

      <p>
        That gap—the one AI is beginning to step into—is the central challenge we are exploring
        every day at Flowst: <strong>how do we assess, nurture, and visualize each learner’s actual understanding?</strong>
      </p>

      <p>
        I have written about how this exact tension has reappeared across every historical wave of
        technological advancement in education (you can read more about that on my Substack,{" "}
        <a
          href="https://whatwebecome.substack.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#315f88", textDecoration: "underline", fontWeight: 600 }}
        >
          What We Become
        </a>
        ). But the arrival of AI makes resolving this gap non-negotiable.
      </p>

      <h2>Honoring the past, but refusing to stay stuck</h2>

      <p>
        I am not saying the current educational system is flawed at its roots. It honestly served
        its purpose. When the world industrialized, a standardized, broadcast-style education model
        was a triumph of scale. It was great when we needed it, and elements of it will remain
        useful for a long time to come.
      </p>

      <p>
        <strong>BUT we have to be open to new ways.</strong>
      </p>

      <p>
        We must be open to new ways to reach every single student, grounded in the undeniable truth
        that we all learn differently. We must be willing to answer the hard questions for the
        world we actually want to build:
      </p>

      <ul style={{ margin: "1.5rem 0 2rem 1.5rem", lineHeight: 1.8, fontSize: "1.1rem" }}>
        <li>What do we need to <strong>change</strong>?</li>
        <li>What do we need to <strong>modify and enhance</strong>?</li>
        <li>And what do we need to <strong>let go of</strong>?</li>
      </ul>

      <p>
        In the age of AI, our focus cannot be on guarding the monopoly of information broadcast.
        AI gives us the generational opportunity to move away from passive consumption and toward
        adaptive, visible understanding.
      </p>

      <div className="article-closing-callout">
        <p className="article-closing-question">
          AI presents that opportunity. We just have to be open to it as well.
        </p>
        <p className="article-closing-motto">What do you think? Because it takes a village…</p>
      </div>
    </>
  );
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <SiteShell>
      <article className="article-post marketing-container">
        <header className="article-post__header">
          <div className="article-post__breadcrumb">
            <Link href="/articles">← Back to Articles</Link>
          </div>
          <Eyebrow>The Flowst Experience · Essay</Eyebrow>
          <h1 className="article-post__title">{article.title}</h1>
          <p className="article-post__subtitle">{article.subtitle}</p>

          <div className="article-post__byline">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.author.image}
              alt={article.author.name}
              className="article-post__avatar"
            />
            <div className="article-post__author-info">
              <strong>{article.author.name}</strong>
              <span>
                {article.author.role} · {article.publishedAt} · {article.readingTime}
              </span>
            </div>
          </div>
        </header>

        <hr className="article-post__divider" />

        <div className="article-post__body">
          {slug === "can-the-race-to-asi-produce-a-psychological-ceiling" ? (
            <ArticleOneContent />
          ) : slug === "ai-isnt-breaking-education-its-exposing-the-gap" ? (
            <ArticleTwoContent />
          ) : null}
        </div>

        <footer className="article-post__footer">
          <div className="article-post__author-bio">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={article.author.image} alt={article.author.name} />
            <div>
              <h4>About the Author</h4>
              <p>
                <strong>{article.author.name}</strong> is a Nigerian software engineer, former
                educator, and media professional. She is the founder of The Flowst Experience,
                building Flowst to raise the ceiling on what’s possible with human-AI collaboration.
              </p>
            </div>
          </div>
          <div className="article-post__navigation">
            <LinkArrow href="/articles">Explore all articles</LinkArrow>
          </div>
        </footer>
      </article>

      <ClosingStatement
        title="Be part of the conversation."
        copy="Follow The Flowst Experience as we explore ideas, build learning systems, and prepare the next generation."
        source="useflowst.com/article"
      />
    </SiteShell>
  );
}

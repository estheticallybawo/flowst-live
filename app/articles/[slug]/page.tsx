import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import { ArticleAudioPlayer } from "@/components/marketing/ArticleAudioPlayer";
import { ArticleList, ArticleMeta, ArticleTitleText } from "@/components/marketing/ArticleList";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement } from "@/components/marketing/Primitives";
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
      publishedTime: article.publishedTime,
      authors: [article.author.name],
      images: article.cover ? [{ url: article.cover.src, alt: article.cover.alt }] : undefined,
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

      <h2 id="how-asi-affects-imagination">Here is how the idea of ASI suffocates human imagination:</h2>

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
            doubt, and joy an hold infinitely more profound wisdom than a billion hyper-optimized,
            statistically probable AI outputs.
          </p>
        </div>
      </section>

      <hr className="article-post__divider" />

      <h2 id="why-flowst">Why our work with Flowst is so urgent</h2>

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
        I don’t think Artificial Intelligence is as disruptive as we believe it is.
        I think it’s a mirror reflecting the flaws in systems that didn’t necessarily
        recognize they were flawed.
      </p>

      <p className="article-lead-answer">
        And perhaps that’s what makes the disruption feel so significant: it’s difficult
        to imagine a better alternative to a system you’ve spent your entire life believing
        works exactly as it should.
      </p>

      <p>
        I’ve been thinking about this particularly in education.
      </p>

      <p>
        As someone who has worked as an educator, studied in both traditional and online
        universities, taken countless online courses, spent much of my life around educators
        and school owners, and now works as a software engineer building AI systems, I see
        this conversation from several different vantage points.
      </p>

      <p>
        I also know what it feels like to understand something deeply but struggle to
        communicate that understanding—especially when anxiety and dyslexia affect how I
        express myself.
      </p>

      <p>
        All of these experiences keep bringing me back to one question:
      </p>

      <blockquote className="article-pullquote">
        &ldquo;What if the problem isn’t AI’s effect on education, but what AI is revealing
        about how we’ve designed education?&rdquo;
      </blockquote>

      <h2 id="the-mirror">A mirror, not a disruption</h2>

      <p>
        When panic arises over students using AI to generate instant answers or bypass
        traditional assignments, the immediate instinct is often protection. Schools look for
        detection tools, institutions revise policies, and educators worry that independent
        thinking will atrophy.
      </p>

      <p>
        Those concerns are understandable. I am not suggesting that AI has no risks for
        learning or cognitive development. But I wonder whether we are spending too much
        time asking how to protect the educational system from AI, and not enough time asking
        what AI has revealed about the educational system itself.
      </p>

      <p>
        When a technology can replicate the primary demonstrations of &ldquo;learning&rdquo; in
        seconds, it is not just creating a shortcut—it is holding up a mirror to how narrow our
        definitions of achievement have been.
      </p>

      <h2 id="delivery-vs-understanding">Delivery versus understanding</h2>

      <p>
        For a long time, much of formal education has operated around a familiar structure:
      </p>

      <section className="article-pillar">
        <span className="article-pillar__number">01</span>
        <div>
          <h3>Possession of knowledge</h3>
          <p>
            Someone possesses knowledge, and someone else needs that knowledge. We establish
            centralized authorities as the primary source of truth.
          </p>
        </div>
      </section>

      <section className="article-pillar">
        <span className="article-pillar__number">02</span>
        <div>
          <h3>Dissemination at scale</h3>
          <p>
            We create systems to disseminate that information outward, expecting learners
            to consume and retain what they have received.
          </p>
        </div>
      </section>

      <section className="article-pillar">
        <span className="article-pillar__number">03</span>
        <div>
          <h3>Demonstration on demand</h3>
          <p>
            Learners are evaluated on how accurately they can demonstrate and reproduce what
            was delivered to them under uniform testing conditions.
          </p>
        </div>
      </section>

      <p>
        Even the technologies we’ve built for education have largely followed this pattern.
        From textbooks to recorded lectures, online courses, learning management systems,
        and now conversational AI.
      </p>

      <p>
        We’ve continued improving how efficiently information can be delivered and accessed.
        A student can find thousands of clear explanations in seconds. But have we made the same
        progress in understanding how effectively that information becomes knowledge?
      </p>

      <p>
        And how do we really know when someone understands something?
      </p>

      <p>
        I think this is one of the fundamental questions AI is forcing us to confront. Knowing
        how to retrieve an explanation or recite a definition is not the same as building intuition,
        reasoning through friction, or synthesizing ideas into something personal.
      </p>

      <h2 id="rethinking-hierarchy">Rethinking hierarchy and expertise</h2>

      <p>
        There’s also an important conversation about hierarchy.
      </p>

      <p>
        AI appears to threaten educational hierarchies because access to information and
        explanations is no longer as dependent on traditional gatekeepers. When learners have
        a tireless interlocutor available at any hour, the traditional dynamic inevitably shifts.
      </p>

      <p>
        But I don’t believe hierarchies themselves are necessarily the problem.
      </p>

      <p>
        We need educators. We need expertise. We need people who have spent years developing
        a deeper understanding of their fields, who can mentor, contextualize, and inspire.
      </p>

      <p>
        What we need to reconsider is how these relationships are designed:
      </p>

      <ul style={{ margin: "1.5rem 0 2rem 1.5rem", lineHeight: 1.8, fontSize: "1.08rem" }}>
        <li>
          What if AI could help educators understand how their students think, where their
          comprehension breaks down, and what kind of support they actually need?
        </li>
        <li>
          What if we could move beyond simply measuring what learners can reproduce and begin
          building systems that help us understand how they arrive at what they know?
        </li>
      </ul>

      <p>
        These are some of the questions shaping my work on Flowst and the Flowstate
        engineering framework. Rather than automating the learning process away or creating
        systems that merely broadcast faster, we are exploring how technology can scaffold
        the learner’s own agency—giving them a way to watch themselves grow and evolve over time,
        while giving educators genuine insight into that growth.
      </p>

      <h2 id="the-real-opportunity">The real opportunity for educators</h2>

      <p>
        Perhaps the opportunity isn’t to replace educators or dismantle educational hierarchies.
      </p>

      <p>
        Perhaps it’s to finally build the kind of learning infrastructure that allows educators
        to do what they’ve always wanted to do:
      </p>

      <blockquote className="article-pullquote">
        &ldquo;Understand their learners well enough to help them learn better.&rdquo;
      </blockquote>

      <div className="article-closing-callout">
        <p className="article-closing-question">
          When technology reflects our systems back to us, the question isn’t how to keep
          the mirror away—it’s whether we are willing to build what comes next.
        </p>
        <p className="article-closing-motto">Because it takes a village…</p>
      </div>
    </>
  );
}

function AINativeBuildersContent() {
  return (
    <>
      <p className="article-lead">
        About a decade ago, I got my first internship as a radio host. Some of the people
        I worked with were surprised by how many different subjects I knew a little about.
        I kept hearing the same advice: if you want to be a good radio host, learn a little
        about everything.
      </p>

      <p>
        I took that advice seriously. I made a habit of learning about things well outside
        broadcasting because I thought it would make me better on air. My career eventually
        took me into software engineering, but that old lesson has been on my mind again as
        I think about the next generation of AI-native builders.
      </p>

      <h2 id="knowing-enough">Knowing enough to see a possibility</h2>

      <p>
        I keep coming back to the saying about being a jack of all trades. There’s something
        to be said for knowing a little about many things, especially when the work calls
        for connecting ideas from different fields. Specialization still matters. I know
        how much work it took to learn enough software engineering to build products I
        cared about. With AI, more people can try building things that once took years of
        specialist training or an entire team to attempt.
      </p>

      <p>
        You can only explore possibilities you know about or are curious enough to discover.
        Where does that curiosity come from? Sometimes it starts with seeing what someone
        else is working on, or encountering a field you’d never thought to look into.
        Knowing a little about many things has changed the questions I ask when I work
        with AI, the connections I make, and how far I’m willing to take an idea.
      </p>

      <h2 id="what-that-means-for-flowst">What that means for Flowst</h2>

      <p>
        This is one of the ideas shaping what we build at Flowst. Alongside teaching young
        people how AI works, we want to give them experiences that make them curious about
        what they could do with it. How might a child who loves fashion discover the ways
        people use technology to design clothes? What might a child fascinated by space
        want to try after seeing what people are building for space exploration?
      </p>

      <p>
        The same questions apply to agriculture, healthcare, entertainment, and fields
        young people haven’t come across yet. I want them to see what people are already
        doing, follow an interest far enough to spot something they could contribute, and
        get a chance to try it for themselves with AI.
      </p>

      <p>
        I don’t think we should wait until young people are choosing careers to give them
        that chance. I had years to build up the curiosity I bring to working with AI.
        The earlier young people get to explore what interests them, the more time they have
        to develop the imagination and taste to decide what’s worth building.
      </p>
    </>
  );
}

const flowStateComponents = [
  ["Time Engineering", "When should an agent engage, pause, or revisit earlier learning?"],
  ["Trust Engineering", "Can people understand what the AI is doing, predict what it will do next, supervise it, and know when to trust it?"],
  ["Cognitive Engineering", "How can an agent scaffold learning without spoon-feeding?"],
  ["Reasoning Engineering", "How should an agent reason through its decisions efficiently?"],
  ["Context and Memory", "What should the agent know in the moment, and what should it remember?"],
  ["Evidence Engineering", "What evidence justifies a claim about learning?"],
  ["Evaluation Engineering", "How do we measure what remains after the interaction?"],
  ["Autonomy and Authority", "What may an agent do independently?"],
] as const;

function FlowStateEngineeringContent() {
  return (
    <>
      <p className="article-lead">
        General-purpose AI can explain almost anything. It can give you an answer in
        seconds or solve a problem that would take you much longer. While building
        Flowst, I kept thinking about what that means for learning. What happens when
        AI takes over the part you needed to work through yourself?
      </p>

      <h2 id="what-is-flow">What is flow state?</h2>

      <p>
        In psychology, flow is the experience of being deeply absorbed in what
        you’re doing. It can happen when a challenge stretches you and still feels
        within reach.{" "}
        <a href="https://nuovoeutile.it/wp-content/uploads/2015/12/2002-Flow.pdf">
          <cite>The Concept of Flow</cite>
        </a>
      </p>

      <p>
        There’s also the part of learning where you get a little frustrated. You try
        something, it doesn’t work, and you go back over what you did. Sometimes
        that’s when you finally see where you went wrong.
      </p>

      <h2 id="why-flowstate-engineering">Why I call it FlowState Engineering</h2>

      <p>
        That question kept coming up in the product design and in the architecture
        of our AI agents. I wanted a way to think about those decisions together,
        so I coined <strong>FlowState Engineering</strong>. It’s the intelligence
        orchestration framework we use at{" "}
        <a href="https://www.linkedin.com/company/the-flowst/">The Flowst Experience</a>{" "}
        to decide what Flowst’s agents can do, how they behave, and how people work
        with them in the product.
      </p>

      <p>
        Picture a learner trying to build a cardboard bridge and it buckles. The agent could
        show them a stronger design. It could also ask them to point to where the
        bridge bent first and give them time to try something and gives them responses based on
        depends on what they’ve already tried.
      </p>

      <figure className="article-post__illustration">
        <Image
          src="/assets/articles/flowstate-prototype.webp"
          alt="Hands adjusting a cardboard brace on a small bridge prototype"
          width={1200}
          height={800}
          sizes="(max-width: 760px) 90vw, 750px"
        />
      </figure>

      <p>
        When we build an interaction like that at Flowst, we have to decide what
        the agent should remember about the learner’s earlier attempts, when it
        should step in, and how much help it should offer. If the learner wants
        another go on their own, we have to design for that, too. I wanted the
        framework to cover those decisions wherever an agent is asked to help.
      </p>

      <h2 id="flowstate-components">Eight questions behind the framework</h2>
      <dl className="article-post__framework">
        {flowStateComponents.map(([component, question]) => (
          <div key={component}>
            <dt>{component}</dt>
            <dd>{question}</dd>
          </div>
        ))}
      </dl>

      <p>
        These are the questions that shape FlowState Engineering and how we’re
        implementing it at Flowst. The next time that learner sits down with a
        bridge that won’t hold, I’d like them to remember where the first one
        bent and have an idea of what to try.
      </p>

      <p>
        That’s the kind of  and agency we’re designing for. On Flowst, what an agent does
        in the moment matters because of what the learner can do afterward.
      </p>
    </>
  );
}

function ImaginingTheFutureContent() {
  return (
    <>
      <p className="article-lead">
        I saw someone on X joke that an animated movie was responsible for their
        PhD in robotics. I found it hilarious. It also got me thinking about
        how much of the future begins with the things we watch as children.
      </p>

      <figure className="article-post__illustration article-post__reference">
        <Image
          src="/assets/articles/robotics-on-x.jpg"
          alt="On X, @DoublXpresso jokes that an animated robot inspired their PhD in robotics. The post they quote shows a black robot with a yellow face."
          width={1170}
          height={1612}
          sizes="(max-width: 480px) 90vw, 416px"
        />
        <figcaption>DX (@DoublXpresso) on X, responding to a clip shared by @dieselumaru.</figcaption>
      </figure>

      <p>
        How many people working in technology can trace some part of their curiosity
        back to a cartoon, a science fiction film, or a character they admired
        growing up? For some it was robots. For others it was space exploration,
        computers, or inventions that only existed on a screen.
      </p>

      <p>
        We watched those things for fun. Somewhere along the way, they became
        possibilities. Sometimes a story gives someone enough curiosity to spend
        years finding out how to make one of those possibilities real.
      </p>

      <h2 id="futures-young-africans-imagine">What futures do young Africans get to imagine?</h2>

      <p>
        We talk a lot about preparing young Africans for the future. I wonder how
        often we help them picture a future they’d want to create. That can start
        with seeing someone tackle a problem you recognise, in a place that feels
        familiar to you. You start to wonder what you would try.
      </p>

      <h2 id="designing-for-curiosity">How I think about this at Flowst</h2>

      <p>
        I’ve been thinking about this while designing Flowst’s learning agents.
        Say a learner asks how a robot keeps its balance. The agent can explain it,
        and that explanation can give them somewhere else to go. Who has already
        built a robot that solves that problem? What were they trying to do? How
        did they approach it? What could you build on top of their work?
      </p>

      <figure className="article-post__illustration">
        <video
          aria-label="An animated greeting from Flowst’s learning agents"
          controls
          playsInline
          preload="none"
          poster="/assets/articles/imagining-the-future.webp"
          width={1280}
          height={720}
        >
          <source src="/assets/articles/flowst-agents-greeting.mp4" type="video/mp4" />
          <a href="/assets/articles/flowst-agents-greeting.mp4">Watch the Flowst agents’ greeting</a>
        </video>
        <figcaption>An animated greeting from Flowst’s learning agents.</figcaption>
      </figure>

      <p>
        I want learning to give people room to follow questions like those beyond
        what an assignment asks of them. The stories we tell and the tools we build
        can help more young Africans see work they could contribute to, and imagine
        things nobody around them has made yet.
      </p>

      <p>
        That joke stayed with me. I’d love for a child watching something we create
        today to look back years from now and think, “That’s where I got the idea.”
      </p>
    </>
  );
}

const articleContent = new Map<string, {
  Content: typeof ArticleOneContent;
  sections: readonly (readonly [id: string, label: string])[];
}>([
  ["what-children-watch-can-shape-what-they-build", {
    Content: ImaginingTheFutureContent,
    sections: [
      ["futures-young-africans-imagine", "What futures do young Africans get to imagine?"],
      ["designing-for-curiosity", "How I think about this at Flowst"],
    ],
  }],
  ["flowstate-engineering", {
    Content: FlowStateEngineeringContent,
    sections: [
      ["what-is-flow", "What is flow state?"],
      ["why-flowstate-engineering", "Why I call it FlowState Engineering"],
      ["flowstate-components", "Eight questions behind the framework"],
    ],
  }],
  ["can-the-race-to-asi-produce-a-psychological-ceiling", {
    Content: ArticleOneContent,
    sections: [
      ["how-asi-affects-imagination", "How ASI affects imagination"],
      ["why-flowst", "Why Flowst is urgent"],
    ],
  }],
  ["ai-isnt-breaking-education-its-exposing-the-gap", {
    Content: ArticleTwoContent,
    sections: [
      ["the-mirror", "A mirror, not a disruption"],
      ["delivery-vs-understanding", "Delivery versus understanding"],
      ["rethinking-hierarchy", "Rethinking hierarchy and expertise"],
      ["the-real-opportunity", "The real opportunity for educators"],
    ],
  }],
  ["why-ai-native-builders-need-curiosity", {
    Content: AINativeBuildersContent,
    sections: [
      ["knowing-enough", "Knowing enough to see a possibility"],
      ["what-that-means-for-flowst", "What that means for Flowst"],
    ],
  }],
]);

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  const entry = articleContent.get(slug);
  if (!article || !entry) {
    notFound();
  }
  const { Content, sections } = entry;
  const otherArticles = ARTICLES.filter((other) => other.slug !== slug).slice(0, 2);

  return (
    <SiteShell>
      <article className="article-post marketing-container">
        <header className="article-post__header">
          <nav aria-label="Breadcrumb">
            <Link href="/articles" className="journal-back">
              <ArrowLeftIcon size={18} aria-hidden="true" /> All articles
            </Link>
          </nav>
          <p className="article-post__topic">{article.tags[0]}</p>
          <h1 className="article-post__title"><ArticleTitleText article={article} /></h1>
          <p className="article-post__subtitle">{article.subtitle}</p>

          <div className="article-post__byline">
            <Image
              src={article.author.image}
              alt=""
              width={48}
              height={48}
              className="article-post__avatar"
            />
            <div className="article-post__author-info">
              <strong>{article.author.name}</strong>
              <span>{article.author.role}</span>
            </div>
            <ArticleMeta article={article} />
          </div>
        </header>

        {article.cover && (
          <figure className="article-post__cover">
            <Image src={article.cover.src} alt={article.cover.alt} fill sizes="(max-width: 1300px) 94vw, 1260px" />
          </figure>
        )}

        {article.audioSrc && <ArticleAudioPlayer key={article.audioSrc} src={article.audioSrc} />}

        <div className="article-post__layout">
          <nav className="article-post__contents" aria-labelledby="article-contents-title">
            <h2 id="article-contents-title">In this essay</h2>
            <ul>
              {sections.map(([id, label]) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="article-post__reading">
            <div className="article-post__body">
              <Content />
            </div>
            <footer className="article-post__author-bio">
              <Image src={article.author.image} alt="" width={64} height={64} />
              <div>
                <h2>About the author</h2>
                <p>
                  <strong>{article.author.name}</strong> is a Nigerian software engineer, former
                  educator, and media professional. She is the founder of The Flowst Experience,
                  building Flowst to raise the ceiling on what’s possible with human-AI collaboration.
                  Explore her portfolio at{" "}
                  <a
                    href="https://esthertsotso.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    esthertsotso.com
                  </a>
                  .
                </p>
              </div>
            </footer>
          </div>
        </div>
      </article>

      {otherArticles.length > 0 && (
        <section className="journal-archive marketing-container" aria-labelledby="more-essays-title">
          <h2 id="more-essays-title">More Articles</h2>
          <ArticleList articles={otherArticles} />
        </section>
      )}

      <ClosingStatement
        title="Be part of the conversation."
        copy="Follow The Flowst Experience as we explore ideas, build learning systems, and prepare the next generation."
        source="useflowst.com/article"
      />
    </SiteShell>
  );
}

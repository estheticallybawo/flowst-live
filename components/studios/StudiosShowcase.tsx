import { ArrowUpRight, YoutubeLogo } from "@phosphor-icons/react/dist/ssr";
import { Eyebrow } from "@/components/marketing/Primitives";
import { FEATURED_STUDIO_VIDEO, STUDIOS_CHANNEL } from "@/lib/studios";
import { YouTubePlayer } from "./YouTubePlayer";

export function StudiosShowcase() {
  return (
    <section
      id="flowst-studios"
      className="studios-showcase marketing-container"
      aria-labelledby="studios-title"
    >
      <div className="studios-showcase__intro">
        <Eyebrow>Flowst Studios</Eyebrow>
        <h2 id="studios-title">Where curiosity comes alive.</h2>
        <p>Flowst Studios brings learning to life through educational storytelling on YouTube. Across science, history, technology, creativity, and more, Flowst’s six AI learning companions help young people explore the ideas that shape how we think, live, and build. Each story invites learners to ask better questions, think more deeply, and build understanding in a world shaped by AI.</p>
        <div className="studios-showcase__actions">
          <a className="studios-follow" href={STUDIOS_CHANNEL.subscribeUrl} target="_blank" rel="noopener noreferrer">
            <YoutubeLogo size={21} weight="fill" aria-hidden="true" />
            Subscribe on YouTube
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="studios-showcase__film">
        <div className="studios-showcase__screen">
          <YouTubePlayer video={FEATURED_STUDIO_VIDEO} playlistId={STUDIOS_CHANNEL.uploadsPlaylistId} />
        </div>
        <div className="studios-showcase__caption">
          <div>
            <p>The introduction</p>
            <h3>Meet the Flowst agents.</h3>
          </div>
          <a href={FEATURED_STUDIO_VIDEO.watchUrl} target="_blank" rel="noopener noreferrer">
            Watch on YouTube<ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <aside className="studios-channel" aria-label="Flowst Studios YouTube channel">
        <div className="studios-channel__identity">
          <span className="studios-channel__mark"><YoutubeLogo size={30} weight="fill" aria-hidden="true" /></span>
          <div><strong>{STUDIOS_CHANNEL.name}</strong><span>{STUDIOS_CHANNEL.handle}</span></div>
        </div>
        <p>Welcome to Flowst Nexus, where different perspectives share one mission: exploring ideas and discovering new ways to learn. In the introduction, try “Spot the AI Glitch”: a challenge in observation and questioning what AI produces.</p>
        <a className="link-arrow" href={STUDIOS_CHANNEL.url} target="_blank" rel="noopener noreferrer">Explore the channel<span aria-hidden="true">↗</span></a>
      </aside>
    </section>
  );
}

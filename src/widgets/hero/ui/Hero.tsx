import { channel } from '@entities/channel';
import { Button } from '@shared/ui/Button';

export function Hero() {
  return (
    <section className="hero section-pad" aria-labelledby="hero-title">
      <div className="hero-copy reveal">
        <p className="eyebrow"><span>New episode every week</span> ⚡ Anime reviews, lore & rankings</p>
        <h1 id="hero-title">{channel.heroTitle}</h1>
        <p className="hero-text">{channel.heroDescription}</p>

        <div className="hero-actions">
          <Button href={channel.youtubeSubscribeUrl} target="_blank" rel="noopener noreferrer">
            Subscribe on YouTube
          </Button>
          <Button href="#videos" variant="ghost">
            Watch trailer
          </Button>
        </div>

        <div className="stats" aria-label="Channel stats">
          {channel.stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-art reveal delay-1" aria-hidden="true">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <img className="mascot" src="/assets/hero-mascot.svg" alt="" width="500" height="500" />
        <div className="video-card floating-card">
          <span className="play-dot">▶</span>
          <div>
            <strong>Latest drop</strong>
            <p>{channel.latestDrop}</p>
          </div>
        </div>
        <div className="badge-card floating-card">新 New Arc Alert</div>
      </div>
    </section>
  );
}

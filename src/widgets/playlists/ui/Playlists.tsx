import { channel } from '@entities/channel';
import { SectionHeading } from '@shared/ui/SectionHeading';

export default function Playlists() {
  return (
    <section className="section-pad cards-section optimized-section" id="playlists">
      <SectionHeading
        centered
        eyebrow="Channel pillars"
        title="Content made for anime fans who go deep."
        description="Use these cards as playlists, series categories, or topic hubs for your channel."
      />

      <div className="cards-grid">
        {channel.playlists.map((playlist, index) => (
          <article className={`content-card reveal ${index === 1 ? 'delay-1' : index === 2 ? 'delay-2' : ''}`} key={playlist.title}>
            <div className="card-icon" aria-hidden="true">{playlist.icon}</div>
            <h3>{playlist.title}</h3>
            <p>{playlist.description}</p>
            <a href={playlist.href} target="_blank" rel="noopener noreferrer">
              Open playlist
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

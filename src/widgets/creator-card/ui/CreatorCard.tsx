import { channel } from '@entities/channel';

export default function CreatorCard() {
  return (
    <section className="section-pad creator-section optimized-section">
      <div className="creator-card reveal">
        <img src="/assets/avatar.svg" alt={`${channel.name} host avatar`} width="132" height="132" loading="lazy" />
        <div>
          <p className="eyebrow">{channel.creator.eyebrow}</p>
          <h2>{channel.creator.title}</h2>
          <p>{channel.creator.description}</p>
        </div>
      </div>
    </section>
  );
}

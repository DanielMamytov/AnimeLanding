import { channel } from '@entities/channel';

export default function Community() {
  return (
    <section className="section-pad community optimized-section" id="community">
      <div className="community-copy reveal">
        <p className="eyebrow">Join the squad</p>
        <h2>Turn viewers into a loyal anime community.</h2>
        <p>Invite fans to comment, vote on future videos, submit theories, and join your Discord or newsletter.</p>
      </div>

      <div className="community-actions reveal delay-1">
        {channel.socials.map((social) => (
          <a className="social-card" href={social.href} key={social.title} target={social.href.startsWith('http') ? '_blank' : undefined} rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
            <span aria-hidden="true">{social.icon}</span>
            <strong>{social.title}</strong>
            <small>{social.subtitle}</small>
          </a>
        ))}
      </div>
    </section>
  );
}

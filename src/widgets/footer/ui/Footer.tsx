import { channel } from '@entities/channel';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand small" href="#top" aria-label={`${channel.name} home`}>
        <img src="/assets/logo.svg" alt="" width="36" height="36" loading="lazy" />
        <span>
          <strong>{channel.brandPrimary}</strong>
          <small>{channel.brandSecondary}</small>
        </span>
      </a>
      <p>© {year} {channel.name}. Built for YouTube creators.</p>
      <div className="footer-links">
        <a href={channel.youtubeChannelUrl} target="_blank" rel="noopener noreferrer">YouTube</a>
        <a href={channel.playlistUrl} target="_blank" rel="noopener noreferrer">Playlists</a>
        <a href="mailto:hello@example.com">Contact</a>
      </div>
    </footer>
  );
}

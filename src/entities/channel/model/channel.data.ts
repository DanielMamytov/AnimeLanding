import type { ChannelProfile } from './types';

export const channel: ChannelProfile = {
  name: 'AnimeVerse Daily',
  shortName: 'AnimeVerse',
  brandPrimary: 'AnimeVerse',
  brandSecondary: 'Daily',
  heroEyebrow: 'New episode every week ⚡ Anime reviews, lore & rankings',
  heroTitle: 'Your next anime obsession starts here.',
  heroDescription:
    'AnimeVerse Daily is a high-energy YouTube channel for fans who want smart breakdowns, clean edits, season previews, and no-fluff recommendations.',
  youtubeChannelUrl: 'https://www.youtube.com/@animechannel',
  youtubeSubscribeUrl: 'https://www.youtube.com/@animechannel?sub_confirmation=1',
  playlistUrl: 'https://www.youtube.com/@animechannel/playlists',
  communityUrl: 'https://www.youtube.com/@animechannel/community',
  featuredVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  latestDrop: 'Top 10 Anime Plot Twists',
  navLinks: [
    { label: 'Videos', href: '#videos' },
    { label: 'Playlists', href: '#playlists' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Community', href: '#community' },
    { label: 'Subscribe', href: 'https://www.youtube.com/@animechannel', isExternal: true, isCta: true }
  ],
  stats: [
    { value: '120K+', label: 'Subscribers' },
    { value: '4.8M', label: 'Views' },
    { value: '3x', label: 'Weekly uploads' }
  ],
  topics: [
    'Shonen',
    'Seinen',
    'Isekai',
    'Slice of Life',
    'Anime News',
    'Power Scaling',
    'Manga Lore',
    'Season Guides'
  ],
  playlists: [
    {
      icon: '🔥',
      title: 'Weekly Rankings',
      description: 'Top episodes, best fights, strongest characters, hidden gems, and seasonal watchlists.',
      href: 'https://www.youtube.com/@animechannel/playlists'
    },
    {
      icon: '🧠',
      title: 'Lore Breakdowns',
      description: 'Clear explanations of confusing timelines, power systems, character motives, and worldbuilding.',
      href: 'https://www.youtube.com/@animechannel/playlists'
    },
    {
      icon: '🎬',
      title: 'Season Previews',
      description: 'Fast guides to upcoming shows, manga adaptations, studios, trailers, and what is worth watching.',
      href: 'https://www.youtube.com/@animechannel/playlists'
    }
  ],
  schedule: [
    {
      day: 'Monday',
      title: 'Anime News Flash',
      description: '5-minute update with trailer drops, studio news, and release dates.'
    },
    {
      day: 'Wednesday',
      title: 'Lore Lab',
      description: 'Deep dive into characters, arcs, endings, theories, and manga context.'
    },
    {
      day: 'Saturday',
      title: 'Weekend Watchlist',
      description: 'Recommendations for binge-worthy series, movies, and underrated gems.'
    }
  ],
  creator: {
    eyebrow: 'Meet the creator',
    title: 'Hosted by a fan who watches the credits.',
    description:
      'Build trust with a quick creator intro. Mention your taste, favorite genres, review style, and why viewers should subscribe.'
  },
  socials: [
    {
      icon: '💬',
      title: 'Discord',
      subtitle: 'Watch parties & polls',
      href: 'https://discord.gg/example'
    },
    {
      icon: '📺',
      title: 'YouTube Community',
      subtitle: 'Vote on new videos',
      href: 'https://www.youtube.com/@animechannel/community'
    },
    {
      icon: '✉️',
      title: 'Contact',
      subtitle: 'Sponsors & collabs',
      href: 'mailto:hello@example.com'
    }
  ],
  faqs: [
    {
      question: 'What kind of anime content do you make?',
      answer: 'Reviews, rankings, explainers, season previews, lore breakdowns, and recommendation videos.'
    },
    {
      question: 'Can I request a video topic?',
      answer: 'Yes. Viewers can suggest topics in the YouTube comments, Discord, or community polls.'
    },
    {
      question: 'How do I customize this website?',
      answer: 'Edit the channel data in src/entities/channel/model/channel.data.ts, then replace assets in public/assets.'
    }
  ]
};

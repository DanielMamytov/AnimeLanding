export type NavLink = {
  label: string;
  href: string;
  isExternal?: boolean;
  isCta?: boolean;
};

export type ChannelStat = {
  value: string;
  label: string;
};

export type Playlist = {
  icon: string;
  title: string;
  description: string;
  href: string;
};

export type ScheduleItem = {
  day: string;
  title: string;
  description: string;
};

export type SocialLink = {
  icon: string;
  title: string;
  subtitle: string;
  href: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ChannelProfile = {
  name: string;
  shortName: string;
  brandPrimary: string;
  brandSecondary: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  youtubeChannelUrl: string;
  youtubeSubscribeUrl: string;
  playlistUrl: string;
  communityUrl: string;
  featuredVideoUrl: string;
  latestDrop: string;
  navLinks: NavLink[];
  stats: ChannelStat[];
  topics: string[];
  playlists: Playlist[];
  schedule: ScheduleItem[];
  creator: {
    eyebrow: string;
    title: string;
    description: string;
  };
  socials: SocialLink[];
  faqs: FaqItem[];
};

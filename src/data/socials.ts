export interface Social {
  id: 'instagram' | 'youtube' | 'linkedin'
  name: string
  handle: string
  url: string
  description: string
  cta: string
}

export const socials: Social[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@ankurtoday',
    url: 'https://www.instagram.com/ankurtoday/',
    description:
      'A platform to build my personal brand, share content, express ideas, and connect with people.',
    cta: 'Follow Me',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: 'ankur_today',
    url: 'https://www.youtube.com/@ankur_today',
    description:
      'I create and publish podcast-related content — conversations, ideas, perspectives, and meaningful content for an audience.',
    cta: 'Watch on YouTube',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Ankur Gautam',
    url: 'https://www.linkedin.com/in/ankur-gautam-a99444205/',
    description:
      'My professional space where I share my career journey, connect with professionals, and showcase my software engineering experience.',
    cta: 'Visit LinkedIn',
  },
]

/**
 * Add YouTube video IDs here to populate the video gallery.
 * Example: ['abc123XYZ', 'def456UVW']
 * The ID is the value after "v=" in a YouTube URL.
 */
export const youtubeVideoIds: string[] = []

// Videos play directly on this website. Add each MP4 and its Instagram reel here.
export const videoCategories = [
  'All', 'Birthday', 'Wedding', 'Anniversary', 'Baby Announcement',
  'Personalized Wishes', 'Other Creations',
];

export const videos = [
  {
    id: 'dhanvika-first-birthday',
    title: "Dhanvika's birthday!",
    category: 'Birthday',
    description: 'A pink-and-gold first birthday invitation for Dhanvika, with animated confetti, balloons and a personalized greeting.',
    src: '/videos/dhanvika-first-birthday.mp4',
    thumbnail: '/images/portfolio/dhanvika-video-thumbnail.webp',
    alt: 'Dhanvika first birthday video preview with a pink-and-gold balloon backdrop and a child wearing a floral hat.',
    instagramUrl: 'https://www.instagram.com/reel/DgL2D3JIeHu/',
    width: 848,
    height: 478,
    duration: 10,
    featured: true,
  },
  {
    id: 'samanvitha-sri-first-birthday-video',
    title: 'Samanvitha Sri First Birthday Invitation',
    category: 'Birthday',
    description: 'A first birthday invitation for Samanvitha Sri with soft pink florals, glowing lights, golden confetti and a personalized greeting.',
    src: '/videos/samanvitha-sri-first-birthday.mp4',
    thumbnail: '/images/portfolio/samanvitha-sri-video-thumbnail.webp',
    alt: 'Samanvitha Sri first birthday video thumbnail with a blue dress, a floral hat and a softly lit pink-and-gold celebration backdrop.',
    instagramUrl: 'https://www.instagram.com/reel/DgL2D3JIeHu/',
    width: 848,
    height: 478,
    duration: 10.026667,
    featured: true,
  },
  {
    id: 'vishweswaran-arthy-first-anniversary-video',
    title: 'Vishweswaran & Arthy First Anniversary Wishes',
    category: 'Anniversary',
    description: 'A personalized first-anniversary greeting with a warm celebration backdrop, glowing lights and floating hearts.',
    src: '/videos/vishweswaran-arthy-first-anniversary.mp4',
    thumbnail: '/images/portfolio/vishweswaran-arthy-anniversary-thumbnail.webp',
    alt: 'First-anniversary video greeting for Vishweswaran and Arthy with a child, warm fairy lights and floating hearts.',
    instagramUrl: 'https://www.instagram.com/reel/DgX3m3YTZzk/',
    width: 848,
    height: 478,
    duration: 10.026667,
    featured: true,
  },
];

export function isDemoVideo(video) {
  return Boolean(video.isDemo);
}
export const usesDemoVideos = videos.some(isDemoVideo);

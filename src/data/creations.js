import { photos } from './photos.js';
import { videos } from './videos.js';

// Homepage selections automatically follow the portfolio data files.
export const creations = [
  ...videos.filter((video) => video.featured).slice(0, 3).map((video) => ({
    ...video,
    type: 'video',
    poster: video.thumbnail,
    color: '#F8F5FF',
    isDemo: Boolean(video.isDemo),
  })),
  ...photos.filter((photo) => photo.featured).slice(0, 3).map((photo) => ({
    ...photo,
    type: 'photo',
    poster: photo.image,
    color: '#F8F5FF',
    isDemo: false,
  })),
];
// Real photographs from the shot list. Sources live outside the repo.
// Derivatives here are the files the site serves. Swap a slot by replacing
// these files and the matching entry (src, width, height, alt).

const heroSrcSet = '/photos/hero-800.webp 800w, /photos/hero-1280.webp 1280w, /photos/hero-1920.webp 1920w';
const aboutSrcSet = '/photos/about-800.webp 800w, /photos/about-1200.webp 1200w, /photos/about-1500.webp 1500w';
const speakingSrcSet = '/photos/speaking-800.webp 800w, /photos/speaking-1200.webp 1200w, /photos/speaking-1500.webp 1500w';
const candidSrcSet = '/photos/candid-800.webp 800w, /photos/candid-1200.webp 1200w, /photos/candid-1600.webp 1600w';

export const photos = {
  hero: {
    src: '/photos/hero.jpg',
    webp: heroSrcSet,
    sizes: '100vw',
    alt: 'TJ Bredemeyer in a black t-shirt, black and white, with dark space to his left.',
    width: 2400,
    height: 1350,
  },
  aboutTeaser: {
    src: '/photos/candid.jpg',
    webp: candidSrcSet,
    sizes: '(min-width: 900px) 42vw, 100vw',
    alt: 'TJ Bredemeyer in a black t-shirt, looking down at a laptop. Black and white.',
    width: 2000,
    height: 1500,
  },
  aboutIntro: {
    src: '/photos/about.jpg',
    webp: aboutSrcSet,
    sizes: '100vw',
    alt: 'Black and white portrait of TJ Bredemeyer in a black t-shirt.',
    width: 1500,
    height: 2000,
  },
  aboutStory: {
    src: '/photos/candid.jpg',
    webp: candidSrcSet,
    sizes: '(min-width: 900px) 40vw, 100vw',
    alt: 'TJ Bredemeyer in a black t-shirt, looking down at a laptop. Black and white.',
    width: 2000,
    height: 1500,
  },
  speaking: {
    src: '/photos/speaking.jpg',
    webp: speakingSrcSet,
    sizes: '(min-width: 960px) 42vw, 100vw',
    alt: 'Black and white portrait of TJ Bredemeyer, lit from the side.',
    width: 1500,
    height: 2000,
  },
};

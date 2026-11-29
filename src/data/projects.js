import houseOfEvents from '@/assets/projects/HouseOfEvents.png';
import vendiMate from '@/assets/projects/VendiMate2.png';
import instaS3Verse from '@/assets/projects/InstaS3Verse.png';

/**
 * @typedef {object} Project
 * @property {string} name     Shown in orange, links to `repo`.
 * @property {string} tagline  A few words beside the name.
 * @property {string} blurb    One line. Wrap the key specs in `**…**` to set them in white.
 * @property {object} preview  `{ src, alt }`: a static image import, shown on the left of the row.
 * @property {string} [video]  Optional looping clip in /public, played in place of the image
 *   (with `preview.src` as its poster).
 * @property {string[]} stack  Shown as a short mono line; keep it to the 3–4 that matter.
 * @property {string} demo     Live site or walkthrough video.
 * @property {string} repo     Source code.
 */

/** @type {Project[]} */
export const projects = [
  {
    name: 'HouseOfEvents',
    tagline: 'the sports games reminder',
    blurb:
      'My **CEO moment**: a sports fixture notifier that pings you **an hour before** your team plays.',
    preview: { src: houseOfEvents, alt: 'HouseOfEvents architecture diagram' },
    stack: ['next.js', 'hapi.js', 'postgres', 'sqs'],
    demo: 'https://houseofevents.vercel.app/',
    repo: 'https://github.com/orgs/House-of-Events/repositories',
  },
  {
    name: 'VendiMate',
    tagline: 'real-time vending machine finder',
    blurb:
      'Finds the **nearest working** vending machine, with **live inventory** and real-time directions.',
    preview: { src: vendiMate, alt: 'VendiMate map of nearby vending machines' },
    stack: ['hapi.js', 'next.js', 'redis', 'google-maps'],
    demo: 'https://vendimate.vercel.app/',
    repo: 'https://github.com/orgs/VendiMate/repositories',
  },
  {
    name: 'InstaS3Verse',
    tagline: 'indexable social media platform',
    blurb:
      'A social feed with **full-text caption search**, served from S3 and CloudFront for **98% faster** loads.',
    preview: { src: instaS3Verse, alt: 'InstaS3Verse feed' },
    video: '/videos/InstaS3Verse.mp4',
    stack: ['react', 'node.js', 's3', 'cloudfront'],
    demo: 'https://www.youtube.com/watch?v=rtA9n8ot7jA',
    repo: 'https://github.com/mananshah78424/InstaS3Verse',
  },
];

// profile.js – who I am. Everything on the site comes from my résumé and
// details I've confirmed. Nothing here is invented.

import cutout from '../../assets/photos/padma-cutout.webp'

export const profile = {
  firstName: 'Padma',
  lastName: 'Aangmu Lama',
  tagline: 'Building thoughtful digital experiences.',
  identity: ['IT Student', 'Developer', 'Creative Thinker'],
  intro: 'Exploring technology, creativity and the details that make digital experiences better.',

  // the little labels around the portrait
  facts: [
    { label: 'Based in', value: 'Kathmandu, Nepal' },
    { label: 'Studying', value: 'B.Sc. (Hons.) Information Technology' },
    { label: 'Interested in', value: 'Software Development, QA & Data' },
  ],

  portrait: cutout,
  portraitAlt: 'Padma Aangmu Lama, sitting with her hands together, in a brown wool jacket',

  email: 'padmaaangmu@gmail.com',
  links: [
    // handle: the short version shown on the page
    {
      label: 'LinkedIn',
      handle: 'padma-aangmu-lama',
      url: 'https://www.linkedin.com/in/padma-aangmu-lama-6b2766347',
    },
    { label: 'GitHub', handle: 'Aangmu', url: 'https://github.com/Aangmu' },
  ],
}

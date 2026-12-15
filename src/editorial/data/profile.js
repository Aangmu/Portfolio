// profile.js – who I am. Everything on the site comes from my résumé and
// details I've confirmed. Nothing here is invented.

import cutout from '../../assets/photos/padma-cutout.webp'

// Where to find me online. handle: the short version shown in Contact.
// icon: which logo to show (see ui/SocialIcons.jsx).
// A link with url: null is hidden until a real link is added.
const allLinks = [
  {
    label: 'LinkedIn',
    icon: 'linkedin',
    handle: 'padma-aangmu-lama',
    url: 'https://www.linkedin.com/in/padma-aangmu-lama-6b2766347',
  },
  { label: 'GitHub', icon: 'github', handle: 'Aangmu', url: 'https://github.com/Aangmu' },
  {
    label: 'Instagram',
    icon: 'instagram',
    handle: '_aangmu_',
    url: 'https://www.instagram.com/_aangmu_/',
  },
  {
    label: 'Facebook',
    icon: 'facebook',
    handle: 'padma.angmu',
    url: 'https://www.facebook.com/padma.angmu',
  },
  { label: 'Pinterest', icon: 'pinterest', handle: 'my pins', url: 'https://pin.it/62cIh8qvz' },
]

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
  links: allLinks.filter((link) => link.url),
}

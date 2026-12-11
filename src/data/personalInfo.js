// personalInfo.js – your personal details.
// Edit the text here; the website updates automatically.
// Anything set to 'TODO' is hidden on the site until you fill it in.

export const personalInfo = {
  name: 'Padma Aangmu Lama',
  bookTitle: 'IT Professional Portfolio',
  coverSubtitle: 'My Digital Portfolio',
  tagline: 'QA Intern · IT Undergraduate',
  location: 'Kathmandu, Nepal',

  currentRole: {
    title: 'QA Intern',
    company: 'Frontbase Inc.',
  },

  // About page – one string per paragraph. Rewrite freely in your own voice.
  about: [
    "Hello! I'm Padma, an aspiring IT professional from Kathmandu, Nepal.",
    "I study B.Sc. (Hons.) Information Technology at Lord Buddha Education Foundation and work as a QA Intern at Frontbase Inc. I enjoy analytical thinking, solving problems step by step and learning by building.",
  ],

  interests: [
    'Software Development',
    'Quality Assurance',
    'Web Development',
    'Data Analytics',
    'Technology',
  ],

  // Contact details – shown on the Contact spread.
  email: 'padmaaangmu@gmail.com',

  // group: 'professional' → large labelled buttons
  // group: 'personal'     → small round icons
  // To hide a link, delete its line (or add it back the same way).
  socialLinks: [
    { name: 'LinkedIn', url: 'TODO', group: 'professional' },
    { name: 'GitHub', url: 'TODO', group: 'professional' },
    { name: 'Instagram', url: 'TODO', group: 'personal' },
    { name: 'Pinterest', url: 'TODO', group: 'personal' },
    { name: 'Facebook', url: 'TODO', group: 'personal' },
  ],

  closingMessage:
    'Thank you for reading my book. Whether it is an opportunity, a question or just a hello, I would love to hear from you.',
}

// A small helper: true when a value has been filled in (not empty and not 'TODO').
export function isFilled(value) {
  return Boolean(value) && value !== 'TODO'
}

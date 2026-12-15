// projects.js – "Things I've Built & Explored". Both are solo projects.
//
//   images – screenshots. Empty = clean "screenshot to add" frames.
//            To add: put files in src/assets/projects/, import them here,
//            and list them as { src: myImage, alt: 'what it shows' }.
//   github / demo – links. null = hidden (the case study shows a GitHub icon when set).

export const projects = [
  {
    id: 'smart-laundry',
    number: '01',
    title: 'Smart Laundry Facility Simulation',
    category: 'Concurrent programming',
    overview:
      'A busy self-service laundry, recreated in Java: fifty customers arrive together and share a limited set of machines.',
    objective: 'Let fifty customers share the machines safely and at the same time.',
    contribution: 'Solo project: I designed and built the whole simulation.',
    built: [
      'Each customer runs on its own thread',
      'Semaphores stop two customers claiming one machine',
      'Handles machines breaking down',
    ],
    tech: ['Java', 'Multithreading', 'Semaphores'],
    outcome: 'A deadlock-free simulation that reports performance figures at the end.',
    images: [],
    github: 'https://github.com/Aangmu/Smart-Laundry-Facility-Simulation',
    demo: null,
  },
  {
    id: 'retail-analysis',
    number: '02',
    title: 'Retail Transactional Data Analysis',
    category: 'Data analysis',
    overview:
      'An R project that reads a set of retail transactions for trends, repeating patterns and records that don’t fit.',
    objective: 'Find out what the transaction data is really saying.',
    contribution: 'Solo project: I prepared, analysed and charted the data.',
    built: [
      'Cleaned the raw transaction data',
      'Explored trends and patterns',
      'Flagged unusual records',
    ],
    tech: ['R', 'Data cleaning', 'Visualisation'],
    outcome: 'Charts and clear takeaways to support decision-making.',
    images: [],
    github: null,
    demo: null,
  },
]

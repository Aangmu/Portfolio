// projects.js – one object per project. Each project gets its own page.
// Keep an EVEN number of pages in the book: with two projects they share one spread.
//
//   features: main features or your contributions (empty list = hidden)
//   github / demo: leave 'TODO' (hidden on the site) until you have them,
//                  or set to null if a project will never have one.

export const projects = [
  {
    id: 'smart-laundry',
    title: 'Smart Laundry Facility Simulation',
    category: 'Concurrent programming',
    description:
      'A Java program that recreates a busy self-service laundry, where fifty customers arrive together and must share a limited set of machines.',
    technologies: ['Java', 'Multithreading', 'Semaphores'],
    features: [
      'Each customer runs on its own thread, so the facility works in parallel',
      'Semaphores and synchronised access stop two customers grabbing one machine',
      'Handles machines breaking down and reports performance figures at the end',
      'Deadlock-free design, so no customer waits forever',
    ],
    github: 'TODO',
    demo: 'TODO',
  },
  {
    id: 'retail-analysis',
    title: 'Retail Transactional Data Analysis',
    category: 'Data analysis',
    description:
      'An R project that digs into a set of retail transactions to find out what the numbers are really saying: the trends, the repeating patterns and the records that don’t fit.',
    technologies: ['R', 'Data cleaning', 'Data visualisation'],
    features: [
      'Prepared the raw transaction data so it could be analysed reliably',
      'Explored trends and patterns, and flagged unusual records',
      'Presented the findings as charts and clear takeaways for decision-making',
    ],
    github: 'TODO',
    demo: 'TODO',
  },
]

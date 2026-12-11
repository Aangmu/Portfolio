// projects.js – one object per project. Each project gets its own page.
//
//   features: main features or your contributions (empty list = hidden)
//   github / demo: leave 'TODO' (hidden on the site) until you have them,
//                  or set to null if a project will never have one.

export const projects = [
  {
    id: 'hall-booking',
    title: 'Hall Booking Management System',
    category: 'Java desktop application',
    description:
      'A Java GUI application for managing hall bookings, built with Object-Oriented Programming principles.',
    technologies: ['Java', 'OOP', 'GUI'],
    features: [
      'Designed and developed the application using OOP principles',
      'Implemented hall booking operations and user interactions',
      'Debugged errors to keep booking operations accurate and reliable',
    ],
    github: 'TODO',
    demo: 'TODO',
  },
  {
    id: 'smart-laundry',
    title: 'Smart Laundry Facility Simulation',
    category: 'Concurrent programming',
    description:
      'A concurrent simulation of a smart laundry facility where 50 customer threads compete for shared machines and resources.',
    technologies: ['Java', 'Multithreading', 'Semaphores'],
    features: [
      'Semaphore-based resource management with synchronisation and atomic variables for thread safety',
      'Resource availability and failure handling, with performance statistics',
      'Designed to prevent deadlocks',
    ],
    github: 'TODO',
    demo: 'TODO',
  },
  {
    id: 'restaurant',
    title: 'Restaurant Management System',
    category: 'Python application',
    description: 'A restaurant management application with multiple user roles and responsibilities.',
    technologies: ['Python'],
    features: ['Multiple user roles, each with its own responsibilities', 'User workflows built for functionality, accuracy and usability'],
    github: 'TODO',
    demo: 'TODO',
  },
  {
    id: 'learnbuddy',
    title: 'LearnBuddy',
    category: 'Web application planning & design',
    description:
      'The planning and design of an online programming learning platform, created for my Web Applications module.',
    technologies: ['Audience analysis', 'Competitor research', 'User journeys'],
    features: [
      'Researched the audience and competitors to identify user needs and platform requirements',
      'Designed the structure and features of the platform',
      'Planned user journeys, learning features and role-based access',
    ],
    github: 'TODO',
    demo: 'TODO',
  },
  {
    id: 'retail-analysis',
    title: 'Retail Transactional Data Analysis',
    category: 'Data analysis',
    description:
      'An analysis of retail transaction data to find trends, patterns and anomalies, and turn them into insights.',
    technologies: ['R', 'Data cleaning', 'Data visualisation'],
    features: [
      'Cleaned, analysed and visualised transactional data',
      'Applied analytical techniques to support data-driven decisions',
    ],
    github: 'TODO',
    demo: 'TODO',
  },
]

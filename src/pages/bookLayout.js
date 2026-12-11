// bookLayout.js – the ORDER of pages in the book.
//
// Want to move a section, add a page or rename one? Change this list only.
// The Book, the Contents page and the navigation all read from here.
//
// Desktop shows two pages at a time:
//   even positions (0, 2, 4 …) are LEFT pages, odd positions are RIGHT pages.
// Keep the total number of pages EVEN so the last spread is full.
//
// Each page can have:
//   title      – used by Contents and the navigation
//   number     – printed at the bottom of the page
//   Component  – the React component that draws it
//   props      – extra props for that component (optional)
//   inContents – true = listed on the Contents page

import FrontispiecePage from './FrontispiecePage.jsx'
import TitlePage from './TitlePage.jsx'
import ContentsPage from './ContentsPage.jsx'
import AboutPage from './AboutPage.jsx'
import EducationPage from './EducationPage.jsx'
import SkillsPage from './SkillsPage.jsx'
import ProjectsIndexPage from './ProjectsIndexPage.jsx'
import ProjectPage from './ProjectPage.jsx'
import ExperiencePage from './ExperiencePage.jsx'
import CertificationsPage from './CertificationsPage.jsx'
import ContactPage from './ContactPage.jsx'
import ContactFormPage from './ContactFormPage.jsx'
import { projects } from '../data/projects.js'

// One page per project, created automatically from projects.js
const projectPages = projects.map((project, index) => ({
  id: `project-${project.id}`,
  title: project.title,
  Component: ProjectPage,
  props: { projectIndex: index },
  isProject: true,
}))

const pagesInOrder = [
  { id: 'frontispiece', title: 'Portrait', Component: FrontispiecePage },
  { id: 'title', title: 'Title page', Component: TitlePage },
  { id: 'contents', title: 'Contents', Component: ContentsPage },
  { id: 'about', title: 'About me', Component: AboutPage, inContents: true },
  { id: 'education', title: 'Education', Component: EducationPage, inContents: true },
  { id: 'skills', title: 'Technical skills', Component: SkillsPage, inContents: true },
  { id: 'projects', title: 'Projects', Component: ProjectsIndexPage, inContents: true },
  ...projectPages, // the "..." spreads the project pages into this list
  { id: 'experience', title: 'Experience', Component: ExperiencePage, inContents: true },
  { id: 'certifications', title: 'Certifications', Component: CertificationsPage, inContents: true },
  { id: 'contact', title: 'Contact', Component: ContactPage, inContents: true },
  { id: 'contact-form', title: 'Send a message', Component: ContactFormPage },
]

// Page numbers: roman numerals for the first two pages, then 1, 2, 3 …
const frontMatter = ['i', 'ii']
export const bookPages = pagesInOrder.map((page, index) => ({
  ...page,
  number: index < frontMatter.length ? frontMatter[index] : index - frontMatter.length + 1,
}))

// The full list of faces: the cover first, then every page.
// (face index = position in this array)
export const bookFaces = [{ id: 'cover', title: 'Cover' }, ...bookPages]

// Helper: add each face's index so we know where to jump.
const facesWithIndex = bookFaces.map((face, faceIndex) => ({ ...face, faceIndex }))

// Entries for the Contents page and the Projects chapter opener.
export const contentsEntries = facesWithIndex.filter((face) => face.inContents)
export const projectEntries = facesWithIndex.filter((face) => face.isProject)

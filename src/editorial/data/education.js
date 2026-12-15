// education.js – "The Learning Chapters". From my résumé.
// dates: null = "to add". Nothing here is invented (no grades or awards).
// Each location links to Google Maps, searching for "institution, location"
// (add mapQuery to search for something else instead).

export const education = [
  {
    level: 'Undergraduate',
    qualification: 'B.Sc. (Hons.) Information Technology',
    institution: 'Lord Buddha Education Foundation',
    note: 'Affiliated with Asia Pacific University (APU)',
    location: 'Maitidevi, Kathmandu',
    dates: 'Nov 2024 – Present',
    stamp: 'In progress',
  },
  {
    level: 'Higher secondary',
    qualification: '+2',
    institution: 'Xavier International College',
    location: 'Kalopul, Kathmandu',
    dates: '2024',
  },
  {
    level: 'Secondary',
    qualification: 'SEE',
    fullName: 'Secondary Education Examination',
    institution: 'Shree Melamchi Ghyang Secondary School',
    // \u2060 (an invisible "word joiner") stops the line breaking inside "Helambu-1"
    location: 'Melamchi Ghyang, Helambu-\u20601, Sindhupalchowk',
    dates: '2022',
  },
]

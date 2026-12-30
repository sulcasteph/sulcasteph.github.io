// When your PDF is ready: put it at public/resume.pdf and change '' to '/resume.pdf'
export const RESUME_PDF = ''

export const CARD = [
  { label: 'TEAM', value: 'NJIT Highlanders' },
  { label: 'POSITION', value: 'Developer + technician' },
  { label: 'HOMETOWN', value: 'Hackensack, NJ' },
  { label: 'NEXT UP', value: 'M.S. Cybersecurity & Privacy' },
]

// An empty `when` stays hidden on the page
export const TABS = [
  {
    id: 'work',
    label: 'Experience',
    items: [
      {
        title: 'Technical Specialist',
        place: 'Apple Retail',
        when: '',
        points: [
          'Diagnose and troubleshoot devices face to face with customers.',
          'Explain technical problems in plain language, so people leave knowing what happened and what to do next.',
        ],
      },
      {
        title: 'Sales Specialist',
        place: 'Apple Retail',
        when: '',
        points: [
          'Matched customers with the right products for how they actually use them.',
          'Moved up to Technical Specialist.',
        ],
      },
    ],
  },
  {
    id: 'school',
    label: 'Education',
    items: [
      { title: 'M.S. Cybersecurity & Privacy', place: 'New Jersey Institute of Technology', when: 'Expected Fall 2028', points: [] },
      {
        title: 'B.S. Computer Science, Math minor',
        place: 'New Jersey Institute of Technology',
        when: 'Expected Fall 2027',
        points: ['Formula SAE, electrical and powertrain team.', 'Member of the NJIT chapter of ACM.'],
      },
    ],
  },
  {
    id: 'wins',
    label: 'Ws',
    items: [
      { title: 'Got into the NJIT master’s program', place: 'Cybersecurity & Privacy', when: '', points: [] },
      { title: 'Led a team of three through six sprints', place: 'Covey.Town, CS490', when: '', points: [] },
      { title: 'Shipped a game in 24 hours', place: 'Odyssey, hackathon', when: '', points: [] },
      { title: 'Built my own home server', place: 'Ubuntu + Docker', when: '', points: [] },
    ],
  },
]

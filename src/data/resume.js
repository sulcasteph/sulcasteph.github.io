// The public copy of my résumé, with no phone number on it
export const RESUME_PDF = '/resume.pdf'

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
        place: 'Apple, Paramus, NJ',
        when: 'Aug 2025 – Present',
        points: [
          'Diagnose hardware and software issues across the Apple product line, and explain repair and service options in plain language.',
          'Manage Genius Bar intake for a high volume of customers each shift, putting the most urgent cases first.',
          'Spot recurring technical issues and bring them to team leads.',
        ],
      },
      {
        title: 'Product Specialist',
        place: 'Apple, Paramus, NJ',
        when: 'Jul 2025 – Aug 2025',
        points: ['Named Top Service Promoter for the quarter.', 'Moved up to Technical Specialist.'],
      },
    ],
  },
  {
    id: 'school',
    label: 'Education',
    items: [
      { title: 'M.S. Cybersecurity & Privacy', place: 'New Jersey Institute of Technology', when: 'Expected Fall 2028', points: [] },
      {
        title: 'B.S. Computer Science, Applied Math minor',
        place: 'New Jersey Institute of Technology',
        when: 'Expected Fall 2027',
        points: [
          'Dean’s List. Cross River Scholarship.',
          'Coursework: Operating Systems, Linux Programming, Database Management, Data Structures, Machine Learning.',
          'Formula SAE, electrical and powertrain team. NJIT ACM member.',
        ],
      },
    ],
  },
  {
    id: 'skills',
    label: 'Skills',
    items: [
      { title: 'Systems', place: 'Ubuntu Server, Docker, Portainer, SSH, Bash, Git, Microsoft Azure', when: '', points: [] },
      { title: 'Networking', place: 'DNS (Pi-hole), VPN (Tailscale), netplan, UniFi', when: '', points: [] },
      { title: 'Monitoring + data', place: 'Grafana, Uptime Kuma, PostgreSQL, MongoDB', when: '', points: [] },
      { title: 'Languages', place: 'Python, Java, JavaScript, C, C++, SQL, PHP, HTML/CSS', when: '', points: [] },
      { title: 'Frameworks + APIs', place: 'React, Node.js, OpenAI API, Google Gemini API', when: '', points: [] },
    ],
  },
  {
    id: 'wins',
    label: 'Ws',
    items: [
      { title: 'Got into the NJIT master’s program', place: 'Cybersecurity & Privacy', when: '', points: [] },
      { title: 'Led a team of three through six sprints', place: 'Covey.Town, CS490', when: '', points: [] },
      { title: 'Shipped a game in 24 hours', place: 'Wings of Odyssey, MLH hackathon', when: '', points: [] },
      { title: 'Built my own home server', place: 'Ubuntu + Docker', when: '', points: [] },
    ],
  },
]

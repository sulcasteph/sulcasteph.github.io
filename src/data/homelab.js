// Everything on the map. `where` decides which column it sits in.
export const NODES = [
  { id: 'tvs', where: 'home', name: 'Family TVs', what: 'Living room, upstairs and downstairs. They never installed anything. They just ask my server for directions.' },
  { id: 'mac', where: 'home', name: 'My Mac', what: 'Where I do all my work. I control the server from here over SSH, which is a secure remote command line.' },
  { id: 'tailscale', where: 'door', name: 'Tailscale', what: 'A private, encrypted tunnel between my own devices. It lets me reach the server from anywhere as if I were home.' },
  { id: 'pihole', where: 'server', name: 'Pi-hole', what: 'The address book for the house. Devices ask it where to find a website, and it refuses to look up known ad and tracking sites.' },
  { id: 'knicks', where: 'server', name: 'Knicks App', what: 'My own app, in my own container, next to everything else.' },
  { id: 'kuma', where: 'server', name: 'Uptime Kuma', what: 'Checks that my services are up, over and over, so I don’t have to.' },
  { id: 'homepage', where: 'server', name: 'Homepage', what: 'One page with a link and a status light for everything, plus how hard the server is working.' },
  { id: 'portainer', where: 'server', name: 'Portainer', what: 'A control panel for Docker. I can see, restart and read the logs of any container.' },
  { id: 'internet', where: 'out', name: 'The internet', what: 'Everything past my router.' },
]

// Each flow lights up the map one stop at a time.
export const FLOWS = [
  {
    id: 'ad', label: 'A TV tries to load an ad',
    steps: [
      ['tvs', 'The TV needs an ad, so it asks for the ad site’s address.'],
      ['pihole', 'Pi-hole checks its list, sees an ad site, and answers with nothing. The ad never loads.'],
    ],
  },
  {
    id: 'show', label: 'A TV loads a real show',
    steps: [
      ['tvs', 'The TV asks for the streaming site’s address.'],
      ['pihole', 'It isn’t on the block list, so Pi-hole looks it up and hands back the address.'],
      ['internet', 'The TV goes straight there. Pi-hole only gives directions. The video never passes through it.'],
    ],
  },
  {
    id: 'away', label: 'I log in from campus',
    steps: [
      ['mac', 'I’m not on my home Wi-Fi, so the server’s home address means nothing here.'],
      ['tailscale', 'Tailscale checks that this Mac is one of mine and opens an encrypted tunnel.'],
      ['portainer', 'Now I can use the server like I’m sitting next to it.'],
    ],
  },
  {
    id: 'check', label: 'Is everything alive?',
    steps: [
      ['kuma', 'Uptime Kuma knocks on each service and writes down who answered.'],
      ['homepage', 'Homepage asks Docker which containers are running and shows a light for each.'],
      ['mac', 'I open one page and know.'],
    ],
  },
]

export const CHOICES = [
  ['Every service gets its own container', 'If one breaks or needs an update, the others don’t notice.'],
  ['Remote access through Tailscale', 'Only devices on my account can use the tunnel.'],
  ['Setup lives in files, not in my head', 'Compose files describe the services, so I can rebuild instead of trying to remember.'],
]

export const BROKE = [
  {
    title: 'A server with no Wi-Fi',
    saw: 'Fresh Ubuntu install, and the wireless card would not connect.',
    found: 'The card was fine. Linux had it switched off in software, called a soft block.',
    end: 'What I did',
    fixed: 'I unblocked it with rfkill, then wrote the network settings into netplan so it reconnects by itself.',
  },
  {
    title: 'I broke the family’s TV',
    saw: 'Paramount+ live TV stopped working on the TVs in the house.',
    found: 'It was my own Pi-hole, blocking something live TV needs.',
    end: 'What I learned',
    fixed: 'Security that breaks what people use gets turned off. Block lists need exceptions, and someone has to own them. In my house, that’s me.',
  },
]

export const NEXT = ['Add a mini PC as a second machine', 'Split devices onto separate networks with VLANs', 'An Arduino light that reacts to Knicks games']

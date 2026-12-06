export const SITE = {
  name: 'André Dias',
  title: 'André Dias — Backend Specialist & Distributed Systems',
  description:
    'Software Engineering Specialist based in Florianópolis, Brazil. Technical lead in Payout at iFood Pago (>10k req/s), writing about distributed systems, payments, Kotlin, and developer tooling.',
  url: 'https://diasandre.com',
  author: {
    name: 'André Dias da Silva',
    shortName: 'André Dias',
    role: 'Software Engineering Specialist',
    company: 'iFood',
    companyUrl: 'https://institucional.ifood.com.br/',
    location: 'Florianópolis, Brazil',
    twitterHandle: '@diasduzurf',
    bioLead:
      'Software Engineering Specialist in Payout at iFood Pago, leading technical direction across ~30 engineers and systems above 10k req/s.',
    bioDetail:
      'Writing about distributed systems, payments infrastructure, real-world engineering challenges, and personal projects.',
  },
  social: {
    github: 'https://github.com/diasandredev',
    linkedin: 'https://www.linkedin.com/in/andr%C3%A9-dias-da-silva/',
    twitter: 'https://x.com/diasduzurf',
    resume:
      'https://drive.google.com/file/d/17y06Zwo6pUofwUFt7VZ5maFv49rlDc8e/view?usp=sharing',
  },
  nav: [
    { label: 'Writing', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
  ],
} as const;

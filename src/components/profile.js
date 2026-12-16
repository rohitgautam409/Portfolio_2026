const resume = import.meta.glob('/src/resume.pdf', { eager: true, query: '?url', import: 'default' })

export const profile = {
    name: 'Rohit Gautam',
    role: 'Frontend Engineer',
    city: 'New Delhi, India',
    photo: '/photos/WhatsApp Image 2026-11-20 at 12.40.08 AM.jpeg',
    github: 'https://github.com/rohitgautam409',
    // Public contact details. Empty values stay off the portfolio.
    linkedin: 'https://www.linkedin.com/in/rohit-gautam-82803a1b2/',
    x: 'https://x.com/RohitGa13814221',
    email: '',
    resumePdf: resume['/src/resume.pdf'] || '',
}

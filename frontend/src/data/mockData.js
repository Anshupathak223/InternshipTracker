export const statusCounts = [
  { name: 'Applied', value: 12, color: '#8b5cf6' },
  { name: 'Interview', value: 5, color: '#60a5fa' },
  { name: 'Offers', value: 1, color: '#fb923c' },
  { name: 'Rejected', value: 2, color: '#f472b6' },
]

export const monthlyProgress = [
  { month: 'Jun', apps: 2 },
  { month: 'Jul', apps: 6 },
  { month: 'Aug', apps: 9 },
  { month: 'Sep', apps: 11 },
  { month: 'Oct', apps: 12 },
  { month: 'Nov', apps: 10 },
]

export const upcoming = [
  { id: 1, company: 'Google', role: 'Software Engineer Intern', date: '27 Nov, 2026', action: 'Prepare for Interview' },
  { id: 2, company: 'Microsoft', role: 'Product Intern', date: '30 Nov, 2026', action: 'Follow Up' },
]

export const boardPreview = {
  Wishlist: [
    { id: 1, company: 'Meta', role: 'Software Engineer Intern', tag: 'High Priority' },
    { id: 2, company: 'Amazon', role: 'SDE Intern', tag: 'Not Applied' },
  ],
  Applied: [
    { id: 3, company: 'Google', role: 'SWE Intern', tag: 'On Track' },
    { id: 4, company: 'Microsoft', role: 'Product Intern', tag: 'On Track' },
  ],
  Interview: [
    { id: 5, company: 'TCS', role: 'Digital Intern', tag: 'Interview Scheduled' },
  ],
  Offer: [
    { id: 6, company: 'Adobe', role: 'Internship Offer 🎉', tag: 'Congratulations!' },
  ],
}

export const recentActivity = [
  { id: 1, text: 'You added a new application for Adobe', time: '2 days ago' },
  { id: 2, text: 'You updated status to Interview for Google', time: '3 days ago' },
]

export const nextStep = {
  title: 'Prepare for Google Interview',
  description: 'Review DSA & system design concepts.',
}
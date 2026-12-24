import { CodeXml, BrainCircuit } from 'lucide-react'

// Set each document field to a PDF filename in src/assets/internships.
// Vite only returns URLs for files that exist at build time.
const pdfs = import.meta.glob('../assets/internships/*.pdf', {
  eager: true, query: '?url', import: 'default',
})

export function documentUrl(filename) {
  return filename ? pdfs[`../assets/internships/${filename}`] : undefined
}

export default [
  {
    company: 'Cognify Technologies',
    icon: CodeXml,
    role: 'Web Development Intern',
    duration: null,
    description: 'Worked on developing responsive web pages and interactive web components using HTML, CSS, and JavaScript. Gained practical experience in frontend development, JavaScript functionality, form validation, and creating user-friendly web interfaces.',
    responsibilities: [
      'Developed responsive web pages.',
      'Implemented interactive JavaScript functionality.',
      'Created and validated web forms.',
      'Improved website responsiveness and usability.',
      'Worked on frontend development tasks.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    certificate: 'cognifyz-certificate.pdf',
    offerLetter: 'cognifyz-offer-letter.pdf',
  },
  {
    company: 'SkillCraft Technology',
    icon: BrainCircuit,
    role: 'Machine Learning Intern',
    duration: '15 Sep 2026 – 15 Oct 2026',
    description: 'Worked on machine learning concepts and practical implementation, gaining hands-on experience in data preprocessing, model development, and predictive analytics. Applied Python and machine learning techniques to develop data-driven solutions.',
    project: 'California House Price Prediction',
    responsibilities: [
      'Performed data preprocessing and exploratory data analysis.',
      'Worked with machine learning algorithms.',
      'Developed a house price prediction model.',
      'Evaluated model performance and prediction accuracy.',
      'Used Python libraries for data analysis and machine learning.',
    ],
    technologies: ['Python', 'Machine Learning', 'Pandas', 'NumPy', 'Scikit-learn', 'Data Analysis'],
    certificate: 'skillcraft-ml-certificate.pdf',
    offerLetter: 'skillcraft-ml-offer-letter.pdf',
  },
]

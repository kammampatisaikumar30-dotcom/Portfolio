import { socialLinks } from './socialLinks'
import { SiGithub } from 'react-icons/si'

const githubId = 'kammampatisaikumar30-dotcom'
const githubProfile = `https://github.com/${githubId}`
export const quickLinks = [
  ...socialLinks.filter(item => item.title !== 'Facebook'),
  { title: `GitHub · ${githubId}`, link: githubProfile, icon: SiGithub },
]


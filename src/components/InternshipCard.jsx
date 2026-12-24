import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Award, FileText, Check } from 'lucide-react'
import { documentUrl } from '../constants/internships'

function DocumentButton({ company, file, label, icon: Icon }) {
  const href = documentUrl(file)
  const content = <><Icon size={16} aria-hidden="true" />{label}</>
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label + ' for ' + company}>
      {content}
    </a>
  ) : (
    <button type="button" disabled>{content}<small>Not Available</small></button>
  )
}

export default function InternshipCard({ internship }) {
  const reduced = useReducedMotion()
  const { company, icon: Icon, role, duration, description, responsibilities,
    technologies, certificate, offerLetter } = internship

  return (
    <motion.article className="featured-card experience-card"
      initial={reduced ? false : { y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      whileHover={reduced ? undefined : { y: -5 }}
      transition={{ duration: reduced ? 0 : 0.3 }}>
      <header>
        <span className="experience-icon"><Icon size={26} aria-hidden="true" /></span>
        <div>
          <h2>{company}</h2>
          <div className="featured-subtitle">{role}</div>
          {duration && <small>{duration}</small>}
        </div>
      </header>
      <p>{description}</p>
      {internship.project && (
        <div className="experience-project">
          <h3>Project</h3>
          <span>{internship.project}</span>
        </div>
      )}
      <h3>Key responsibilities</h3>
      <ul className="experience-tasks">
        {responsibilities.map(task => (
          <li key={task}><Check size={16} aria-hidden="true" />{task}</li>
        ))}
      </ul>
      <ul className="experience-tech" aria-label="Technologies">
        {technologies.map(tech => <li key={tech}>{tech}</li>)}
      </ul>
      <div className="experience-docs">
        <DocumentButton company={company} file={certificate} icon={Award} label="View Certificate" />
        <DocumentButton company={company} file={offerLetter} icon={FileText} label="View Offer Letter" />
      </div>
    </motion.article>
  )
}

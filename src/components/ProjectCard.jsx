import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Github, Code2, ExternalLink } from 'lucide-react'
import ProjectPreview from './ProjectPreview'

function ProjectLink({ url, icon: Icon, label, name }) {
  const content = <><Icon size={16} aria-hidden="true" />{label}</>
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name + ' ' + label}>{content}</a>
  ) : (
    <button disabled title={label + ' unavailable'}>{content}<small>Unavailable</small></button>
  )
}

export default function ProjectCard({ project }) {
  const reduced = useReducedMotion()
  const { name, subtitle, description, stack, icon: Icon, github, demo } = project
  return (
    <motion.article className="featured-card"
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={reduced ? undefined : { y: -5 }}
      transition={{ duration: reduced ? 0 : 0.3 }}>
      <ProjectPreview project={project} />
      <div className="featured-body">
        <h2><Icon size={23} aria-hidden="true" />{name}</h2>
        {subtitle && <div className="featured-subtitle">{subtitle}</div>}
        <p>{description}</p>
        <ul aria-label="Technology stack">
          {stack.map(item => <li key={item}>{item}</li>)}
        </ul>
        <div className="featured-actions">
          <ProjectLink url={github} icon={Github} name={name} label="GitHub" />
          <ProjectLink url={github && github + '/tree/main'} icon={Code2} name={name} label="View Code" />
          {demo && <ProjectLink url={demo} icon={ExternalLink} name={name} label="Live Demo" />}
        </div>
      </div>
    </motion.article>
  )
}

import React from 'react'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../constants/projects'
import '../CSS/projects.css'

export default function Projects() {
  return (
    <section className="container featured" id="projects" aria-labelledby="featured-title">
      <h1 id="featured-title">Featured Projects</h1>
      <p className="featured-intro">
        I build practical software solutions that combine modern technologies, efficient backend architecture, and intuitive user experiences. Explore some of the projects I've developed, the problems they solve, and the technologies behind them.
      </p>
      <div className="featured-grid">
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  )
}

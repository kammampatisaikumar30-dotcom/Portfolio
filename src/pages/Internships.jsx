import React from 'react'
import InternshipCard from '../components/InternshipCard'
import internships from '../constants/internships'
import '../CSS/projects.css'
import '../CSS/Internships.css'

export default function Internships() {
  return (
    <section className="container featured experience" id="internships" aria-labelledby="experience-title">
      <h1 id="experience-title">Professional Experience</h1>
      <p className="featured-intro">
        My internship experiences have helped me strengthen my software development skills, gain practical industry exposure, and understand how to build responsive and interactive web applications.
      </p>
      <div className="experience-grid">
        {internships.map(item => <InternshipCard key={item.company} internship={item} />)}
      </div>
    </section>
  )
}

import React from 'react'

export default function ProjectPreview({ project: { id, name } }) {
  const src = `/projects/${id}.jpg`
  return (
    <a className="featured-preview" href={src} target="_blank" rel="noopener noreferrer"
      aria-label={`Open full-size ${name} preview in a new tab`}>
      <img src={src} alt={`${name} project showcase`} loading="lazy" decoding="async" />
    </a>
  )
}

function ProjectCard({ title, description, href }) {
  return (
    <article className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={href} target="_blank" rel="noreferrer">
        View source
      </a>
    </article>
  )
}

export default ProjectCard